# Feedly 浮動導覽

[English](../README.md) · **繁體中文** · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Español](README.es.md)

使用可拖曳按鈕、自訂快捷鍵和閱讀模式瀏覽 Feedly。

![浮動工具列在本機示範頁的畫面](toolbar-zh_TW.png)

<details>
<summary>按鈕設定</summary>

![按鈕設定](zh_TW.png)

</details>

## 安裝測試版

從 [Releases](https://github.com/7mentori/Feedly-Floating-Navigation/releases) 下載擴充功能 ZIP 並解壓縮。開啟 `chrome://extensions`，啟用「開發人員模式」，按「載入未封裝項目」，選擇含 `manifest.json` 的資料夾，再重新整理 Feedly。更新時，請在同一資料夾替換擴充功能檔案，並按「重新載入」。

## 操作方式

點擊按鈕即可送出快捷鍵，拖曳任一按鈕可移動整組。在擴充功能選單中，可用把手或上下箭頭排序 1 至 9 個按鈕。選取預設模式會取代目前的按鈕清單。

| 閱讀模式 | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 經典 · K M N | 展開上一篇（K） | 已讀／未讀（M） | 選取下一篇（N） |
| 展開閱讀 · K M J | 展開上一篇（K） | 已讀／未讀（M） | 展開下一篇（J） |
| 清單選取 · P M N | 選取上一篇（P） | 已讀／未讀（M） | 選取下一篇（N） |

外觀頁可預覽大小、間距、排列方向、形狀、主題與不透明度。進階設定可鎖定位置、吸附左右邊緣、閒置三秒後淡化，或僅在 `/i/` 頁面顯示。

## 資料與相容性

預設只在本機儲存。可選用 Chrome 同步與 JSON 備份，兩者皆不包含位置。關閉同步後會保留雲端副本。介面跟隨 Chrome 語言，未支援的語言使用英文。

自訂按鍵只會送出該鍵，並不會變更 [Feedly 快捷鍵](https://docs.feedly.com/docs/personalization-reading-experience) 的定義。網站更新或輸入框焦點可能影響操作。若按鈕沒有反應，可先試按實體鍵，再於 Feedly 按 `?` 查看快捷鍵。
