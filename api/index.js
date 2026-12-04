// 서버가 내려간 동안의 임시 공사중 화면. 파일이 없는 모든 주소가 여기로 온다(vercel.json).
// 200 이 아니라 503 으로 답해야 검색 사이트가 기존에 색인한 제목·설명을 이 화면으로 바꾸지 않는다.
const META = require('../meta.json'); // 본 서비스 getLocaleSiteMetadata.ts 의 값

const SITE = 'https://www.altong.com';

const page = (lang, canonical) => {
  const m = META[lang];
  return `<!DOCTYPE html>
<html lang="${lang}" translate="no">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google" content="notranslate">
<title>${m.title}</title>
<meta name="description" content="${m.description}">
<meta name="application-name" content="알통">
<meta name="generator" content="altong">
<meta name="creator" content="알통">
<meta name="keywords" content="알통,Altong,altong,지식,수익,가치,경제,공유,플랫폼">
<meta name="naver-site-verification" content="6076d0ea81f724c7ef78b85bcb4d8422b6ac8fc9">
<meta name="google-adsense-account" content="ca-pub-7462872318385848">
<meta property="og:title" content="${m.openGraphTitle}">
<meta property="og:description" content="${m.openGraphDescription}">
<meta property="og:url" content="${SITE}/${lang}">
<meta property="og:site_name" content="${m.siteName}">
<meta property="og:locale" content="${m.locale}">
<meta property="og:type" content="website">
<meta property="og:image" content="${m.image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="600">
${canonical ? `<link rel="canonical" href="${SITE}/${lang}">\n` : ''}${Object.keys(META)
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}/${l}">`)
    .join('\n')}
<link rel="manifest" href="/manifest.webmanifest">
<link rel="shortcut icon" href="${SITE}/favicon.ico" type="image/x-icon" sizes="16x16">
<link rel="icon" href="${SITE}/favicon.ico" type="image/x-icon" sizes="16x16">
<link rel="icon" href="${SITE}/favicon-96x96.png" type="image/png" sizes="96x96">
<link rel="icon" href="${SITE}/favicon-192x192.png" type="image/png" sizes="192x192">
<style>
  body { margin: 0; min-height: 100vh; min-height: 100dvh; display: flex; align-items: center; justify-content: center;
         padding: 24px; box-sizing: border-box; background: #f8f8f8; color: #333; text-align: center; word-break: keep-all;
         font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif; }
  main { max-width: 420px; width: 100%; background: #fff; border: 1px solid #ededed; border-radius: 16px; padding: 40px 24px; box-sizing: border-box; }
  img { width: 80px; height: auto; }
  h1 { font-size: 22px; margin: 20px 0 12px; }
  p { font-size: 15px; line-height: 1.7; margin: 0; color: #555; }
  .en { margin-top: 16px; font-size: 13px; color: #707070; }
  button { margin-top: 28px; border: 0; border-radius: 8px; padding: 13px 28px; background: #d60820; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
</style>
</head>
<body>
<main>
  <img src="/logo.svg" alt="알통" width="80" height="58">
  <h1 lang="ko">서비스 공사중입니다</h1>
  <p lang="ko">더 안정적인 서비스를 위해 점검하고 있습니다.<br>이용에 불편을 드려 죄송합니다.<br>잠시 후 다시 방문해 주세요.</p>
  <p class="en" lang="en">We are under maintenance. Please check back soon.</p>
  <button type="button" onclick="location.reload()">새로고침</button>
</main>
</body>
</html>`;
};

module.exports = (req, res) => {
  // rewrite 뒤에도 req.url 은 원래 주소다. 아니어도 한국어 메타로 떨어질 뿐이다.
  const [first, second] = String(req.url || '/').split('?')[0].split('/').filter(Boolean);
  const lang = Object.hasOwn(META, first) ? first : 'ko';
  // 대표 주소(/, /ko, /ko/main)에만 canonical 을 단다. 개별 글 주소를 대표 주소로 합치면 안 된다.
  const canonical = !second || second === 'main';

  res.statusCode = 503;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store'); // 복구 뒤에 공사중 화면이 남지 않게
  res.setHeader('Retry-After', '3600');
  res.end(page(lang, canonical));
};
