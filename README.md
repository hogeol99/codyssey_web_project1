# 반응형 포트폴리오 웹사이트

순수 HTML / CSS / JavaScript로 만든 반응형 포트폴리오입니다. GitHub API로 저장소 목록을 불러와 Projects 섹션에 보여 줍니다.

- **배포 URL:** https://hogeol99.github.io/codyssey_web_project1/
- **저장소:** https://github.com/hogeol99/codyssey_web_project1

## 사용 기술
- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript (ES6+, Fetch API, async/await, IntersectionObserver, localStorage)
- GitHub REST API, GitHub Pages
- Formspree (문의 폼 이메일 전송)

## 주요 기능
- 반응형 레이아웃 (모바일 퍼스트, 브레이크포인트 768px / 1024px)
- 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼
- 다크 모드 (localStorage 저장, 시스템 설정 감지)
- 스크롤 애니메이션, Hero 타이핑 효과
- 문의 폼 유효성 검사 (필수값, 이메일 형식, 메시지 10자 이상) + Formspree로 실제 이메일 전송 (보내는 중 / 성공 / 실패 상태 표시)
- GitHub 저장소 목록 (로딩 / 에러 / 빈 상태 처리, 언어 필터)

## 설정값
| 항목 | 값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 스크롤 탑 버튼 표시 | 스크롤 300px 이상 |
| Intersection Observer threshold | 0.2 |

## 상태 → 렌더링 흐름
1. 다크 모드 버튼 클릭 → `theme` 상태 변경 → `data-theme` 속성 변경 → CSS 변수로 전체 색상 변경
2. API 호출 → `status`(loading/success/error) 변경 → Projects 영역 렌더링 변경
3. 폼 입력 → 필드별 유효성 상태 변경 → 에러 메시지 표시/숨김
4. 필터 버튼 클릭 → `filter` 상태 변경 → 프로젝트 목록 변경
5. 폼 제출 → 전송 상태(보내는 중 / 성공 / 실패) 변경 → 버튼 잠금·결과 메시지 변경

## 스크린샷
| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱](images/screenshot-desktop.png) | ![모바일](images/screenshot-mobile.png) | ![다크 모드](images/screenshot-dark.png) |

## 실행 방법
VS Code의 Live Server 확장으로 `index.html`을 엽니다.
