**English** · [繁體中文](docs/README.zh_TW.md) · [简体中文](docs/README.zh_CN.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Français](docs/README.fr.md) · [Español](docs/README.es.md)

<p align="center"><img src="icons/128.png" width="74" alt="Feedly Floating Navigation"></p>

<h1 align="center">Feedly Floating Navigation</h1>

<p align="center">Navigate Feedly with movable buttons, custom shortcuts and reading modes.</p>

<p align="center">
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation" alt="Download stable V1.0.0"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation?include_prereleases&amp;label=latest" alt="Release history"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/actions/workflows/package.yml"><img src="https://img.shields.io/github/actions/workflow/status/7mentori/Feedly-Floating-Navigation/package.yml?branch=main" alt="Build status"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/V1.0.0/Feedly-Floating-Navigation-v1.0.0-three-buttons.zip">Download stable · 1.0.0 ZIP</a></strong>  ·  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/v1.3.0-beta.1/Feedly-Floating-Navigation-v1.3.0-beta.1.zip">Try the beta · 1.3.0-beta.1 ZIP</a></strong>
  <br><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0">Version notes 1.0.0</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1">Version notes 1.3.0-beta.1</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases">All releases</a>
</p>

<p align="center">
  <img src="docs/toolbar-en.png" width="760" alt="Floating toolbar on a local demo page">
  <br><em>Local demo in Chrome with simulated extension APIs. The toolbar shows the default K/M/N keys.</em>
</p>

<p align="center"><a href="#install">Installation</a> · <a href="#usage">Using the toolbar</a> · <a href="#controls">Customize</a> · <a href="#help">FAQ</a> · <a href="#dev">Development</a> · <a href="#versions">Changes</a></p>

<a name="install"></a>

## Installation

Desktop Chrome with Manifest V3 support. The same ZIP works across CPU architectures. Only the beta has the settings shown below.

1. Download and extract one ZIP. Open `chrome://extensions`, enable **Developer mode** and click **Load unpacked**.
2. Choose the folder containing `manifest.json`. In the stable ZIP it is inside `Feedly-Floating-Navigation/`. In the beta it is at the ZIP root.
3. Refresh Feedly. For an update, replace the files in the same extension folder, then click **Reload** in Chrome before refreshing Feedly.

<a name="usage"></a>

## Using the toolbar · 1.3.0-beta.1

Open a Feedly article list. With Classic selected, click ▽ to select the next article without opening it. To open it as you go, switch to **Read** and click ▼. Use **M** to toggle the selected article’s read status.

| Preset | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Classic · K M N | Open previous (K) | Read / unread (M) | Select next (N) |
| Read · K M J | Open previous (K) | Read / unread (M) | Open next (J) |
| Select · P M N | Select previous (P) | Read / unread (M) | Select next (N) |

<a name="controls"></a>

## Customize · 1.3.0-beta.1

Click a button to send its key. Drag any button to move the group. The extension menu lets you arrange 1–9 buttons using the handles or arrows. Choose a preset to replace the current list.

Pick an action such as **Read later (S)** or enter one unique letter or digit per button. Changes save automatically. Export JSON before switching presets if you want to keep your list.

<p align="center">
  <img src="docs/en.png" width="330" alt="Button order and shortcut keys">
  <img src="docs/screenshots/chrome-appearance-en.png" width="330" alt="Horizontal layout with dark buttons">
  <br><em>Button order and shortcut keys · Horizontal layout with dark buttons</em>
</p>

Preview size, spacing, layout, shape, theme and opacity. Advanced settings include a position lock, edge snapping, a three-second fade and an optional filter for `/i/` pages.

## Data and compatibility

Settings are local by default. Optional Chrome sync and JSON backups exclude position. Turning off sync keeps the remote copy. The interface follows Chrome’s language and falls back to English.

<details>
<summary>Screenshots · Edge snapping and three-second fade</summary>
<p align="center"><img src="docs/screenshots/chrome-advanced-en.png" width="360" alt="Edge snapping and three-second fade"></p>
</details>

<a name="help"></a>

## FAQ

**Why is the toolbar missing?**

Check the main switch and reload the Feedly tab. The optional page filter only shows the toolbar under `/i/`. Reset its position in Advanced.

**Why does a key do nothing?**

Only [Feedly shortcuts](https://docs.feedly.com/docs/personalization-reading-experience) work. A custom key sends that key without remapping Feedly. Website changes or input focus can prevent actions. If a button stops working, try the physical key and press `?` in Feedly.

<a name="dev"></a>

## Development

No compilation required. The popup saves settings in Chrome Storage. The content script renders the controls on Feedly and sends keyboard events. To check the source and build a ZIP in `dist/`, use Node.js 24 and Python 3.

```sh
node tests/check.cjs
python3 tools/package.py
```

[Browser tests · Playwright](CONTRIBUTING.md)

<a name="versions"></a>

## Changes

- [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · 2026-12-31 UTC — Adds presets, appearance controls, backups and seven languages.
- [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · 2026-11-25 UTC — Three draggable buttons

[Full changelog](CHANGELOG.md)

## Author and license

[7mentori](https://github.com/7mentori) · No license is declared in the repository.
