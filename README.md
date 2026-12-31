# Feedly Floating Navigation

**English** · [繁體中文](docs/README.zh_TW.md) · [简体中文](docs/README.zh_CN.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Français](docs/README.fr.md) · [Español](docs/README.es.md)

Navigate Feedly with movable buttons, custom shortcuts and reading modes.

![Floating toolbar on a local demo page](docs/toolbar-en.png)

<details>
<summary>Button settings</summary>

![Button settings](docs/en.png)

</details>

## Install the beta

Download the extension ZIP from [Releases](https://github.com/7mentori/Feedly-Floating-Navigation/releases), extract it, then open `chrome://extensions`. Enable **Developer mode**, choose **Load unpacked** and select the folder containing `manifest.json`. Reload Feedly. To update an unpacked copy, replace its extension files in the same directory and click Reload.

## Using the toolbar

Click a button to send its key. Drag any button to move the group. The extension menu lets you arrange 1–9 buttons using the handles or arrows. Choose a preset to replace the current list.

| Preset | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Classic · K M N | Open previous (K) | Read / unread (M) | Select next (N) |
| Read · K M J | Open previous (K) | Read / unread (M) | Open next (J) |
| Select · P M N | Select previous (P) | Read / unread (M) | Select next (N) |

Preview size, spacing, layout, shape, theme and opacity. Advanced settings include a position lock, edge snapping, a three-second fade and an optional filter for `/i/` pages.

## Data and compatibility

Settings are local by default. Optional Chrome sync and JSON backups exclude position. Turning off sync keeps the remote copy. The interface follows Chrome’s language and falls back to English.

Only [Feedly shortcuts](https://docs.feedly.com/docs/personalization-reading-experience) work. A custom key sends that key without remapping Feedly. Website changes or input focus can prevent actions. If a button stops working, try the physical key and press `?` in Feedly.
