# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 한 학기 동안 제작한 11개의 웹콘텐츠 결과물과 회고를 한곳에 모은 포트폴리오 저장소입니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 「웹콘텐츠 제작」 수업에서 4주차부터 12주차까지 만든 11개 결과물을 **주차별 카드 갤러리 + 필터 + 상세 모달** 형태로 정리한 포트폴리오 사이트입니다.
라이트/다크 모드를 자연스럽게 지원하며, 모바일(390px)부터 데스크톱 화면까지 깨지지 않는 반응형 레이아웃으로 구성했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://baekseungwon1.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드 ID**:
   - `css-layout` & `card`
   - `dialog`, `light-dismiss-a-dialog`, `prevent-page-scroll-under-modal-dialog`
   - `dark-mode` & `dark-mode-toggle`
   - `optimize-image-priority` & `responsive-design` & `accessibility`
2. **가이드 적용으로 달라진 점**:
   - **카드 그리드와 정렬 (`css-layout`, `card`)**: 스킬 없이 만들었다면 미디어 쿼리를 여러 개 작성하고 JavaScript로 카드 높이를 맞추려 했을 것입니다. 가이드에 따라 `repeat(auto-fill, minmax(min(100%, 320px), 1fr))`와 `grid-template-rows: subgrid`, `container: card / inline-size`를 적용해 같은 행에 놓인 카드의 이미지·헤더·본문·버튼 영역이 자동으로 깔끔하게 정렬되도록 구현했습니다.
   - **상세 모달 (`dialog`, `light-dismiss-a-dialog`, `prevent-page-scroll-under-modal-dialog`)**: `<div>` 오버레이에 `overflow: hidden`을 `body`에 거는 구식 방식 대신 네이티브 `<dialog>`와 `showModal()`을 사용했습니다. 포커스 트랩과 `Esc` 닫기를 브라우저가 기본 처리해 주고, `closedby="any"`(미지원 브라우저용 pointerdown/pointerup 폴백 포함)와 `dialog:modal` / `dialog::backdrop`의 `overscroll-behavior: contain`으로 배경 스크롤 체이닝을 막았습니다.
   - **다크 모드 (`dark-mode`, `dark-mode-toggle`)**: `<meta name="color-scheme" content="light dark">`와 초기 FOUC 방지 인라인 스크립트, `light-dark()` 색상 토큰(`@media (prefers-color-scheme: dark)` 폴백 포함), `:root:has(> head > meta[...])` 매핑을 사용해 시스템 설정을 따르면서도 사용자가 전환할 수 있는 테마를 구현했습니다.
   - **이미지 로딩 & 접근성 (`optimize-image-priority`, `accessibility`)**: 모든 스크린샷 경로를 `./screenshots/...` 상대 경로로 두고 `width`/`height`와 `aspect-ratio`를 명시해 레이아웃 이동(CLS)을 방지했습니다. 첫 2장의 카드 이미지는 `fetchPriority="high"`로 우선 로드하고, 아래쪽 이미지는 `loading="lazy"`로 지연 로드했습니다. 또한 Skip Link, `:focus-visible` 포커스 링, 스크린 리더용 보조 문구(`.visually-hidden`)를 적용했습니다.

## 결과물 점검 결과

- **정상 접속 및 동작 확인 완료 (9개)**:
  - `26-w04-calculator` (`https://baekseungwon1.github.io/26-w04-calculator/`)
  - `26-w05-web-inline` — 실제 Fork 저장소 `web-inline` 확인 (`https://baekseungwon1.github.io/web-inline/`)
  - `26-w05-web-plan` (`https://baekseungwon1.github.io/26-w05-web-plan/`)
  - `26-w06-apple` (`https://baekseungwon1.github.io/26-w06-apple/`)
  - `26-w06-minesweeper` (`https://baekseungwon1.github.io/26-w06-minesweeper/`)
  - `26-w08-todo` (`https://baekseungwon1.github.io/26-w08-todo/`)
  - `26-w10-weather` (`https://baekseungwon1.github.io/26-w10-weather/`)
  - `26-w11-mobile-otp` (`https://baekseungwon1.github.io/26-w11-mobile-otp/`)
  - `26-w12-password` (`https://baekseungwon1.github.io/26-w12-password/`)
  - *(참고: 10~12주차 Netlify 일부 링크는 인증/만료 상태가 확인되어 안정적으로 열리는 GitHub Pages URL을 연결했습니다.)*
- **미배포 / 준비 중 표시 (2개)**:
  - `26-w04-profilecard`: GitHub Fork 저장소는 있으나 GitHub Pages가 활성화되어 있지 않아 `url`을 비워 두고 화면에 **"준비 중"**으로 표시했습니다.
  - `26-w09-diary`: GitHub 저장소 및 배포 주소를 아직 연결하지 못해 **"준비 중"**으로 표시해 두었습니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물**:
   11주차 **모바일 OTP**와 12주차 **비밀번호 보안 도구**가 가장 기억에 남습니다. 단순히 화면을 그리는 수준을 넘어 사이버보안과 전공 지식을 웹에 직접 연결해 보았기 때문입니다. 특히 RFC 6238 TOTP 표준에 맞춰 브라우저가 서버 통신 없이 30초 주기로 스마트폰 Authenticator 앱과 동일한 6자리 OTP를 생성하거나, HIBP API에 SHA-1 해시 앞 5글자만 보내는 k-익명성과 `Add-Padding` 방어를 Network 탭으로 직접 검증했을 때 큰 성취감을 느꼈습니다.
2. **AI와 일하는 방식의 변화**:
   처음 4주차에는 Gemini가 만들어 준 코드를 그대로 복사·붙여넣기 하며 에러를 고치는 수준이었지만, 5~8주차에 Copilot 인라인·Plan 모드·Agent와 PRD 문서를 거치며 "무엇을 만들지 먼저 구조화하고 AI에게 지시하는 법"을 익혔습니다. 이후 Antigravity IDE에서는 구현 계획을 먼저 검토하고, `Modern Web Guidance`처럼 최신 웹 표준 지침서를 근거로 코드를 작성하게 하면서 AI를 단순 코드 생성기가 아닌 **설계·검증 파트너**로 활용하게 되었습니다.
3. **4주차의 나와 지금의 나 비교**:
   4주차에는 `git commit`과 파일 분리(`index.html`, `style.css`, `script.js`)조차 낯설었지만, 지금은 `dev`/기능 브랜치 전략으로 버전을 관리하고, React + Vite 프로젝트를 직접 구성하며, `Web Crypto API`·공개 API 분리·XSS 이스케이프 같은 보안 점검까지 스스로 확인해 GitHub Pages에 배포할 수 있게 되었습니다.
4. **앞으로 포트폴리오에 추가하고 싶은 결과물**:
   아직 준비 중인 9주차 감정 일기(Supabase 연동)를 보완해 연결하고, 네트워크 패킷이나 웹 취약점(XSS/CSRF/SQLi) 원리를 안전하게 시뮬레이션해 볼 수 있는 사이버보안 학습용 미니 도구를 만들어 `projects.js`에 계속 추가해 나가고 싶습니다.
