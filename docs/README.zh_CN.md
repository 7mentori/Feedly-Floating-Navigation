[English](../README.md) · [繁體中文](README.zh_TW.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Español](README.es.md)

<p align="center"><img src="../icons/128.png" width="74" alt="Feedly 悬浮导航"></p>

<h1 align="center">Feedly 悬浮导航</h1>

<p align="center">使用可拖动按钮、自定义快捷键和阅读模式浏览 Feedly。</p>

<p align="center">
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation" alt="下载稳定版 V1.0.0"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation?include_prereleases&amp;label=latest" alt="发布记录"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/actions/workflows/package.yml"><img src="https://img.shields.io/github/actions/workflow/status/7mentori/Feedly-Floating-Navigation/package.yml?branch=main" alt="构建状态"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/V1.0.0/Feedly-Floating-Navigation-v1.0.0-three-buttons.zip">下载稳定版 · 1.0.0 ZIP</a></strong>  ·  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/v1.3.0-beta.1/Feedly-Floating-Navigation-v1.3.0-beta.1.zip">试用测试版 · 1.3.0-beta.1 ZIP</a></strong>
  <br><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0">版本说明 1.0.0</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1">版本说明 1.3.0-beta.1</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases">全部版本</a>
</p>

<p align="center">
  <img src="toolbar-zh_CN.png" width="760" alt="本地演示页面上的悬浮工具栏">
  <br><em>使用 Chrome 在本地演示页面截图，扩展 API 由测试环境模拟。工具栏显示默认的 K/M/N。</em>
</p>

<p align="center"><a href="#install">安装</a> · <a href="#usage">使用方法</a> · <a href="#controls">自定义工具栏</a> · <a href="#help">FAQ</a> · <a href="#dev">开发与测试</a> · <a href="#versions">版本记录</a></p>

<a name="install"></a>

## 安装

适用于支持 Manifest V3 的桌面版 Chrome，各处理器架构共用同一份 ZIP。下方完整设置界面仅适用于测试版。

1. 下载任一版本的 ZIP 并解压。打开 `chrome://extensions`，开启“开发者模式”，点击“加载已解压的扩展程序”。
2. 选择包含 `manifest.json` 的文件夹。稳定版的文件位于 `Feedly-Floating-Navigation/` 子文件夹，测试版位于 ZIP 根目录。
3. 刷新 Feedly。更新时请在同一扩展文件夹中替换文件，在 Chrome 中点击“重新加载”，然后刷新 Feedly。

<a name="usage"></a>

## 使用方法 · 1.3.0-beta.1

打开 Feedly 文章列表。在“经典”模式下点击 ▽，选中下一篇但不展开。要直接展开文章，切换到“展开阅读”后点击 ▼。按 **M** 可切换所选文章的已读状态。

| 阅读模式 | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 经典 · K M N | 展开上一篇（K） | 已读／未读（M） | 选择下一篇（N） |
| 展开阅读 · K M J | 展开上一篇（K） | 已读／未读（M） | 展开下一篇（J） |
| 列表选择 · P M N | 选择上一篇（P） | 已读／未读（M） | 选择下一篇（N） |

<a name="controls"></a>

## 自定义工具栏 · 1.3.0-beta.1

点击按钮发送快捷键，拖动任一按钮移动整组。在扩展菜单中，可用拖动手柄或上下箭头排列 1 至 9 个按钮。选择预设模式会替换当前列表。

选择“稍后阅读（S）”等操作，或为每个按钮输入一个不重复的英文字母或数字。设置自动保存。要保留自定义列表，请在切换模式前导出 JSON。

<p align="center">
  <img src="zh_CN.png" width="330" alt="按钮顺序和快捷键">
  <img src="screenshots/chrome-appearance-zh-cn.png" width="330" alt="水平排列与深色按钮预览">
  <br><em>按钮顺序和快捷键 · 水平排列与深色按钮预览</em>
</p>

外观页可预览大小、间距、排列、形状、主题和不透明度。高级设置支持锁定位置、边缘吸附、空闲三秒后淡化，或仅在 `/i/` 页面显示。

## 数据与兼容性

默认仅保存在本机。可选 Chrome 同步和 JSON 备份均不包含位置。关闭同步后保留云端副本。界面跟随 Chrome 语言，不支持的语言使用英语。

<details>
<summary>操作截图 · 边缘吸附和空闲三秒后淡化</summary>
<p align="center"><img src="screenshots/chrome-advanced-zh-cn.png" width="360" alt="边缘吸附和空闲三秒后淡化"></p>
</details>

<a name="help"></a>

## FAQ

**找不到工具栏？**

检查总开关并刷新 Feedly 标签页。启用页面过滤后，工具栏仅在 `/i/` 下显示。也可以在“高级”中重置位置。

**按钮没有反应？**

自定义键仅发送按键，不更改 [Feedly 快捷键](https://docs.feedly.com/docs/personalization-reading-experience) 的定义。网站更新或输入框焦点可能影响操作。如果按钮无响应，请试用实体键并在 Feedly 中按 `?`。

<a name="dev"></a>

## 开发与测试

无需编译。设置窗口将偏好写入 Chrome Storage，内容脚本在 Feedly 显示按钮并发送键盘事件。用 Node.js 24 和 Python 3 执行以下命令即可检查源码并在 `dist/` 生成 ZIP。

```sh
node tests/check.cjs
python3 tools/package.py
```

[浏览器测试 · Playwright](../CONTRIBUTING.md)

<a name="versions"></a>

## 版本记录

- [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · 2026-12-31 UTC — 新增阅读模式、外观设置、备份和七种语言。
- [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · 2026-11-25 UTC — 三个可拖动的按钮

[完整变更记录](../CHANGELOG.md)

## 作者与许可

[7mentori](https://github.com/7mentori) · 仓库未声明许可证。
