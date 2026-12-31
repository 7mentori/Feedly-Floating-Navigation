# Feedly 플로팅 탐색

[English](../README.md) · [繁體中文](README.zh_TW.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · **한국어** · [Français](README.fr.md) · [Español](README.es.md)

이동식 버튼과 단축키로 Feedly를 탐색하세요.

![로컬 데모 페이지의 플로팅 도구 모음](toolbar-ko.png)

<details>
<summary>버튼 설정</summary>

![버튼 설정](ko.png)

</details>

## 베타 설치

[Releases](https://github.com/7mentori/Feedly-Floating-Navigation/releases)에서 확장 프로그램 ZIP을 내려받아 압축을 풉니다. `chrome://extensions`에서 개발자 모드를 켜고 ‘압축해제된 확장 프로그램을 로드합니다’를 눌러 `manifest.json`이 있는 폴더를 선택한 다음 Feedly를 새로고침하세요. 업데이트할 때는 같은 폴더의 파일을 교체하고 확장 프로그램을 새로고침하세요.

## 사용법

버튼을 누르면 단축키를 보냅니다. 아무 버튼이나 끌면 전체가 이동합니다. 확장 메뉴에서 핸들이나 화살표로 버튼 1~9개를 정렬하세요. 프리셋을 선택하면 기존 목록이 바뀝니다.

| 프리셋 | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 기본 · K M N | 이전 글 열기 (K) | 읽음 전환 (M) | 다음 글 선택 (N) |
| 펼쳐 읽기 · K M J | 이전 글 열기 (K) | 읽음 전환 (M) | 다음 글 열기 (J) |
| 선택 · P M N | 이전 글 선택 (P) | 읽음 전환 (M) | 다음 글 선택 (N) |

크기, 간격, 배치, 모양, 테마와 불투명도를 미리 볼 수 있습니다. 고급 설정에서 위치 고정, 가장자리 맞춤, 3초 후 흐리게 표시, `/i/` 페이지만 표시를 선택할 수 있습니다.

## 데이터 및 호환성

기본적으로 로컬에 저장합니다. Chrome 동기화와 JSON 백업에는 위치가 포함되지 않습니다. 동기화를 꺼도 클라우드 사본은 남습니다. Chrome 언어를 따르며 지원하지 않는 언어는 영어로 표시합니다.

키를 변경해도 [Feedly 단축키](https://docs.feedly.com/docs/personalization-reading-experience) 자체는 바뀌지 않습니다. 사이트 변경이나 입력란 포커스로 동작하지 않으면 키보드로 시도하고 Feedly에서 `?`를 누르세요.
