export type DebugRequest = (command: string, args: object) => PromiseLike<unknown>;

export interface FrameValue {
    value: string;
    type?: string;
    variablesReference?: number;
    error?: string;
}

interface FrameVariable extends FrameValue {
    name: string;
}

interface Scope {
    name: string;
    presentationHint?: string;
    variablesReference: number;
}

// Limit target evaluation to variable paths, with no function calls or assignments.
const variablePath = /^\*?\s*([A-Za-z_]\w*)(?:\s*(?:(?:\.|->)\s*[A-Za-z_]\w*|\[\s*(?:\d+|0[xX][\da-fA-F]+)\s*\]))*$/;
export const canWatchInFrame = (expression: string): boolean => !/[\r\n]/.test(expression) && variablePath.test(expression);
export const frameReadFailed = 'Unable to read from the current debug frame';

export class DebugFrame {
    private locals?: Promise<Map<string, FrameVariable>>;

    constructor(private readonly frameId: number, private readonly request: DebugRequest) {}

    async resolve(expression: string): Promise<FrameValue | undefined> {
        const base = canWatchInFrame(expression) && variablePath.exec(expression)?.[1];
        if (!base) return;
        const local = (await (this.locals ??= this.readLocals())).get(base);
        if (!local) return;
        if (base === expression || /^<(?:optimized out|unavailable|not available)>$/i.test(local.value)) return local;
        const result = await Promise.resolve(this.request('evaluate', {
            expression, frameId: this.frameId, context: 'watch',
        })).catch(() => undefined) as (Omit<FrameValue, 'value'> & { result?: string }) | undefined;
        return typeof result?.result === 'string'
            ? { value: result.result, type: result.type, variablesReference: result.variablesReference }
            : { value: '', error: frameReadFailed };
    }

    async children(reference: number): Promise<FrameVariable[]> {
        const result = await this.request('variables', { variablesReference: reference, start: 0, count: 128 }) as
            { variables?: FrameVariable[] } | undefined;
        return result?.variables?.slice(0, 128) ?? [];
    }

    private async readLocals(): Promise<Map<string, FrameVariable>> {
        const result = await this.request('scopes', { frameId: this.frameId }) as { scopes?: Scope[] } | undefined;
        const variables = new Map<string, FrameVariable>();
        for (const scope of result?.scopes ?? []) {
            if (!/^(locals?|arguments?|parameters?)$/i.test(scope.presentationHint || scope.name)) continue;
            // Fetch the full local scope so names past the first page remain searchable.
            const result = await this.request('variables', { variablesReference: scope.variablesReference }) as
                { variables?: FrameVariable[] } | undefined;
            for (const variable of result?.variables ?? []) {
                if (!variables.has(variable.name)) variables.set(variable.name, variable);
            }
        }
        return variables;
    }
}
