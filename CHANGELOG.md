# 更新记录

## VS Code v1.6.15 · 2026-12-15

- LiveWatch 支持从 Cortex-Debug 当前栈帧读取局部变量及函数参数。在原有输入框输入名称即可，支持结构体成员、数组元素和指针成员。
- 命中断点、单步或切换栈帧时自动取值。继续运行后清除旧值，等待下次暂停。变量超出作用域或被编译器优化时显示对应状态。
- 全局和静态变量继续通过 OpenOCD 采样，保留原有刷新率档位。

下载 Windows x64 VSIX。在 VS Code 中按 `F1`，执行「扩展：从 VSIX 安装」，选择文件后重新加载窗口。

**English** · LiveWatch now reads local variables and function parameters from the current Cortex-Debug stack frame. Use the existing input to add a name or member expression. Values update at breakpoints, after stepping, and when switching frames. Resuming clears stale local values. Global and static watches continue to use OpenOCD polling.

[与上一版本对比](https://github.com/MYFSillyBa/auto-CMake/compare/vscode-v1.6.14...vscode-v1.6.15)

## VS Code v1.6.14 · 2026-12-13

- 打开工作台时检测本机工具链和内置 OpenOCD 脚本。编译、烧录、调试等功能首次运行时检查各自所需的工具和脚本依赖。
- 同一 VS Code 会话中复用已通过的检查结果，减少重复扫描工具安装目录和校验脚本文件。工具或脚本发生变化时重新检测，也可在工作台手动点击「重新检测」。

下载 Windows x64 VSIX。在 VS Code 中按 `F1`，执行「扩展：从 VSIX 安装」，选择文件后重新加载窗口。

**English** · The workbench checks the local toolchain and bundled OpenOCD scripts on startup. Each operation checks its own dependencies on first use and reuses the results in the same VS Code session. Tool or script changes invalidate the cached checks. You can also refresh them from the workbench.

[与上一版本对比](https://github.com/MYFSillyBa/auto-CMake/compare/vscode-v1.6.13...vscode-v1.6.14)

## VS Code v1.6.13 · 2026-12-07

- 重做工作台导航和运行区。顶部按功能分类，保留编译 **F8**、烧录 **F7**、调试 **F6** 和语言入口。运行区显示实时进度、首条失败原因或固件，宽屏可拖动调整工程信息栏。
- 工程设置将构建参数和探针配置分栏，窄窗口切换为单列。源文件选择区集中显示构建目标、搜索和已选数量。
- 实时波形将连接状态、采集操作和图表分区。录制与清除入口并排，命令和控件移到「工具」菜单，宽屏继续显示右侧通道和值。
- LiveWatch 沿用名称、数值、地址、类型四列格式，变量输入框保留在列表下方。

下载 Windows x64 VSIX。在 VS Code 中按 `F1`，执行「扩展：从 VSIX 安装」，选择文件后重新加载窗口。

**English** · The redesigned workbench adds top navigation, clearer run feedback, and a resizable project inspector. Project settings separate build and probe options. Live Signals groups connection, capture, and chart controls. LiveWatch retains its four-column table.

[与上一公开版本对比](https://github.com/MYFSillyBa/auto-CMake/compare/vscode-v1.6.12...vscode-v1.6.13)

## VS Code v1.6.12 · 2026-12-07

- 工作台采用可折叠侧栏和固定工具栏。编译 **F8**、烧录 **F7**、调试 **F6**、语言切换和重新检测均可从顶部操作。
- 宽屏将运行结果和工程信息并排显示。窄屏将工程信息排在结果下方，侧栏可从「导航」打开。
- 界面改用石墨灰、雾白和雾蓝。实时波形顶部按连接、采集和视图分组，保留右侧通道、CSV 录制与清除数据。实时变量侧栏精简连接区和表格边框。

下载 Windows x64 VSIX。在 VS Code 中按 `F1`，执行「扩展：从 VSIX 安装」，选择文件后重新加载窗口。

**English** · The workbench now has a collapsible sidebar and a fixed toolbar for Build, Flash, Debug, and language selection. Run results and project details appear side by side when space permits. Live Signals groups connection, capture, and view controls. Live Variables uses a more compact sidebar layout.

[与上一公开版本对比](https://github.com/MYFSillyBa/auto-CMake/compare/vscode-v1.6.11...vscode-v1.6.12)

## VS Code v1.6.11 · 2026-12-06

### 工作台与实时视图

- 工作台更新主导航、操作布局和语言选择。编译、烧录、调试集中在首屏，运行进度显示在操作区。工具路径和高级探针设置可按需展开。
- 实时波形顶部可直接打开「实时通道」和「终端」。宽屏默认显示右侧通道和值，窄屏可从同一入口展开。CSV 录制与清除数据同组显示。
- 实时变量表格铺满左侧视图。连接、暂停与刷新率集中在顶部，滚动变量时表头保持可见。

### LiveWatch 修复

- OpenOCD 命令超时后立即更新断开状态，即使暂停刷新也能触发自动重连。
- 清除读取失败的旧变量值，恢复读取后显示最新数值。
- 修复 `int8_t` 和 `int16_t` 在十进制模式下显示成正数的问题。

### 安装

下载 Windows x64 VSIX。在 VS Code 中按 `F1`，执行「扩展：从 VSIX 安装」，选择安装包后重新加载窗口。

**English** · This release updates workbench navigation, language selection and inline progress. Live Signals exposes channels and the terminal in its toolbar. Live Variables fills the sidebar with a sticky table header. LiveWatch also now reports OpenOCD timeouts, clears stale values after failed reads, and displays signed 8-bit and 16-bit decimal values correctly.

[与上一公开版本对比](https://github.com/MYFSillyBa/auto-CMake/compare/vscode-v1.6.10...vscode-v1.6.11)

## VS Code v1.6.10 · 2026-11-28

### 实时波形

- 波形视图铺满当前 VS Code 编辑区，可从左上角返回工作台。默认深色主题改为石墨灰和淡紫色，连接选项集中在顶部，收发量和缓冲区信息收进「数据统计」。
- 右侧「实时通道」默认展开，显示通道名、当前数值和波形勾选项。控件库和数据终端默认收起，按需展开。
- 新增手动 CSV 录制。连接后点击「开始记录」，再次点击「正在记录，点击停止并保存」选择保存位置。文件只包含录制期间的样本。取消保存后可以重试。
- 「清除数据」直接放在录制按钮旁，用于清空当前波形采样。

### 工程兼容性

- STM32 芯片定义移入子目录的 `.cmake` 文件后，插件也能发现工程。
- 预设名称支持无歧义的大小写差异，构建目录支持等价路径。重新检测时会跟随预设更新构建目录，并清除旧固件选择。
- 单配置工程按 CMake 实际生成的配置识别 ELF，兼容 `CMakeLists.txt` 覆盖构建类型的情况。

### 安装

下载 Windows x64 VSIX。在 VS Code 中按 `F1`，执行「扩展：从 VSIX 安装」，选中文件后重新加载窗口。

**English** · Live Signals now fills the editor, keeps live channel values on the right, and provides explicit CSV recording and a toolbar action to clear samples. CMake project discovery and preset compatibility have also improved. Install the Windows x64 VSIX and reload VS Code.

[与上一公开版本对比](https://github.com/MYFSillyBa/auto-CMake/compare/vscode-v1.6.8...vscode-v1.6.10)

## VS Code v1.6.8 · 2026-11-28

新增实时变量查看侧栏和实时波形，支持设置变量刷新率，修复单配置工程的 ELF 识别和侧栏入口。[v1.6.8 发布说明](https://github.com/MYFSillyBa/auto-CMake/releases/tag/vscode-v1.6.8)

更早版本见 [GitHub 发布记录](https://github.com/MYFSillyBa/auto-CMake/releases)。
