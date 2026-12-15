'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const { buildSync } = require('esbuild');

const entry = path.resolve(__dirname, '../live-watch/src/service/liveWatchService.ts');
const [{ text: bundle }] = buildSync({
  entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', external: ['vscode'], write: false,
}).outputFiles;

function serviceFixture() {
  const module = { exports: {} }, state = new Map();
  const vscode = { workspace: {
    getConfiguration: () => ({ get: (_key, fallback) => fallback }),
    onDidChangeConfiguration: () => ({ dispose() {} }),
  } };
  const load = createRequire(entry);
  vm.runInNewContext(bundle, {
    module, require: id => id === 'vscode' ? vscode : load(id),
    Buffer, setImmediate, clearImmediate, setTimeout, clearTimeout,
  });
  const service = new module.exports.LiveWatchService({
    workspaceState: { get: (key, fallback) => state.get(key) ?? fallback, update: (key, value) => state.set(key, value) },
  }, { endpoint: async () => undefined, firmware: async () => ({ path: '', gdb: '' }) });
  return service;
}

function requestFor(variables, children = []) {
  return async (command, args) => {
    if (command === 'scopes') return { scopes: [{ name: 'Local', variablesReference: 10 }] };
    if (command === 'variables') return { variables: args.variablesReference === 10 ? variables : children };
    assert.fail('Unexpected debug request: ' + command);
  };
}

function nextTree(service, predicate) {
  return new Promise(resolve => service.onEvent(() => {
    if (predicate(service.getRows())) resolve();
  }));
}

test('the existing input adds a local before a breakpoint, then refreshes it and clears stale values', { timeout: 1000 }, async () => {
  const service = serviceFixture();
  try {
    await service.addWatch('count');
    assert.match(service.getRows()[0].error, /wait.*paused/i);
    service.setVisible(true);
    const found = nextTree(service, rows => rows[0]?.value === '17');
    service.setDebugFrame(7, requestFor([{ name: 'count', value: '17', type: 'uint32_t', variablesReference: 0 }]));
    await found;
    assert.equal(service.getRows()[0].typeName, 'uint32_t');
    service.setDebugFrame();
    assert.match(service.getRows()[0].error, /wait.*paused/i);
    const unavailable = nextTree(service, rows => /out of scope/i.test(rows[0]?.error));
    service.setDebugFrame(8, requestFor([]));
    await unavailable;
  } finally { service.dispose(); }
});

test('local member expansion and optimized-out values use the current frame', { timeout: 1000 }, async () => {
  const service = serviceFixture();
  try {
    service.setVisible(true);
    service.setDebugFrame(7, requestFor([
      { name: 'control', value: '{...}', type: 'Control', variablesReference: 20 },
      { name: 'counter', value: '<optimized out>', type: 'int', variablesReference: 0 },
    ], [{ name: 'speed', value: '42', type: 'int', variablesReference: 0 }]));
    await service.addWatch('control');
    await service.addWatch('counter');
    const [control, counter] = service.getRows();
    assert.ok(control.hasChildren);
    assert.match(counter.error, /optimized out/i);
    const expanded = nextTree(service, rows => rows.some(row => row.name === 'speed' && row.value === '42'));
    service.toggleExpand(control.id);
    await expanded;
  } finally { service.dispose(); }
});

test('a member expression uses its local root and ignores a reply received after resume', { timeout: 1000 }, async () => {
  const service = serviceFixture();
  try {
    await service.addWatch('control.speed');
    service.setVisible(true);
    const requests = requestFor([{ name: 'control', value: '{...}', type: 'Control', variablesReference: 20 }]);
    const observed = nextTree(service, rows => rows[0]?.value === '7');
    service.setDebugFrame(5, async (command, args) => {
      if (command !== 'evaluate') return requests(command, args);
      assert.equal(args.expression, 'control.speed');
      assert.equal(args.frameId, 5);
      return { result: '7', type: 'int' };
    });
    await observed;
    let finish, requested;
    const started = new Promise(resolve => { requested = resolve; });
    service.setDebugFrame(5, async (command, args) => {
      if (command !== 'evaluate') return requests(command, args);
      return new Promise(resolve => { finish = resolve; requested(); });
    });
    await started;
    service.setDebugFrame();
    finish({ result: '83' });
    await new Promise(setImmediate);
    assert.match(service.getRows()[0].error, /wait.*paused/i);
  } finally { service.dispose(); }
});
