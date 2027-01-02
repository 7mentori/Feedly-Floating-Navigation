[English](../README.md) · [繁體中文](README.zh_TW.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · **한국어** · [Français](README.fr.md) · [Español](README.es.md)

<p align="center"><img src="../icons/128.png" width="74" alt="Feedly 플로팅 탐색"></p>

<h1 align="center">Feedly 플로팅 탐색</h1>

<p align="center">이동식 버튼과 단축키로 Feedly를 탐색하세요.</p>

<p align="center">
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation" alt="안정 버전 다운로드 V1.0.0"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation?include_prereleases&amp;label=latest" alt="릴리스 기록"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/actions/workflows/package.yml"><img src="https://img.shields.io/github/actions/workflow/status/7mentori/Feedly-Floating-Navigation/package.yml?branch=main" alt="빌드 상태"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/V1.0.0/Feedly-Floating-Navigation-v1.0.0-three-buttons.zip">안정 버전 다운로드 · 1.0.0 ZIP</a></strong>  ·  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/v1.3.0-beta.1/Feedly-Floating-Navigation-v1.3.0-beta.1.zip">베타 사용해 보기 · 1.3.0-beta.1 ZIP</a></strong>
  <br><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0">릴리스 노트 1.0.0</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1">릴리스 노트 1.3.0-beta.1</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases">모든 버전</a>
</p>

<p align="center">
  <img src="toolbar-ko.png" width="760" alt="로컬 데모 페이지의 플로팅 도구 모음">
  <br><em>Chrome에서 확장 API를 모의 구현한 로컬 데모입니다. 기본 단축키 K/M/N을 보여 줍니다.</em>
</p>

<p align="center"><a href="#install">설치</a> · <a href="#usage">사용법</a> · <a href="#controls">도구 모음 설정</a> · <a href="#help">FAQ</a> · <a href="#dev">개발 및 테스트</a> · <a href="#versions">변경 기록</a></p>

<a name="install"></a>

## 설치

Manifest V3를 지원하는 데스크톱 Chrome에서 실행합니다. CPU 종류와 관계없이 같은 ZIP을 사용합니다. 아래 설정 화면은 베타 버전입니다.

1. 원하는 ZIP의 압축을 풉니다. `chrome://extensions`에서 개발자 모드를 켜고 ‘압축해제된 확장 프로그램을 로드합니다’를 누르세요.
2. `manifest.json`이 있는 폴더를 선택하세요. 안정 버전은 `Feedly-Floating-Navigation/` 하위 폴더에, 베타는 ZIP 최상위에 있습니다.
3. Feedly를 새로고침하세요. 업데이트할 때는 같은 폴더의 파일을 교체한 뒤 Chrome에서 확장 프로그램을 다시 로드하고 Feedly를 새로고침하세요.

<a name="usage"></a>

## 사용법 · 1.3.0-beta.1

Feedly 글 목록을 여세요. 기본 모드에서 ▽를 누르면 다음 글을 열지 않고 선택합니다. 바로 읽으려면 펼쳐 읽기 모드에서 ▼를 누르세요. **M**은 선택한 글의 읽음 상태를 전환합니다.

| 프리셋 | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 기본 · K M N | 이전 글 열기 (K) | 읽음 전환 (M) | 다음 글 선택 (N) |
| 펼쳐 읽기 · K M J | 이전 글 열기 (K) | 읽음 전환 (M) | 다음 글 열기 (J) |
| 선택 · P M N | 이전 글 선택 (P) | 읽음 전환 (M) | 다음 글 선택 (N) |

<a name="controls"></a>

## 도구 모음 설정 · 1.3.0-beta.1

버튼을 누르면 단축키를 보냅니다. 아무 버튼이나 끌면 전체가 이동합니다. 확장 메뉴에서 핸들이나 화살표로 버튼 1~9개를 정렬하세요. 프리셋을 선택하면 기존 목록이 바뀝니다.

‘나중에 읽기(S)’ 같은 동작을 선택하거나 영문자 또는 숫자 한 자를 중복 없이 입력하세요. 자동으로 저장되므로 기존 목록을 보관하려면 프리셋 변경 전에 JSON으로 내보내세요.

<p align="center">
  <img src="ko.png" width="330" alt="버튼 순서 및 단축키">
  <img src="screenshots/chrome-appearance-ko.png" width="330" alt="가로 배치와 어두운 버튼 미리 보기">
  <br><em>버튼 순서 및 단축키 · 가로 배치와 어두운 버튼 미리 보기</em>
</p>

크기, 간격, 배치, 모양, 테마와 불투명도를 미리 볼 수 있습니다. 고급 설정에서 위치 고정, 가장자리 맞춤, 3초 후 흐리게 표시, `/i/` 페이지만 표시를 선택할 수 있습니다.

## 데이터 및 호환성

기본적으로 로컬에 저장합니다. Chrome 동기화와 JSON 백업에는 위치가 포함되지 않습니다. 동기화를 꺼도 클라우드 사본은 남습니다. Chrome 언어를 따르며 지원하지 않는 언어는 영어로 표시합니다.

<details>
<summary>화면 예시 · 가장자리 맞춤 및 3초 후 흐리게 표시</summary>
<p align="center"><img src="screenshots/chrome-advanced-ko.png" width="360" alt="가장자리 맞춤 및 3초 후 흐리게 표시"></p>
</details>

<a name="help"></a>

## FAQ

**도구 모음이 보이지 않나요?**

표시 스위치를 확인하고 Feedly를 새로고침하세요. 페이지 필터를 켜면 `/i/` 아래에서만 표시됩니다. 고급 설정에서 위치를 초기화할 수 있습니다.

**버튼이 작동하지 않나요?**

키를 변경해도 [Feedly 단축키](https://docs.feedly.com/docs/personalization-reading-experience) 자체는 바뀌지 않습니다. 사이트 변경이나 입력란 포커스로 동작하지 않으면 키보드로 시도하고 Feedly에서 `?`를 누르세요.

<a name="dev"></a>

## 개발 및 테스트

컴파일은 필요 없습니다. 팝업은 설정을 Chrome Storage에 저장하고 콘텐츠 스크립트는 Feedly에 버튼을 표시하고 키 이벤트를 보냅니다. Node.js 24와 Python 3으로 아래 명령을 실행하면 검사 후 `dist/`에 ZIP이 생성됩니다.

```sh
node tests/check.cjs
python3 tools/package.py
```

[브라우저 테스트 · Playwright](../CONTRIBUTING.md)

<a name="versions"></a>

## 변경 기록

- [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · 2026-12-31 UTC — 프리셋, 모양 설정, 백업 및 7개 언어 지원을 추가했습니다.
- [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · 2026-11-25 UTC — 이동 가능한 버튼 세 개

[전체 변경 기록](../CHANGELOG.md)

## 작성자 및 라이선스

[7mentori](https://github.com/7mentori) · 저장소에 라이선스가 명시되어 있지 않습니다.
