export async function onRequest(context) {
  const res = await context.next();
  const url = new URL(context.request.url);
  if (url.pathname !== '/' && url.pathname !== '/index.html') return res;
  const raw = (url.searchParams.get('to') || '').replace(/_/g, ' ').trim().slice(0, 80);
  if (!raw) return res;
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('text/html')) return res;
  const safe = raw.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const title = `Kính mời ${safe} · Đại Bảo ♡ Nguyễn Ngọc · 27.12.2026`;
  let html = await res.text();
  html = html
    .replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1Trân trọng kính mời ${safe} tới chung vui cùng Đại Bảo &amp; Nguyễn Ngọc · Chủ nhật 27.12.2026.$2`);
  return new Response(html, { status: res.status, headers: res.headers });
}
