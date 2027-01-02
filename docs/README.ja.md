[English](../README.md) · [繁體中文](README.zh_TW.md) · [简体中文](README.zh_CN.md) · **日本語** · [한국어](README.ko.md) · [Français](README.fr.md) · [Español](README.es.md)

<p align="center"><img src="../icons/128.png" width="74" alt="Feedly フローティングナビ"></p>

<h1 align="center">Feedly フローティングナビ</h1>

<p align="center">移動できるボタンとショートカットで Feedly を快適に閲覧できます。</p>

<p align="center">
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation" alt="安定版をダウンロード V1.0.0"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation?include_prereleases&amp;label=latest" alt="リリース履歴"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/actions/workflows/package.yml"><img src="https://img.shields.io/github/actions/workflow/status/7mentori/Feedly-Floating-Navigation/package.yml?branch=main" alt="ビルド状況"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/V1.0.0/Feedly-Floating-Navigation-v1.0.0-three-buttons.zip">安定版をダウンロード · 1.0.0 ZIP</a></strong>  ·  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/v1.3.0-beta.1/Feedly-Floating-Navigation-v1.3.0-beta.1.zip">ベータ版を試す · 1.3.0-beta.1 ZIP</a></strong>
  <br><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0">リリースノート 1.0.0</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1">リリースノート 1.3.0-beta.1</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases">すべてのリリース</a>
</p>

<p align="center">
  <img src="toolbar-ja.png" width="760" alt="ローカルのデモページ上のフローティングツールバー">
  <br><em>拡張機能 API を模擬した Chrome のローカルデモです。初期設定の K・M・N を表示しています。</em>
</p>

<p align="center"><a href="#install">インストール</a> · <a href="#usage">使い方</a> · <a href="#controls">カスタマイズ</a> · <a href="#help">FAQ</a> · <a href="#dev">開発とテスト</a> · <a href="#versions">変更履歴</a></p>

<a name="install"></a>

## インストール

Manifest V3 対応のデスクトップ版 Chrome で動作します。CPU の種類にかかわらず ZIP は共通です。以下の設定画面はベータ版のものです。

1. どちらかの ZIP を展開します。`chrome://extensions` でデベロッパー モードを有効にして「パッケージ化されていない拡張機能を読み込む」をクリックします。
2. `manifest.json` があるフォルダを選びます。安定版では `Feedly-Floating-Navigation/` 内、ベータ版では ZIP の直下です。
3. Feedly を再読み込みします。更新時は同じフォルダ内のファイルを差し替え、Chrome で拡張機能を再読み込みしてから Feedly を更新します。

<a name="usage"></a>

## 使い方 · 1.3.0-beta.1

Feedly の記事一覧を開きます。「従来」で ▽ を押すと、次の記事を開かずに選択できます。すぐに読むには「開いて読む」に切り替えて ▼ を押します。**M** で選択中の記事の既読と未読を切り替えます。

| プリセット | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 従来 · K M N | 前の記事を開く（K） | 既読／未読（M） | 次の記事を選択（N） |
| 開いて読む · K M J | 前の記事を開く（K） | 既読／未読（M） | 次の記事を開く（J） |
| 選択 · P M N | 前の記事を選択（P） | 既読／未読（M） | 次の記事を選択（N） |

<a name="controls"></a>

## カスタマイズ · 1.3.0-beta.1

ボタンを押すとキーを送信します。どのボタンをドラッグしても全体が移動します。設定では 1～9 個のボタンをハンドルや矢印で並べ替えられます。プリセットを選ぶとリストが置き換わります。

「後で読む（S）」などの操作を選ぶか、重複しない英数字を 1 文字ずつ入力します。自動保存されるため、現在の一覧を残すにはプリセット変更前に JSON を出力してください。

<p align="center">
  <img src="ja.png" width="330" alt="ボタンの順序とキー">
  <img src="screenshots/chrome-appearance-ja.png" width="330" alt="横並びのダークボタン">
  <br><em>ボタンの順序とキー · 横並びのダークボタン</em>
</p>

サイズ、間隔、配置、形、テーマ、不透明度をプレビューできます。詳細設定で位置の固定、左右端への吸着、3 秒後のフェード、`/i/` のみの表示を選べます。

## データと互換性

通常は端末に保存します。Chrome 同期と JSON バックアップに位置は含まれません。同期を切ってもクラウドの設定は残ります。表示言語は Chrome に従い、未対応の場合は英語になります。

<details>
<summary>操作画面 · 左右への吸着と 3 秒後のフェード</summary>
<p align="center"><img src="screenshots/chrome-advanced-ja.png" width="360" alt="左右への吸着と 3 秒後のフェード"></p>
</details>

<a name="help"></a>

## FAQ

**ツールバーが見えない場合は？**

表示スイッチを確認して Feedly を再読み込みします。表示制限を有効にすると `/i/` 配下でのみ表示されます。「詳細」で位置をリセットできます。

**キーが反応しない場合は？**

任意のキーを送信できますが、[Feedly のキー割り当て](https://docs.feedly.com/docs/personalization-reading-experience) は変わりません。サイトの変更や入力欄のフォーカスで動作しない場合は、実際のキーを試し、Feedly で `?` を押してください。

<a name="dev"></a>

## 開発とテスト

コンパイルは不要です。ポップアップが設定を Chrome Storage に保存し、コンテンツスクリプトが Feedly にボタンを表示してキーイベントを送ります。Node.js 24 と Python 3 で以下を実行すると、検証後に `dist/` に ZIP が作成されます。

```sh
node tests/check.cjs
python3 tools/package.py
```

[ブラウザテスト · Playwright](../CONTRIBUTING.md)

<a name="versions"></a>

## 変更履歴

- [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · 2026-12-31 UTC — プリセット、外観設定、バックアップ、7 言語対応を追加。
- [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · 2026-11-25 UTC — ドラッグできる 3 つのボタン

[変更履歴の詳細](../CHANGELOG.md)

## 作者とライセンス

[7mentori](https://github.com/7mentori) · ライセンスの記載はありません。
