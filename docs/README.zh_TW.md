[English](../README.md) · **繁體中文** · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Español](README.es.md)

<p align="center"><img src="../icons/128.png" width="74" alt="Feedly 浮動導覽"></p>

<h1 align="center">Feedly 浮動導覽</h1>

<p align="center">使用可拖曳按鈕、自訂快捷鍵和閱讀模式瀏覽 Feedly。</p>

<p align="center">
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation" alt="下載穩定版 V1.0.0"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation?include_prereleases&amp;label=latest" alt="發行紀錄"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/actions/workflows/package.yml"><img src="https://img.shields.io/github/actions/workflow/status/7mentori/Feedly-Floating-Navigation/package.yml?branch=main" alt="建置狀態"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/V1.0.0/Feedly-Floating-Navigation-v1.0.0-three-buttons.zip">下載穩定版 · 1.0.0 ZIP</a></strong>  ·  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/v1.3.0-beta.1/Feedly-Floating-Navigation-v1.3.0-beta.1.zip">試用測試版 · 1.3.0-beta.1 ZIP</a></strong>
  <br><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0">版本說明 1.0.0</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1">版本說明 1.3.0-beta.1</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases">所有版本</a>
</p>

<p align="center">
  <img src="toolbar-zh_TW.png" width="760" alt="浮動工具列在本機示範頁的畫面">
  <br><em>使用 Chrome 在本機示範頁擷取，擴充功能 API 由測試環境模擬。工具列顯示預設的 K／M／N。</em>
</p>

<p align="center"><a href="#install">安裝</a> · <a href="#usage">操作方式</a> · <a href="#controls">自訂工具列</a> · <a href="#help">FAQ</a> · <a href="#dev">開發與測試</a> · <a href="#versions">版本紀錄</a></p>

<a name="install"></a>

## 安裝

適用於支援 Manifest V3 的桌面版 Chrome，各處理器架構共用同一份 ZIP。下方完整設定介面僅適用於測試版。

1. 下載任一版本的 ZIP 並解壓縮。開啟 `chrome://extensions`，啟用「開發人員模式」，按「載入未封裝項目」。
2. 選擇含有 `manifest.json` 的資料夾。穩定版的檔案位於 `Feedly-Floating-Navigation/` 子資料夾，測試版則位於 ZIP 根目錄。
3. 重新整理 Feedly。更新時請在同一個擴充功能資料夾替換檔案，在 Chrome 按「重新載入」，再重新整理 Feedly。

<a name="usage"></a>

## 操作方式 · 1.3.0-beta.1

開啟 Feedly 文章清單。在「經典」模式按 ▽，即可選取下一篇並保留清單畫面。若想直接展開文章，切換到「展開閱讀」後按 ▼。按 **M** 可切換所選文章的已讀狀態。

| 閱讀模式 | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 經典 · K M N | 展開上一篇（K） | 已讀／未讀（M） | 選取下一篇（N） |
| 展開閱讀 · K M J | 展開上一篇（K） | 已讀／未讀（M） | 展開下一篇（J） |
| 清單選取 · P M N | 選取上一篇（P） | 已讀／未讀（M） | 選取下一篇（N） |

<a name="controls"></a>

## 自訂工具列 · 1.3.0-beta.1

點擊按鈕即可送出快捷鍵，拖曳任一按鈕可移動整組。在擴充功能選單中，可用把手或上下箭頭排序 1 至 9 個按鈕。選取預設模式會取代目前的按鈕清單。

可選「稍後閱讀（S）」等功能，或為每顆按鈕輸入一個不重複的英文字母或數字。設定會自動儲存。若想保留自訂清單，切換模式前可先匯出 JSON。

<p align="center">
  <img src="zh_TW.png" width="330" alt="按鈕順序與快捷鍵">
  <img src="screenshots/chrome-appearance-zh-tw.png" width="330" alt="水平排列與深色按鈕預覽">
  <br><em>按鈕順序與快捷鍵 · 水平排列與深色按鈕預覽</em>
</p>

外觀頁可預覽大小、間距、排列方向、形狀、主題與不透明度。進階設定可鎖定位置、吸附左右邊緣、閒置三秒後淡化，或僅在 `/i/` 頁面顯示。

## 資料與相容性

預設只在本機儲存。可選用 Chrome 同步與 JSON 備份，兩者皆不包含位置。關閉同步後會保留雲端副本。介面跟隨 Chrome 語言，未支援的語言使用英文。

<details>
<summary>操作畫面 · 吸附邊緣及閒置三秒後淡化</summary>
<p align="center"><img src="screenshots/chrome-advanced-zh-tw.png" width="360" alt="吸附邊緣及閒置三秒後淡化"></p>
</details>

<a name="help"></a>

## FAQ

**找不到工具列？**

確認已開啟總開關並重新整理 Feedly 分頁。若啟用頁面篩選，工具列只會出現在 `/i/` 下的頁面。也可以在「進階」重設位置。

**按了按鈕沒反應？**

自訂按鍵只會送出該鍵，並不會變更 [Feedly 快捷鍵](https://docs.feedly.com/docs/personalization-reading-experience) 的定義。網站更新或輸入框焦點可能影響操作。若按鈕沒有反應，可先試按實體鍵，再於 Feedly 按 `?` 查看快捷鍵。

<a name="dev"></a>

## 開發與測試

無須編譯。設定視窗會將偏好寫入 Chrome Storage，內容指令碼負責在 Feedly 顯示按鈕並送出鍵盤事件。使用 Node.js 24 和 Python 3 執行以下指令，即可檢查原始碼並在 `dist/` 產生 ZIP。

```sh
node tests/check.cjs
python3 tools/package.py
```

[瀏覽器測試 · Playwright](../CONTRIBUTING.md)

<a name="versions"></a>

## 版本紀錄

- [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · 2026-12-31 UTC — 新增閱讀模式、外觀設定、備份及七種語言。
- [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · 2026-11-25 UTC — 三個可拖曳的按鈕

[完整變更紀錄](../CHANGELOG.md)

## 作者與授權

[7mentori](https://github.com/7mentori) · 儲存庫未聲明授權條款。
