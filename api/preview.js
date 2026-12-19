// Vercel 서버 함수: 알리익스프레스 링크의 제목/이미지/가격을 읽어 옵니다.
const OK = h => /(^|\.)aliexpress\.(com|us)$/.test(h) || h === 'ali.ski';
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
function meta(html, key) {
  for (const re of [
    new RegExp('<meta[^>]+(?:property|name)=["\']' + key + '["\'][^>]*content=["\']([^"\']*)["\']', 'i'),
    new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']' + key + '["\']', 'i')])
    { const m = html.match(re); if (m) return decode(m[1]).trim(); }
  return '';
}
function parse(html) {
  let title = meta(html, 'og:title') || meta(html, 'twitter:title');
  if (!title) { const m = html.match(/<title[^>]*>([^<]*)<\/title>/i); if (m) title = decode(m[1]).trim(); }
  title = title.replace(/\s*[-|]\s*AliExpress.*$/i, '').trim();
  let image = meta(html, 'og:image') || meta(html, 'twitter:image');
  if (image.startsWith('//')) image = 'https:' + image;
  if (!/^https:\/\//.test(image)) image = '';
  let price = meta(html, 'product:price:amount');
  const cur = meta(html, 'product:price:currency');
  if (price) price = price + (cur ? ' ' + cur : '');
  return { title, image, price };
}
async function load(url) {
  for (let hop = 0; hop < 5; hop++) {
    const u = new URL(url);
    if (u.protocol !== 'https:' || !OK(u.hostname)) throw new Error('host');
    const r = await fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(8000), headers: {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
      'accept-language': 'ko-KR,ko;q=0.9', accept: 'text/html' } });
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { url = new URL(r.headers.get('location'), u).href; continue; }
    return { status: r.status, html: (await r.text()).slice(0, 600000), url: u.href };
  }
  throw new Error('redirects');
}
module.exports = async (req, res) => {
  res.setHeader('cache-control', 'no-store');
  const raw = String((req.query && req.query.url) || '').trim();
  try {
    new URL(raw);
    const { status, html, url } = await load(raw);
    const p = parse(html);
    if (!p.title && !p.image) return res.status(200).json({ ok: false, url, reason: status >= 400 ? '알리익스프레스가 자동 읽기를 막았어요.' : '이 링크에서 상품 정보를 찾지 못했어요.' });
    res.status(200).json({ ok: true, url, ...p });
  } catch (e) {
    res.status(200).json({ ok: false, reason: e.message === 'host' ? '알리익스프레스 링크만 읽을 수 있어요.' : '링크를 읽지 못했어요.' });
  }
};
module.exports.parse = parse;
