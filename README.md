# 빌딩앤리치 메인 시안2 (PC)

## 파일
- section.html : 본문 마크업 (헤더 ~ 푸터)
- style.css : 스타일
- buildingrich.js : 로더 (CSS·마크업 불러오고 헤더/타이핑/등장효과/폼 동작 실행)
- img/ : 이미지 14장

## 아임웹 코드 위젯에 붙일 코드
```html
<div id="br-root"></div>
<script src="https://cdn.jsdelivr.net/gh/GITHUB아이디/저장소이름@main/buildingrich.js"></script>
```

## 수정 반영
jsDelivr는 @main을 최대 12시간 캐시합니다. 바로 반영하려면
https://purge.jsdelivr.net/gh/GITHUB아이디/저장소이름@main/파일이름 을 열거나,
릴리스 태그(v1, v2…)를 만들고 @main 대신 @v2 처럼 지정하세요.
