# NyaBox — 浏览器里的虚拟机管理器

NyaBox 是一个纯前端的 x86 虚拟机管理器，基于 [v86](https://github.com/copy/v86) 引擎（WebAssembly）。
不需要安装任何东西，打开 `nyabox.html` 就能在浏览器里创建、运行和管理多台虚拟机，支持 Windows 95/98、FreeDOS、KolibriOS、Linux 等。

反馈交流QQ群：1135270861
## ✨ 功能

### 虚拟机管理
- **多开运行**：多台虚拟机同时运行，互不干扰，一键切回任意一台的屏幕
- **保存状态 / 快照**：关闭电源时自动保存内存与设备状态，下次启动一键恢复到关机瞬间
- **批量多选删除**：`Ctrl+点击` 多选、`Shift+点击` 范围选择、`Ctrl+A` 全选，左下角「删除所选…」一键批量删除（正在运行的虚拟机会自动跳过并提示）
- **克隆 / 导出 / 导入**：把虚拟机连镜像打包成 `.json`，随时分享和恢复
- **快照管理**、屏幕截图（BMP）、复制屏幕文本、全屏

### 硬件配置
- **双硬盘（hda + hdb）**：第一硬盘放系统镜像，第二硬盘挂数据盘（已格式化的 FAT16 数据盘挂上即用，自动识别为 D: 盘）
- **光驱 / 软驱**：支持 URL 或本地文件，随时弹出、热更换
- **启动顺序**：硬盘 / 光盘 / 软盘 六种顺序任意切换
- **内存 16MB–8192MB**：超过 3GB 自动切换 64 位内存引擎（v86-mem64.wasm）
- **稀疏空白磁盘**：最大 512GB，按需占用真实空间（IndexedDB 分块存储）
- **网络**：NE2000 网卡 + WebSocket/Wisp 中继，可连网（实验性）
- **声卡**：Sound Blaster 16 / PC Speaker，静音开关

### 预装系统预设
| 预设 | 引导方式 | 内存 |
|---|---|---|
| FreeDOS | 软盘 | 32MB |
| KolibriOS | 软盘 | 64MB |
| Linux (Buildroot) | 内核直启 | 128MB |
| Alpine Linux x86_64 | 光盘 (ISO) | 512MB |
| 自定义镜像 | 软盘 / 光盘 / 硬盘 | 16–8192MB |


### 界面
<img src="https://r2.uploads.tw/2026/12/l1E9V4EaHu.webp" alt="7DB518DDA82B62AB0D0D5CCECF9702E1">
<img src="https://r2.uploads.tw/2026/12/gtRSppCeui.webp" alt="B59FB68E02BF8246568C9C7C8D0EFF08">
<img src="https://r2.uploads.tw/2026/12/VgZ4ZyUtI7.webp" alt="db427140 f30f 4e12 b443 b2e3a582072d">

## 🚀 快速开始

### 本地运行（推荐，完整功能）
```bash
git clone https://github.com/bK-MDMA/NyaBox
cd NyaBox
node serve.js
# 打开 http://127.0.0.1:8735
```
`serve.js` 是一个支持 HTTP Range 的静态服务器，v86 按需流式加载磁盘镜像依赖它。

### 新建一台虚拟机
1. 点「新建」→ 选预设（或「自定义镜像」选自己的 .img/.iso）
2. 镜像类型选对（硬盘镜像选「硬盘」）
3. 第二步可挂数据盘，或保持「不要硬盘」
4. 创建 → 双击图标启动

## 📁 项目结构

```
nyabox.html              # 全部界面与逻辑（单文件应用）
serve.js                 # 本地静态服务器（支持 Range / HEAD，镜像流式加载必需）
assets/NyaBox/
  libv86.js              # v86 引擎（含兼容性修复）
  v86.wasm               # 引擎 WASM 核心
  v86-mem64.wasm         # 64 位内存引擎（>3GB 内存用）
  seabios.bin            # BIOS
  vgabios.bin            # VGA BIOS
  icon.svg               # 图标
  images/                # 内置系统镜像
    freedos722.img
    kolibri.img
    buildroot-bzimage.bin
    alpine-virt-*.iso
```

## ⚠️ 已知限制
- 浏览器必须支持 WebAssembly 与 Web Audio
- 大镜像需要服务器支持 HTTP Range（GitHub Pages 不适合大镜像流式加载，小系统可以）
- 虚拟机镜像与保存状态存在浏览器 IndexedDB 里，清理浏览器数据会清空它们，重要虚拟机请定期「共享 → 导出」备份
- Win9x 安装需按 v86 社区方法打补丁（patcher9x），详见 [v86 Windows 9x 文档](https://github.com/copy/v86/blob/master/docs/windows-9x.md)

## 致谢
- [v86](https://github.com/copy/v86) — copy 出品的 x86-to-WASM 虚拟机引擎
- 所有系统镜像版权归各自版权方所有，仅供学习研究

## License
MIT
