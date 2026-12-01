/* Trang sơ đồ chi tiết mở riêng: đọc #flowData (sơ đồ, viết tay) + #docsData / #flowIndex (scripts/embed-docs.py sinh), vẽ bằng ve-so-do.js */
const SVGNS = 'http://www.w3.org/2000/svg';
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function sv(tag, attrs, text) { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
const readJson = id => { const x = document.getElementById(id); try { return x ? JSON.parse(x.textContent) : {}; } catch (e) { return {}; } };

(function () {
  const F = readJson('flowData'), DOCS = readJson('docsData'), INDEX = readJson('flowIndex'); // INDEX: mã sơ đồ → { folder, tab }
  const folder = F.folder || '';
  // Nằm trong popup của mindmap: ẩn dòng điều hướng + tiêu đề (popup đã có), bấm ô sang chủ thể khác thì báo mindmap mở popup đó
  const inFrame = window.parent !== window;
  if (inFrame) document.body.classList.add('in-frame');
  const up = '../'.repeat(folder.split('/').length + 1); // từ thư mục này về gốc repo
  const pageOf = (key, tab) => up + 'nghiep-vu/' + key + '/so-do-chi-tiet.html' + (tab ? '#' + encodeURIComponent(tab) : '');
  document.getElementById('sdTitle').textContent = 'Sơ đồ chi tiết · ' + F.title;
  document.getElementById('sdHome').href = up + 'mindmap-don-hang-v2.html';
  const svg = document.getElementById('fcmSvg');
  // Các tab: tab đầu là sơ đồ chính, sau đó là F.tabs
  const tabs = [{ ...F, tab: F.tab || F.title }, ...(F.tabs || [])];
  // Ô trỏ sang sơ đồ khác: cùng trang thì đổi tab, khác trang thì mở trang đó (đúng tab nếu có)
  const go = (g, tab) => {
    const t = INDEX[g]; if (!t) return;
    if (inFrame) { window.parent.postMessage({ type: 'so-do-go', id: g, tab: tab || undefined }, '*'); return; }
    const name = tab || t.tab;
    if (t.folder === folder) { const i = tabs.findIndex(x => x.tab === name || x.id === g); if (i >= 0) { pick(i); return; } }
    location.href = pageOf(t.folder, name);
  };
  const bar = document.getElementById('sdTabs');
  const pick = i => {
    [...bar.children].forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
    const t = tabs[i];
    document.getElementById('sdNote').textContent = t.note || '';
    setDesc(document.getElementById('sdDesc'), t.desc);
    drawFlowChart({ id: t.id, t: F.title }, t, svg, { canGo: g => !!INDEX[g], go });
    svg.setAttribute('aria-label', 'Sơ đồ chi tiết ' + F.title + (tabs.length > 1 ? ' · ' + t.tab : ''));
    if (tabs.length > 1) history.replaceState(null, '', '#' + encodeURIComponent(t.tab));
  };
  tabs.forEach((t, i) => { const b = el('button', 'btn', t.tab); b.type = 'button'; b.setAttribute('role', 'tab'); b.addEventListener('click', () => pick(i)); bar.append(b); });
  bar.hidden = tabs.length < 2;
  const want = decodeURIComponent(location.hash.slice(1));
  pick(Math.max(0, tabs.findIndex(t => t.tab === want)));
  // Tài liệu của thư mục (nội dung nút 📄 Tài liệu): quy trình nghiệp vụ + input/README.md
  const box = document.getElementById('sdDocs');
  const folders = new Set(Object.values(INDEX).map(x => x.folder));
  const link = href => { const k = docTargetFrom(folder, href); return folders.has(k) ? pageOf(k) : null; };
  [['quy-trinh-nghiep-vu.md', '📄 Quy trình nghiệp vụ', DOCS.flow], ['input/README.md', '📥 Tài liệu · Tool · Thao tác', DOCS.input]].forEach(([file, h, md]) => {
    if (!md) return;
    box.append(el('h2', null, h), el('p', 'doc-src', 'nghiep-vu/' + folder + '/' + file), mdRender(md, link));
  });
  box.hidden = !box.children.length;
})();
