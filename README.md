# Tab Renamer - 标签页重命名插件

一个简单易用的浏览器插件，用于修改浏览器标签页的名称。

## 功能特性

- 🏷️ **自定义标签名称**：为任意网页设置自定义的标签页名称
- 🔄 **刷新保持**：修改后的名称在页面刷新后仍然保持
- 🔁 **自动恢复**：关闭标签页后，下次打开相同页面时显示原始名称
- 🛡️ **防覆盖**：使用 MutationObserver 防止网站 JavaScript 覆盖自定义名称
- 🎨 **美观界面**：现代化的弹出窗口设计
- 📑 **独立存储**：同一 URL 的不同标签页可以设置不同的名称

## 安装方法

### Chrome / Edge / Brave 等 Chromium 浏览器

1. 打开浏览器扩展管理页面
   - Chrome: 访问 `chrome://extensions/`
   - Edge: 访问 `edge://extensions/`
   - Brave: 访问 `brave://extensions/`

2. 开启右上角的「开发者模式」

3. 点击「加载已解压的扩展程序」

4. 选择本插件所在的文件夹（包含 `manifest.json` 的目录）

5. 插件将出现在浏览器工具栏中

## 使用方法

1. 在任意网页上点击浏览器工具栏中的 Tab Renamer 图标

2. 在输入框中输入想要设置的新标签名称

3. 点击「重命名」按钮或按回车键确认

4. 标签页名称将立即更改

## 技术说明

- 使用 `chrome.storage.session` API 存储自定义名称，确保浏览器关闭后数据自动清除
- 使用 `MutationObserver` 监控 `<title>` 元素变化，防止网页动态修改标题时覆盖自定义名称
- 基于 `tabId` 存储数据，确保每个标签页独立存储，关闭标签页时自动清除对应数据

## 文件结构

```
TabRenamer/
├── manifest.json      # 扩展配置文件
├── popup.html         # 弹出窗口 HTML
├── popup.css          # 弹出窗口样式
├── popup.js           # 弹出窗口逻辑
├── content.js         # 内容脚本（注入网页）
├── background.js      # 后台服务脚本
├── icons/             # 图标文件夹
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md          # 说明文档
```

## 权限说明

- `activeTab`: 访问当前活动标签页
- `storage`: 存储自定义名称
- `tabs`: 查询和操作标签页

## 许可证

MIT License
