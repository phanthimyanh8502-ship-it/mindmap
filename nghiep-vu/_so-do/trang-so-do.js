/* Trang sơ đồ chi tiết mở riêng: đọc #flowData (sơ đồ, viết tay) + #docsData / #flowIndex (scripts/embed-docs.py sinh), vẽ bằng ve-so-do.js */
const SVGNS = 'http://www.w3.org/2000/svg';
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function sv(tag, attrs, text) { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
const readJson = id => { const x = document.getElementById(id); try { return x ? JSON.parse(x.textContent) : {}; } catch (e) { return {}; } };

(function () {
  const F = readJson('flowData'), DOCS = readJson('docsData'), INDEX = readJson('flowIndex');
  const folder = F.folder || '';
  const up = '../'.repeat(folder.split('/').length + 1); // từ thư mục này về gốc repo
  const pageOf = key => up + 'nghiep-vu/' + key + '/so-do-chi-tiet.html';
  document.getElementById('sdTitle').textContent = 'Sơ đồ chi tiết · ' + F.title;
  document.getElementById('sdNote').textContent = F.note || '';
  document.getElementById('sdDesc').textContent = F.desc || '';
  document.getElementById('sdHome').href = up + 'mindmap-don-hang.html';
  const svg = document.getElementById('fcmSvg');
  // Ô trỏ sang chủ thể khác có sơ đồ chi tiết: bấm mở trang của chủ thể đó
  drawFlowChart({ id: F.id, t: F.title }, F, svg, { canGo: n => !!INDEX[n.go], go: id => { location.href = pageOf(INDEX[id]); } });
  // Tài liệu của thư mục (nội dung nút 📄 Tài liệu): quy trình nghiệp vụ + input/README.md
  const box = document.getElementById('sdDocs');
  const folders = new Set(Object.values(INDEX));
  const link = href => { const k = docTargetFrom(folder, href); return folders.has(k) ? pageOf(k) : null; };
  [['quy-trinh-nghiep-vu.md', '📄 Quy trình nghiệp vụ', DOCS.flow], ['input/README.md', '📥 Tài liệu · Tool · Thao tác', DOCS.input]].forEach(([file, h, md]) => {
    if (!md) return;
    box.append(el('h2', null, h), el('p', 'doc-src', 'nghiep-vu/' + folder + '/' + file), mdRender(md, link));
  });
  box.hidden = !box.children.length;
})();
