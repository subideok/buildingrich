# 아임웹 코드 위젯 코드 (커밋 c3673ff)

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

## 섹션별 코드
섹션마다 아임웹 섹션 하나 + 코드 위젯 하나에 아래 코드를 그대로 붙여 넣으세요. 위에서부터 순서대로 쌓으면 시안 순서와 같습니다.

### 메인 (`main`)

#### 1. 01-hero
```html
<div data-br="main/01-hero"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 2. 02-worry
```html
<div data-br="main/02-worry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 3. 03-strategy
```html
<div data-br="main/03-strategy"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 4. 04-cases
```html
<div data-br="main/04-cases"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 5. 05-solutions
```html
<div data-br="main/05-solutions"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 6. 06-expert
```html
<div data-br="main/06-expert"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 7. 07-process
```html
<div data-br="main/07-process"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 8. 08-reviews
```html
<div data-br="main/08-reviews"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 9. 09-inquiry
```html
<div data-br="main/09-inquiry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

### 회사소개 (`about`)

#### 1. 01-intro
```html
<div data-br="about/01-intro"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 2. 02-one-stop
```html
<div data-br="about/02-one-stop"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 3. 03-why
```html
<div data-br="about/03-why"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 4. 04-experts
```html
<div data-br="about/04-experts"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

### 서비스안내 (`service`)

#### 1. 01-scope
```html
<div data-br="service/01-scope"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 2. 02-free
```html
<div data-br="service/02-free"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 3. 03-paid
```html
<div data-br="service/03-paid"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 4. 04-onestop
```html
<div data-br="service/04-onestop"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 5. 05-inquiry
```html
<div data-br="service/05-inquiry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

### 솔루션 공실·임대수익 개선 (`solution-vacancy`)

#### 1. 01-hero
```html
<div data-br="solution-vacancy/01-hero"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 2. 02-worry
```html
<div data-br="solution-vacancy/02-worry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 3. 03-statement
```html
<div data-br="solution-vacancy/03-statement"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 4. 04-vacancy-causes
```html
<div data-br="solution-vacancy/04-vacancy-causes"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 5. 05-income-causes
```html
<div data-br="solution-vacancy/05-income-causes"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 6. 06-case
```html
<div data-br="solution-vacancy/06-case"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 7. 07-process
```html
<div data-br="solution-vacancy/07-process"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 8. 08-inquiry
```html
<div data-br="solution-vacancy/08-inquiry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

### 솔루션 매각전략 (`solution-sale`)

#### 1. 01-hero
```html
<div data-br="solution-sale/01-hero"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 2. 02-worry
```html
<div data-br="solution-sale/02-worry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 3. 03-statement
```html
<div data-br="solution-sale/03-statement"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 4. 04-process
```html
<div data-br="solution-sale/04-process"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 5. 05-case-nonhyeon
```html
<div data-br="solution-sale/05-case-nonhyeon"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 6. 06-case-yangjae
```html
<div data-br="solution-sale/06-case-yangjae"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 7. 07-inquiry
```html
<div data-br="solution-sale/07-inquiry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

### 솔루션 공사서비스 (`solution-construction`)

#### 1. 01-hero
```html
<div data-br="solution-construction/01-hero"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 2. 02-reality
```html
<div data-br="solution-construction/02-reality"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 3. 03-b-cost
```html
<div data-br="solution-construction/03-b-cost"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 4. 04-statement
```html
<div data-br="solution-construction/04-statement"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 5. 05-process
```html
<div data-br="solution-construction/05-process"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 6. 06-case
```html
<div data-br="solution-construction/06-case"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 7. 07-why
```html
<div data-br="solution-construction/07-why"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 8. 08-inquiry
```html
<div data-br="solution-construction/08-inquiry"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

### 강의/세미나 (`seminar`)

#### 1. 01-title
```html
<div data-br="seminar/01-title" data-no-fp></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 2. 02-tabs
```html
<div data-br="seminar/02-tabs"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```

#### 3. 03-board
```html
<div data-br="seminar/03-board"></div>
<script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@c3673ff/loader.js"></script>
```
