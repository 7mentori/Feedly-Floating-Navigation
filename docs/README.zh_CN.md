# Feedly 悬浮导航

[English](../README.md) · [繁體中文](README.zh_TW.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Español](README.es.md)

使用可拖动按钮、自定义快捷键和阅读模式浏览 Feedly。

![本地演示页面上的悬浮工具栏](toolbar-zh_CN.png)

<details>
<summary>按钮设置</summary>

![按钮设置](zh_CN.png)

</details>

## 安装测试版

从 [Releases](https://github.com/7mentori/Feedly-Floating-Navigation/releases) 下载扩展 ZIP 并解压。打开 `chrome://extensions`，开启“开发者模式”，点击“加载已解压的扩展程序”，选择包含 `manifest.json` 的文件夹，然后刷新 Feedly。更新时，在同一文件夹替换扩展文件并点击“重新加载”。

## 使用方法

点击按钮发送快捷键，拖动任一按钮移动整组。在扩展菜单中，可用拖动手柄或上下箭头排列 1 至 9 个按钮。选择预设模式会替换当前列表。

| 阅读模式 | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 经典 · K M N | 展开上一篇（K） | 已读／未读（M） | 选择下一篇（N） |
| 展开阅读 · K M J | 展开上一篇（K） | 已读／未读（M） | 展开下一篇（J） |
| 列表选择 · P M N | 选择上一篇（P） | 已读／未读（M） | 选择下一篇（N） |

外观页可预览大小、间距、排列、形状、主题和不透明度。高级设置支持锁定位置、边缘吸附、空闲三秒后淡化，或仅在 `/i/` 页面显示。

## 数据与兼容性

默认仅保存在本机。可选 Chrome 同步和 JSON 备份均不包含位置。关闭同步后保留云端副本。界面跟随 Chrome 语言，不支持的语言使用英语。

自定义键仅发送按键，不更改 [Feedly 快捷键](https://docs.feedly.com/docs/personalization-reading-experience) 的定义。网站更新或输入框焦点可能影响操作。如果按钮无响应，请试用实体键并在 Feedly 中按 `?`。
