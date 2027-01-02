# Changelog

## Unreleased

- Add localized toolbar and settings screenshots, verified download links and separate installation steps for each ZIP. No extension behavior changes since the beta.

## [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · Pre-release · 2026-12-31 UTC

- Keep classic K/M/N and add K/M/J reading and P/M/N selection presets.
- Configure up to nine actions, size, layout, light/dark colors, opacity and idle fading.
- Add position lock, edge snapping, reset, optional Chrome sync and JSON backup.
- Support English, Traditional and Simplified Chinese, Japanese, Korean, French and Spanish.
- Fix numeric codes, localized button labels and position recovery after resizing.
- Migrate legacy keys and coordinates on read. The first drag stores the new edge-relative position.
- To upgrade, replace the unpacked files in place and reload the extension and Feedly tab. The beta ZIP puts `manifest.json` at the root.
- Actions depend on Feedly accepting synthetic keyboard events. Presets replace the current button list. Export JSON first to keep a custom layout.

## [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · Stable · 2026-11-25 UTC

- Initial three-button release with draggable K/M/N controls, saved shortcuts and position, English and Traditional Chinese.
- Load the inner `Feedly-Floating-Navigation/` folder from the extracted ZIP.
