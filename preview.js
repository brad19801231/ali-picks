// Vercel 서버 함수: 알리익스프레스 링크의 제목/이미지/가격을 읽어 옵니다.
const OK = h => /(^|\.)aliexpress\.(com|us)$/.test(h) || h === 'ali.ski' || h === 'm.site.naver.com' || h === 'naver.me';
const UA = {
  pc: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
  fb: 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
  tw: 'Twitterbot/1.0',
  mo: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1'
};
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
function meta(html, key) {
  for (const re of [
    new RegExp('<meta[^>]+(?:property|name)=["\']' + key + '["\'][^>]*content=["\']([^"\']*)["\']', 'i'),
    new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']' + key + '["\']', 'i')])
    { const m = html.match(re); if (m) return decode(m[1]).trim(); }
  return '';
}
function ldProduct(html) {
  const out = {};
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = v => {
        if (Array.isArray(v)) return v.forEach(walk);
        if (!v || typeof v !== 'object') return;
        if (v['@graph']) walk(v['@graph']);
        if (/Product/i.test(String(v['@type']))) {
          out.title = out.title || v.name;
          const im = Array.isArray(v.image) ? v.image[0] : v.image;
          out.image = out.image || (im && im.url) || im;
          const of = Array.isArray(v.offers) ? v.offers[0] : v.offers;
          if (of && of.price && !out.price) out.price = of.price + (of.priceCurrency ? ' ' + of.priceCurrency : '');
        }
      };
      walk(JSON.parse(m[1]));
    } catch (e) {}
  }
  return out;
}
function parse(html) {
  const ld = ldProduct(html);
  let title = meta(html, 'og:title') || meta(html, 'twitter:title') || ld.title || '';
  if (!title) { const m = html.match(/<title[^>]*>([^<]*)<\/title>/i); if (m) title = decode(m[1]).trim(); }
  title = String(title).replace(/\s*[-|]\s*AliExpress.*$/i, '').trim();
  let image = meta(html, 'og:image') || meta(html, 'twitter:image') || ld.image || '';
  if (!image) { const m = html.match(/https?:\\?\/\\?\/(?:[^"'\s\\]|\\\/)*alicdn\.com(?:[^"'\s\\]|\\\/)*\.(?:jpg|jpeg|png|webp)/i); if (m) image = m[0].replace(/\\\//g, '/'); }
  if (!image) { const m = html.match(/"imagePathList"\s*:\s*\[\s*"([^"]+)"/); if (m) image = m[1].replace(/\\\//g, '/'); }
  image = String(image);
  if (image.startsWith('//')) image = 'https:' + image;
  if (image.startsWith('http://')) image = 'https://' + image.slice(7);
  if (!/^https:\/\//.test(image)) image = '';
  let price = meta(html, 'product:price:amount');
  const cur = meta(html, 'product:price:currency');
  if (price) price = price + (cur ? ' ' + cur : ''); else price = ld.price ? String(ld.price) : '';
  if (!price) { const m = html.match(/"(?:formattedActivityPrice|formattedPrice|formatedActivityPrice|formatedPrice|minActivityAmount|minAmount)"\s*:\s*"?([^",}]{1,30})/); if (m) price = decode(m[1]).trim(); }
  return { title, image, price };
}
function nextUrl(html, base) {
  const pats = [
    /<meta[^>]+http-equiv=["']refresh["'][^>]*content=["'][^"']*url=([^"']+)["']/i,
    /(?:window\.|top\.|self\.)?location(?:\.href)?\s*=\s*["']([^"']+)["']/i,
    /location\.replace\(\s*["']([^"']+)["']\s*\)/i,
    /(?:url|targetUrl|redirectUrl)["']?\s*[:=]\s*["'](https?:\\?\/\\?\/[^"']*aliexpress[^"']+)["']/i];
  for (const re of pats) {
    const m = html.match(re); if (!m) continue;
    try { return new URL(decode(m[1]).replace(/\\\//g, '/').replace(/\\u0026/g, '&'), base).href; } catch (e) {}
  }
  return '';
}
async function get(url, ua) {
  const trail = [];
  for (let hop = 0; hop < 7; hop++) {
    const u = new URL(url);
    if (u.protocol !== 'https:' || !OK(u.hostname)) throw new Error('host');
    const r = await fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(8000), headers: {
      'user-agent': ua, 'accept-language': 'ko-KR,ko;q=0.9', accept: 'text/html,application/xhtml+xml' } });
    trail.push(r.status + ' ' + u.hostname + u.pathname.slice(0, 40));
    const loc = r.headers.get('location');
    if (r.status >= 300 && r.status < 400 && loc) { url = new URL(loc, u).href; continue; }
    const html = (await r.text()).slice(0, 800000);
    const p = parse(html);
    if (p.title || p.image) return { status: r.status, html, url: u.href, trail, p };
    const nx = nextUrl(html, u);
    if (nx && nx !== u.href) { url = nx; continue; }
    return { status: r.status, html, url: u.href, trail, p };
  }
  throw new Error('redirects');
}
module.exports = async (req, res) => {
  res.setHeader('cache-control', 'no-store');
  const raw = String((req.query && req.query.url) || '').trim();
  const debug = !!(req.query && req.query.debug);
  try {
    new URL(raw);
    let r = await get(raw, UA.pc);
    for (const k of ['mo', 'fb', 'tw']) {
      if (r.p.title || r.p.image) break;
      try { const r2 = await get(raw, UA[k]); if (r2.p.title || r2.p.image) r = r2; else r.trail.push(k + ': ' + r2.trail.join(' > ') + ' len=' + r2.html.length); } catch (e) { r.trail.push(k + ': ' + e.message); }
    }
    const id = (r.url.match(/\/item\/(\d{6,})/) || [])[1];
    if (id && !r.p.image) {
      for (const [h, k] of [['ko.aliexpress.com', 'pc'], ['m.aliexpress.com', 'mo'], ['www.aliexpress.com', 'fb']]) {
        try { const r3 = await get('https://' + h + '/item/' + id + '.html', UA[k]); if (r3.p.title || r3.p.image) { r = r3; break; } r.trail.push(h + ': ' + r3.trail.join(' > ') + ' len=' + r3.html.length); } catch (e) { r.trail.push(h + ': ' + e.message); }
      }
    }
    const flags = {}; for (const k of ['og:image', 'alicdn', 'imagePathList', 'runParams', 'punish', 'captcha', 'x5sec', 'baxia', 'robot', 'ld+json']) flags[k] = r.html.includes(k);
    const dbg = debug ? { trail: r.trail, status: r.status, final: r.url.slice(0, 90), len: r.html.length, flags, head: r.html.replace(/\s+/g, ' ').slice(0, 300) } : undefined;
    if (!r.p.title && !r.p.image) return res.status(200).json({ ok: false, url: r.url, reason: r.status >= 400 ? '알리익스프레스가 자동 읽기를 막았어요.' : '이 링크에서 상품 정보를 찾지 못했어요.', dbg });
    res.status(200).json({ ok: true, url: r.url, ...r.p, dbg });
  } catch (e) {
    res.status(200).json({ ok: false, reason: e.message === 'host' ? '알리익스프레스 링크만 읽을 수 있어요.' : '링크를 읽지 못했어요.', err: debug ? String(e && (e.cause && e.cause.code || e.message)) + ' | url=' + raw.slice(0, 80) : undefined });
  }
};
module.exports.parse = parse;
module.exports.nextUrl = nextUrl;
