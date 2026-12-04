# 알통 임시 공사중 화면

서버가 내려갔을 때 도메인을 임시로 연결하는 독립 배포물입니다. 빌드와 환경 변수가 필요 없습니다.

- 파일이 없는 모든 주소: **503** + 공사중 화면 (원래 사이트의 제목·설명·OG·인증 메타 유지)
- `public/` 의 파일: 200 (로고, 파비콘, 공유 이미지, robots.txt, sitemap.xml, 앱 링크)
- 503 인 이유: 200 이면 검색 사이트가 기존 제목·설명을 이 화면으로 바꿀 수 있습니다. HTML 정적 파일(`public/index.html`)을 추가하지 마세요.

## 배포

1. Vercel > Add New > Project > 이 저장소 Import → 설정 변경 없이 Deploy
2. Settings > Domains 에 `www.altong.com`, `altong.com` 추가
3. DNS(hosting.co.kr)를 Vercel 화면의 값으로 변경. MX 레코드는 건드리지 않습니다
4. `curl -i https://www.altong.com/ko/main` → `503`, `server: Vercel`

## 복구

DNS 를 원래 값으로 되돌립니다. `altong.com`, `www`, `admin`, `api` 의 원래 A 레코드: `203.245.8.35` (2026-12-04 확인)

장애가 하루이틀을 넘기면 503 이어도 검색 사이트가 색인을 줄이기 시작할 수 있습니다.

## 확인

`node check.js`

## 출처

메타 값은 altong_renewal `main`(9298fe65)에서 옮겼습니다. `og-image.png` 는 2026-09-29 웹 아카이브 사본이고, `og-image-vi.png` 는 원본을 구하지 못해 같은 그림을 씁니다.
