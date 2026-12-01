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
    setDesc(document.getElementById('sdDesc'), t.desc);
    drawFlowChart({ id: t.id, t: F.title }, t, svg, { canGo: g => !!INDEX[g], go });
    svg.setAttribute('aria-label', 'Sơ đồ chi tiết ' + F.title + (tabs.length > 1 ? ' · ' + t.tab : ''));
    if (tabs.length > 1 && location.hash !== '#' + encodeURIComponent(t.tab)) history.replaceState(null, '', '#' + encodeURIComponent(t.tab));
  };
  tabs.forEach((t, i) => { const b = el('button', 'btn', t.tab); b.type = 'button'; b.setAttribute('role', 'tab'); b.addEventListener('click', () => pick(i)); bar.append(b); });
  bar.hidden = tabs.length < 2;
  const showView = () => {
    const want = decodeURIComponent(location.hash.slice(1)), docsOnly = want === 'tai-lieu';
    document.body.classList.toggle('docs-only', docsOnly);
    if (docsOnly) { docsView(); return; }
    document.getElementById('sdTitle').textContent = 'Sơ đồ chi tiết · ' + F.title;
    pick(Math.max(0, tabs.findIndex(t => t.tab === want)));
  };
  // Popup của mindmap đổi tab / đổi sang tài liệu chỉ bằng phần sau dấu #: không tải lại trang
  window.addEventListener('hashchange', showView);
  // Tài liệu của thư mục (nội dung nút 📄 Tài liệu): quy trình nghiệp vụ + input/README.md
  const box = document.getElementById('sdDocs');
  const folders = new Set(Object.values(INDEX).map(x => x.folder));
  const link = href => { const k = docTargetFrom(folder, href); return folders.has(k) ? pageOf(k) : null; };
  [['quy-trinh-nghiep-vu.md', '📄 Quy trình nghiệp vụ', DOCS.flow], ['input/README.md', '📥 Tài liệu · Tool · Thao tác', DOCS.input]].forEach(([file, h, md]) => {
    if (!md) return;
    box.append(el('h2', null, h), el('p', 'doc-src', 'nghiep-vu/' + folder + '/' + file), mdRender(md, link));
  });
  box.hidden = !box.children.length;

  /* Chế độ #tai-lieu — giống nút 📄 Tài liệu: 3 thẻ Tool · Thao tác · Tài liệu nhận được (lấy từ input/README.md) + Nguồn.
     Rule, luồng, các case chi tiết đã có ở sơ đồ và quy-trinh-nghiep-vu.md nên không lặp lại ở đây. */
  const DOC_GH = 'https://github.com/phanthimyanh8502-ship-it/mindmap/blob/main/nghiep-vu/';
  const docSection = (txt, name) => {
    if (!txt) return '';
    const m = new RegExp('^##\\s+' + name + '\\b[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|(?![\\s\\S]))', 'mi').exec(txt);
    return m ? m[1].trim() : '';
  };
  const docLinkIn = base => href => { const k = docTargetFrom(base, href); return folders.has(k) ? pageOf(k, 'tai-lieu') : null; };
  // Popup Tài liệu: bỏ mã BR / REQ / CL khi hiển thị (file .md gốc giữ nguyên mã)
  function stripCodes(md) {
    const C = '(?:BR|REQ|CL)-[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*';
    const LIST = C + '(?:\\s*(?:,|→|–|và)\\s*' + C + ')*';
    return md.split('\n').map(line => {
      let l = line;
      l = l.replace(new RegExp('\\s*\\(\\s*' + LIST + '\\s*\\)', 'g'), '');                 // (BR-XHD-03) · (BR-13 → BR-17)
      l = l.replace(new RegExp('\\(\\s*' + LIST + '\\s*:\\s*', 'g'), '(');                  // (BR-GH-11: … ) → ( … )
      l = l.replace(new RegExp('([,;]\\s*)' + LIST + '(?=\\s*[),;.]|$)', 'g'), '');         // …, BR-03)
      l = l.replace(new RegExp('^(\\s*(?:[-*]|\\d+\\.)\\s+)' + LIST + '\\s*:\\s*'), '$1');  // - BR-GH-01: …
      l = l.replace(new RegExp('(^|[.;]\\s+)' + LIST + '\\s*:\\s*([a-zà-ỹđ]?)', 'g'), (m, a, c) => a + (/\./.test(a) ? c.toUpperCase() : c));  // . BR-GH-02: … (viết hoa sau dấu chấm)
      l = l.replace(new RegExp('\\s*' + LIST, 'g'), '');                                   // còn sót: tiêu đề, giữa câu
      l = l.replace(/\(\s*\)/g, '').replace(/\s+([,.;:)])/g, '$1').replace(/\(\s+/g, '(').replace(/ {2,}/g, ' ').replace(/[,;]\s*$/, '');
      l = l.replace(/^(\s*(?:[-*]|\d+\.)\s+)([a-zà-ỹđ])/, (m, a, b) => a + b.toUpperCase());   // viết hoa đầu mục sau khi bỏ nhãn
      return l;
    }).join('\n');
  }
  let docsBuilt = false;
  function docsView() {
    document.getElementById('sdTitle').textContent = 'Tài liệu · ' + (((/^#\s+(?:RULE (?:CHỦ THỂ )?— )?(.*)/m.exec(DOCS.flow || '') || [])[1]) || F.title);
    if (docsBuilt) return; docsBuilt = true;
    const inp = stripCodes(DOCS.input || ''), md = (box, txt) => box.append(mdRender(txt.replace(/^### /gm, '#### '), docLinkIn(folder + '/input')));
    const wrap = el('section', 'doc-md doc-sum sd-sum');
    wrap.append(el('p', 'doc-src', 'nghiep-vu/' + folder + '/'));
    const card = (icon, title, sub) => { const c = el('section', 'doc-card'); c.append(el('h3', null, icon + ' ' + title)); if (sub) c.append(el('p', 'doc-sub', sub)); wrap.append(c); return c; };
    const sTool = docSection(inp, 'Tool'), sOps = docSection(inp, 'Thao tác'), sMain = docSection(inp, 'Ý chính tài liệu'), sSrc = docSection(inp, 'Nguồn'), sBiz = docSection(inp, 'Nghiệp vụ chính');
    const c1 = card('🛠', 'Tool'); if (sTool) md(c1, sTool); else c1.append(el('p', 'doc-none', 'Chưa ghi menu / link tool cho chủ thể này.'));
    const c2 = card('▶', 'Thao tác'); if (sOps) md(c2, sOps); else c2.append(el('p', 'doc-none', 'Chưa có các bước thao tác.'));
    const c3 = sMain || !sBiz ? card('📥', 'Tài liệu nhận được', sMain ? 'Ý chính của từng tài liệu (không mô tả giao diện, trường)' : '') : card('📋', 'Nghiệp vụ chính', 'Theo thông tin QC cung cấp');
    if (sMain || sBiz) {
      md(c3, sMain || sBiz);
      // Nguồn: chỉ tên tài liệu (file gốc trong `…`; dòng không có file thì lấy phần tên trước ":" hoặc "(")
      const names = [];
      (sSrc + '\n' + docSection(inp, 'File')).split('\n').forEach(l => {
        const files = [...l.matchAll(/`([^`]+\.(?:docx|xlsx|pdf))`/gi)].map(x => x[1]);
        if (files.length) files.forEach(f => names.push(f));
        else if (/^\s*[-*]\s+/.test(l)) { const t = l.replace(/^\s*[-*]\s+/, '').split(/[:(]/)[0].replace(/[*`\[\]]/g, '').replace(/\s*\d{1,2}\/\d{1,2}\/\d{4}.*$/, '').trim(); if (t) names.push(t); }
      });
      const uniq = [...new Set(names)];
      if (uniq.length) { c3.append(el('h4', null, 'Nguồn')); const ul = el('ul'); uniq.forEach(n => ul.append(el('li', null, n))); c3.append(ul); }
    } else if (inp) {
      c3.append(mdRender(inp.split('\n').filter(l => !/^#\s/.test(l) && !/^Tài liệu đầu vào/.test(l)).join('\n').replace(/^## /gm, '#### '), docLinkIn(folder + '/input')));
    } else c3.append(el('p', 'doc-none', 'Chưa có input/README.md — nguồn ghi ngay trong tài liệu quy trình.'));
    const foot = el('p', 'doc-foot'); foot.append('Rule, luồng và các case: xem sơ đồ chi tiết. Bản đầy đủ: ');
    const a = el('a', null, 'quy-trinh-nghiep-vu.md trên GitHub'); a.href = DOC_GH + folder + '/quy-trinh-nghiep-vu.md'; a.target = '_blank'; a.rel = 'noopener'; foot.append(a);
    wrap.append(foot);
    document.querySelector('main.page').append(wrap);
  }
  showView();
})();
