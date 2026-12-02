# DuoyunUI Keyboard Access Extension

一个轻量的 Chrome / Edge（Manifest V3）浏览器扩展，在所有网页中自动注入 [DuoyunUI](https://github.com/mantou132/gem) 的 [`<dy-keyboard-access>`](https://duoyun-ui.gemjs.org/zh/elements/keyboard-access) 元素，为任意网站提供类似 Vimperator / Vimium 的全键盘访问能力。

## 特性

- **全站可用**：将 `duoyun-ui/elements/keyboard-access` 及其依赖打包为单个本地 IIFE 脚本，通过 MV3 `content_scripts`（`world: "MAIN"`）注入，不受目标网站 CSP 限制。
- **零冲突**：注入前保护 `customElements.define`，与本身已使用 DuoyunUI / Gem 的网页共存不报错，也不重复挂载。
- **开箱即用**：仓库内已包含构建好的 `keyboard-access.bundle.js`，克隆后即可直接加载。

## 安装使用

1. 下载或克隆本仓库：
   ```bash
   git clone https://github.com/mantou132/keyboard-access-extension.git
   ```
2. 打开浏览器扩展管理页：
   - Chrome：`chrome://extensions/`
   - Edge：`edge://extensions/`
3. 开启右上角 **开发者模式**。
4. 点击 **加载已解压的扩展程序**，选择本仓库目录。
5. 刷新任意网页，按下 `f` 即可高亮所有可交互元素并通过提示按键点击/聚焦（`Esc` 取消）。

## 重新构建

如需升级 `duoyun-ui` 或修改入口逻辑（需要 [Bun](https://bun.sh/)）：

```bash
bun install
bun run build
```

## 目录结构

```text
.
├── manifest.json             # Manifest V3 扩展配置
├── keyboard-access.bundle.js # 已打包的注入脚本（可直接加载）
├── package.json              # 依赖与构建脚本
└── src/
    ├── guard.js              # 防止 customElements 重复定义报错
    └── entry.js              # 打包入口，注入 <dy-keyboard-access>
```
