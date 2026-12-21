# 빌딩앤리치 2차 수정시안 (섹션 스크롤 적용안)

2026-12-18 2차 수정시안(섹션 스크롤 효과 적용안)을 페이지·섹션별로 나눠 둔 저장소입니다.
아임웹 코드 위젯에 짧은 로더 코드를 넣으면 섹션이 jsDelivr로 바로 불러와집니다.
성공사례 페이지는 아임웹에서 직접 만들어서 여기 없습니다. 헤더·푸터·플로팅 버튼도 아임웹 기본 기능을 쓰므로 섹션에 넣지 않았습니다.

## 폴더
- `loader.js` : 코드 위젯이 부르는 로더. 공통 CSS·스크립트를 한 번만 넣고, 섹션 HTML을 불러와 이미지 주소를 맞춰 줍니다.
- `site.css` : 시안 전체 공통 스타일 (시안 원본 그대로)
- `br-common.js` : 등장 효과, 화면 맞춤, 섹션 스크롤(PC 1024px 이상), 칼국수집→스타벅스 STEP, 히어로 타이핑 (시안 원본 + 로더용 `window.brRefresh` 한 줄)
- `sections/페이지/섹션/section.html` : 그 섹션 코드. 옆의 `img/`, `icon/`가 그 섹션 이미지, `preview.jpg`는 완성 기준 캡처
- `pages/페이지.html` : 페이지 전체 미리보기 (저장소를 내려받아 브라우저로 열기)
- `test/페이지.html` : 로더 방식 그대로 섹션을 조립한 테스트 페이지
- `imweb-widget-codes.md` : 섹션별로 코드 위젯에 붙일 코드 (커밋 7a6b76f 고정 주소)

## 페이지와 섹션
| 페이지 | 폴더 | 섹션 |
|---|---|---|
| 메인 | `main` | `01-hero`, `02-worry`, `03-strategy`, `04-cases`, `05-solutions`, `06-expert`, `07-process`, `08-reviews`, `09-inquiry` |
| 회사소개 | `about` | `01-intro`, `02-one-stop`, `03-why`, `04-experts` |
| 서비스안내 | `service` | `01-scope`, `02-free`, `03-paid`, `04-onestop`, `05-inquiry` |
| 솔루션 공실·임대수익 개선 | `solution-vacancy` | `01-hero`, `02-worry`, `03-statement`, `04-vacancy-causes`, `05-income-causes`, `06-case`, `07-process`, `08-inquiry` |
| 솔루션 매각전략 | `solution-sale` | `01-hero`, `02-worry`, `03-statement`, `04-process`, `05-case-nonhyeon`, `06-case-yangjae`, `07-inquiry` |
| 솔루션 공사서비스 | `solution-construction` | `01-hero`, `02-reality`, `03-b-cost`, `04-statement`, `05-process`, `06-case`, `07-why`, `08-inquiry` |
| 강의/세미나 | `seminar` | `01-title`, `02-tabs`, `03-board` |

## 아임웹 페이지 주소(URL) 맞추기
섹션 안 버튼·카드 링크는 도메인 없이 페이지 주소만 씁니다. 그래서 도메인을 바꿔도 링크는 그대로 작동합니다.
아임웹 메뉴의 페이지 URL을 아래 이름으로 맞추면 링크가 바로 이어집니다.

| 페이지 | 아임웹 페이지 URL |
|---|---|
| 메인 | `/index` (`/`로 열려도 같음) |
| 회사소개 | `/about` |
| 빌딩 솔루션 | `/solutions` |
| 공실·임대수익 개선 | `/vacancy` |
| 매각 전략 | `/sales-strategy` |
| 공사서비스 | `/construction` |
| 성공사례 | `/projects` |
| 성공사례 상세 | `/case01` ~ `/case34` |
| 서비스 안내 | `/services` |
| 강의/세미나 | `/edu` |

성공사례(`/projects`, `/case01`~`/case34`)와 강의/세미나(`/edu`)는 `br-common.js`에서 섹션 스크롤이 빠지도록 맞춰 두었습니다.

## 아임웹에 넣는 법
1. 아임웹 섹션 하나에 코드 위젯 하나. 섹션 설정은 위아래 여백 0, 가로 100% 확장.
2. `imweb-widget-codes.md`에서 그 섹션 코드를 복사해 붙여 넣기. 예:
```html
<div data-br="main/01-hero"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@커밋/loader.js"></script>
```
3. 아임웹 기본 위젯으로 직접 만든 섹션은 섹션 설정 CSS 클래스에 `br-snap`을 넣어야 섹션 스크롤이 그 섹션에서도 멈춥니다.
4. 강의/세미나처럼 섹션 스크롤을 빼야 하는 페이지는 그 페이지 첫 코드 위젯의 div에 `data-no-fp`를 붙입니다. (강의/세미나 코드는 이미 붙어 있음)
5. 섹션 스크롤 자체를 끄려면 `br-common.js`의 `FP_ON`을 false로 바꿔 커밋하고, 위젯 주소의 커밋 번호를 새 번호로 바꿉니다.

## 고칠 때
- 파일을 고쳐 커밋하면 새 커밋 번호가 생깁니다. 위젯 주소의 `@커밋`을 새 번호로 바꾸면 바로 반영됩니다. (`@main`은 jsDelivr가 최대 12시간 캐시)
- 페이지 URL을 위 표와 다르게 정했다면, 해당 `section.html`의 `href="/..."`만 바꾸면 됩니다.

## 용량
- 사진·아이콘은 webp로 바꾸고 1920px 넘는 것은 줄였습니다 (10.2MB → 5.7MB). 히어로 영상은 소리 없는 1080p로 다시 인코딩 (2.9MB → 1.1MB).
- 히어로 영상 포스터는 `sections/main/01-hero/img/hero-poster.webp` (2.1MB PNG → 0.16MB).
