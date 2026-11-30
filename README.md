# Claude Code Christmas Party Theme 🎄

A cozy pixel-art Christmas party theme for the **Claude desktop app** (Code tab).
Claude desktop 앱의 Code 탭을 따뜻한 도트그래픽 크리스마스 파티 방으로 바꿔 주는 테마입니다.

![Theme preview](docs/preview.png)

## 특징

- **움직이는 배경**: 트리, 벽난로, 리스, 종, 전구가 있는 크리스마스 파티 방. 100% 벡터 SVG로 그렸습니다.
  - 미니 캐릭터들이 각자 다른 박자로 점프하거나 몸을 흔들며 춤춥니다.
  - 벽난로 불꽃이 넘실대고 불씨가 올라갑니다.
  - 전구와 촛불이 천천히 반짝입니다.
- **클릭 파티클**: 빈 배경을 클릭하면 그 자리에서 금색 별, 리스, 종, 작은 선물상자가 터집니다. GPU 셰이더로 그리며 모든 GPU에서 60fps로 동작합니다.
- **눈 가속**: 메시지를 보내면 2초 동안 창밖 눈이 빨라집니다. 연속으로 보내면 최대 3배까지 빨라집니다.
- **패널 대응 (실험적)**: 사이드바나 오른쪽 패널을 열면 장면이 가려지지 않도록 가운데 벽을 좁혀 재배치합니다.
- **선물상자 말풍선**: 내 메시지가 금색 리본을 두른 빨강·초록 선물상자 모양으로 표시됩니다.

  ![Gift-box message bubbles](docs/messages.png)

- **따뜻한 다크 컬러**: 앱 UI 전체를 벽난로 불빛 톤의 다크 테마로 바꿉니다. 시스템이 라이트 모드여도 다크로 표시됩니다.
- **사운드**: 은은한 겨울바람, 먼 썰매방울 소리, 메시지를 보내거나 작업이 끝날 때 울리는 작은 종소리. 세션 제목줄의 🔈 스피커 버튼을 눌러야 켜집니다.
- **동작 줄이기 지원**: OS에서 동작 줄이기를 켜면 애니메이션 없이 완성된 정지 화면으로 표시됩니다.

## 설치

> 이 테마는 hooks 모듈(`hooks.modules`) 형식을 지원하는 최신 Claude Code가 필요합니다. 2.1.330에서 검증했습니다. 이전 버전(예: 2.1.207)은 설치되지 않습니다.

**터미널에서** Claude Code를 실행한 뒤 프롬프트에 입력:

```
/plugin install christmas-party-high-resolution --marketplace imsangjun/claude_code_christmas_party_theme
```

마켓플레이스 추가를 묻는 질문에 `y`를 누르고, 설치 범위는 **user**를 선택하세요. user 범위로 설치하면 데스크톱 앱 세션에도 테마가 적용됩니다.

**셸에서:**

```
claude plugin install christmas-party-high-resolution --marketplace imsangjun/claude_code_christmas_party_theme
```

**데스크톱 앱에서** (`/plugin` 명령이 동작하지 않는 경우):
입력창 옆 **+** → **Plugins** → **Add marketplace**에 `imsangjun/claude_code_christmas_party_theme` 입력 → **Add plugin**

## 업데이트

이미 설치했다면 셸에서 아래 두 줄을 실행한 뒤 Claude Code(또는 데스크톱 앱 세션)를 다시 시작하세요.

```
claude plugin marketplace update christmas-party-theme
claude plugin update christmas-party-high-resolution@christmas-party-theme
```

첫 줄은 이 저장소의 최신 내용을 받아 오고, 둘째 줄은 설치된 테마를 새 버전으로 올립니다. 터미널의 Claude Code 안에서는 `/plugin`을 입력해 같은 작업을 할 수 있습니다.

## 참고 사항

- 테마는 **Claude 데스크톱 앱과 모바일 앱**에서만 그려집니다. 터미널과 VS Code에는 표시되지 않습니다.
- 권한 확인 창, 질문 창, 코드 블록, 메시지 입력창은 앱 기본 모양을 유지합니다.
- 한 번에 하나의 테마만 적용됩니다. 다른 테마 모드와 함께 켜면 마지막으로 설정된 테마가 보입니다.
- 패널 대응 기능은 입력창 위치로 화면을 추정하는 방식입니다. 양쪽에 비슷한 폭의 패널이 열리면 효과가 없습니다.
- 약한 GPU나 동작 줄이기 환경에서는 클릭 파티클과 패널 대응 기능 없이 기본 장면만 표시됩니다.

## 구조

```
.claude-plugin/
  plugin.json        플러그인 정보
  marketplace.json   이 저장소를 마켓플레이스로 만드는 파일
hooks/
  hooks.json         훅 모듈 등록
  register.tsx       테마 설정 (색, 배경, 말풍선 스타일, 사운드, 눈 가속)
  scene.ts           배경 장면 SVG
  party-follow.ts    패널 대응 + 클릭 파티클 셰이더 (사용 중)
  party-burst.ts     클릭 파티클만 있는 셰이더 (안정 버전 대체용)
  burst.ts           눈송이 클릭 셰이더 (이전 버전)
  make-colors.js     색 토큰 생성기
docs/                README 이미지
```

패널 대응 기능이 어색하면 `hooks/register.tsx`의 `<Shader module="./party-follow.ts">`를 `./party-burst.ts`로 바꾸세요. 클릭 파티클만 있는 안정 버전이 됩니다.

## 라이선스

[MIT License](LICENSE)

## 면책

이 프로젝트는 팬이 만든 비공식 테마이며 Anthropic과 관련이 없고, Anthropic이 보증하지 않습니다. Claude는 Anthropic의 상표입니다.

This is an unofficial, fan-made theme. It is not affiliated with or endorsed by Anthropic. Claude is a trademark of Anthropic.
