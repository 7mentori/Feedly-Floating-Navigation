# Local checks

The extension runs directly from the repository root without a build step.
Use Node.js 24 and Python 3 for the same checks as CI.

```sh
node --check settings.js
node --check content.js
node --check popup.js
node tests/check.cjs
python3 tools/package.py
```

The ZIP under `dist/` contains only runtime files. Extract it to an empty
directory before using Chrome's **Load unpacked** command.

## Browser checks

With Playwright available to Node, Chrome installed and Playwright Chromium
available, run these from the repository root.

```sh
node tests/browser.cjs
node tests/extension.cjs dist/check
```

For the second command, first extract the ZIP to `dist/check` or pass the
directory containing the unpacked manifest. Without an argument the test
loads the working tree.

The first check runs the popup in all languages with mock APIs and exercises
pointer interactions. Set `FFN_SCREENSHOTS=1` to regenerate the README images.
The second check loads the MV3 extension in a fresh profile and intercepts
the test page locally. Neither exercises the live Feedly application.

Before a stable release, verify all three presets in Feedly's article list
and inline view, including search focus and read status. Check a narrow
window and a second device if enabling Chrome sync. Test the previous
version's saved shortcuts and position before resetting local data.

## Packaging

Update both manifest versions and the popup version label together. The
numeric Chrome version must increase. Use the human-readable version for
the tag and asset name. Run the checks and compare the SHA-256 printed by
the packager with the uploaded release asset.
