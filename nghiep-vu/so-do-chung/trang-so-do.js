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
  document.getElementById('sdTitle').textContent = F.title;
  document.getElementById('sdHome').href = up + 'mindmap-don-hang-lite.html';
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
  /* 2 chế độ xem của trang (cũng là của popup chủ thể trên mindmap): 📋 Tổng quan (tài liệu của thư mục) · 🔀 Workflow (sơ đồ + tab con).
     Địa chỉ sau #: trống / tong-quan / tai-lieu (tên cũ) ⇒ Tổng quan; workflow hoặc tên tab sơ đồ ⇒ Workflow */
  const VIEWS = [['tong-quan', '📋 Tổng quan'], ['workflow', '🔀 Workflow']];
  const viewBar = el('div', 'sd-view'); viewBar.setAttribute('role', 'tablist'); viewBar.setAttribute('aria-label', 'Chế độ xem');
  VIEWS.forEach(([k, label]) => {
    const b = el('button', null, label); b.type = 'button'; b.dataset.view = k; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => { history.replaceState(null, '', '#' + k); showView(); });
    viewBar.append(b);
  });
  bar.before(viewBar);
  // Popup kênh trên mindmap tự có tab Tổng quan: trang chỉ hiện Workflow (?…&only=flow)
  const onlyFlow = new URLSearchParams(location.search).get('only') === 'flow';
  if (onlyFlow) viewBar.hidden = true;
  // Mindmap lite chỉ hiện Tổng quan (QC 10/12/2026): ?…&only=ov ẩn thanh tab, luôn ở tab 📋 Tổng quan
  const onlyOv = new URLSearchParams(location.search).get('only') === 'ov';
  if (onlyOv) viewBar.hidden = true;
  // Tab sơ đồ chính: Tổng quan / Mục đích đã ở chế độ Tổng quan nên Workflow chỉ giữ phần còn lại (Luồng chính, lưu ý)
  const flowDesc = (t, i) => i ? t.desc : String(t.desc || '').split('\n').filter(l => !/^(Tổng quan|Mục đích|Dự án|Owner):/.test(l)).join('\n');
  const pick = i => {
    [...bar.children].forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
    const t = tabs[i];
    setDesc(document.getElementById('sdDesc'), flowDesc(t, i));
    drawFlowChart({ id: t.id, t: F.title }, t, svg, { canGo: g => !!INDEX[g], go });
    svg.setAttribute('aria-label', 'Sơ đồ chi tiết ' + F.title + (tabs.length > 1 ? ' · ' + t.tab : ''));
    const h = '#' + (tabs.length > 1 ? encodeURIComponent(t.tab) : 'workflow');
    if (location.hash !== h) history.replaceState(null, '', h);
  };
  tabs.forEach((t, i) => { const b = el('button', 'btn', t.tab); b.type = 'button'; b.setAttribute('role', 'tab'); b.addEventListener('click', () => pick(i)); bar.append(b); });
  bar.hidden = tabs.length < 2;
  const showView = () => {
    const want = decodeURIComponent(location.hash.slice(1)), docsOnly = onlyOv || (!onlyFlow && (!want || want === 'tong-quan' || want === 'tai-lieu'));
    document.body.classList.toggle('docs-only', docsOnly);
    [...viewBar.children].forEach(b => b.setAttribute('aria-selected', String((b.dataset.view === 'tong-quan') === docsOnly)));
    if (docsOnly) { docsView(); return; }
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

  /* Chế độ Tổng quan: thẻ Giới thiệu (Tổng quan, Mục đích của sơ đồ chính) + Tool · Thao tác · Tài liệu nhận được (lấy từ input/README.md) + Nguồn.
     Rule, luồng, các case chi tiết nằm ở chế độ Workflow (sơ đồ) nên không lặp lại ở đây. */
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
      // Mindmap lite (?only=ov, QC 10/12/2026): bỏ ghi chú nguồn / ngày như "(QC cung cấp 26/11/2026)", "(04/11/2026)", "QC xác nhận 19/11/2026"
      if (onlyOv) {
        const D = '\\d{1,2}\\/\\d{1,2}(?:\\/\\d{4})?';
        l = l.replace(new RegExp('\\s*\\((?:[^()]*?\\b(?:QC|BA|nguồn|Nguồn|theo|chốt|xác nhận|cung cấp)\\b[^()]*?)?' + D + '(?:\\s*(?:,|và|·)\\s*' + D + ')*[^()]*\\)', 'g'), '');
        l = l.replace(new RegExp('[,;]?\\s*\\bQC (?:cung cấp|xác nhận)\\s+' + D + '(?:\\s*(?:,|và)\\s*' + D + ')*', 'g'), '');
      }
      l = l.replace(/\(\s*\)/g, '').replace(/\s+([,.;:)])/g, '$1').replace(/\(\s+/g, '(').replace(/ {2,}/g, ' ').replace(/[,;]\s*$/, '');
      l = l.replace(/^(\s*(?:[-*]|\d+\.)\s+)([a-zà-ỹđ])/, (m, a, b) => a + b.toUpperCase());   // viết hoa đầu mục sau khi bỏ nhãn
      return l;
    }).join('\n');
  }
  // Hệ thống cần host: nhận theo tên tool hoặc đoạn menu đầu (vd "Inside – Tiền đặt cọc", "Fox ERP › Service Request")
  const HOST_SYS = [{ name: 'Inside', re: /\bInside\b/, url: 'http://inside.fpt.net/default.asp' }, { name: 'Fox ERP', re: /\bFox ERP\b/, url: 'https://fox-erp-stag.fpt.net/' }];
  // Thẻ Tool: tool Inside / Fox ERP chỉ mô tả menu; link + nhãn Cần host chỉ ở Link thao tác của Giới thiệu (QC 10/12/2026)
  const sysOf = (name, first) => HOST_SYS.find(x => x.re.test(name + ' ' + (first || '')));
  const plainSys = md => md.split('\n').map(l => { const m = /^\s*[-*]\s+\*\*(.+?)\*\*\s*(?:—\s*([^—]*))?/.exec(l); return m && sysOf(m[1], m[2]) ? l.replace(/\s*(?:—\s*)?(?:STG:\s*)?<?https?:\/\/[^\s)>]+>?\.?/g, '').replace(/\s*—\s*\*\*Cần host\*\*\.?/gi, '').replace(/\s+—\s*$/, '') : l; }).join('\n');
  let docsBuilt = false;
  function docsView() {
    if (docsBuilt) return; docsBuilt = true;
    const inp = stripCodes(DOCS.input || ''), md = (box, txt) => box.append(mdRender(txt.replace(/^### /gm, '#### '), docLinkIn(folder + '/input')));
    const wrap = el('section', 'doc-md doc-sum sd-sum');
    wrap.append(el('p', 'doc-src', 'nghiep-vu/' + folder + '/'));
    const card = (icon, title, sub, cls) => { const c = el('section', 'doc-card' + (cls ? ' ' + cls : '')); c.append(el('h3', null, icon + ' ' + title)); if (sub) c.append(el('p', 'doc-sub', sub)); wrap.append(c); return c; };
    // Giới thiệu: dòng Tổng quan / Mục đích / Dự án / Owner trong mô tả sơ đồ chính (Dự án, Owner chỉ có khi tài liệu gốc / QC cung cấp)
    const intro = String(F.desc || '').split('\n').filter(l => /^(Tổng quan|Mục đích|Dự án|Owner):/.test(l)).join('\n');
    // Link thao tác: tool ở "### Tool thao tác, cập nhật" (không có thì "### Tool test nhanh") của input/README.md — tên tool · đường dẫn menu (›) · link STG
    const toolSub = name => { const m = new RegExp('^###\\s+' + name + '[^\\n]*\\n([\\s\\S]*?)(?=^###?\\s|(?![\\s\\S]))', 'mi').exec(docSection(inp, 'Tool')); return m ? m[1] : ''; };
    const opName = toolSub('Tool thao tác') ? 'Tool thao tác' : 'Tool test nhanh';
    const opLinks = toolSub(opName).split('\n').map(l => {
      const m = /^\s*[-*]\s+\*\*(.+?)\*\*(.*)$/.exec(l); if (!m) return null;
      const url = (/https?:\/\/[^\s)]+/.exec(m[2]) || [''])[0].replace(/[.,;]+$/, '');
      const seg = m[2].split(/\s+—\s+/).map(x => x.trim()).filter(x => x && !/https?:/.test(x));
      // Menu: đoạn có "›", hoặc đoạn đầu ngắn viết hoa (vd "Service Request"); bỏ đoạn mô tả
      const menu = seg.find(x => x.includes('›')) || (seg[0] && seg[0].length <= 40 && /^[A-ZÀ-ỸĐ]/.test(seg[0]) ? seg[0] : '');
      // Inside, Fox ERP đều cần host (QC 10/12/2026); tool Inside chưa ghi link thì dùng link Inside chung
      const sys = sysOf(m[1], seg[0]);
      if (sys) return { name: sys.name, menu: menu.replace(new RegExp('^' + sys.name + '\\s*›\\s*'), ''), url: sys.url, host: true, sys: 1 };
      return url ? { name: m[1], menu, url, host: /cần host/i.test(m[2]) } : null;
    }).filter(Boolean).reduce((acc, x) => {   // Inside / Fox ERP: gộp thành 1 dòng, các menu nối bằng ·
      const o = x.sys && acc.find(y => y.sys && y.name === x.name);
      if (o) { if (x.menu && !o.menu.split(' · ').includes(x.menu)) o.menu = [o.menu, x.menu].filter(Boolean).join(' · '); } else acc.push(x);
      return acc;
    }, []);
    if (intro || opLinks.length) {
      const c0 = card('🧭', 'Giới thiệu', '', 'doc-intro'), d = el('div', 'sd-intro'); setDesc(d, intro); c0.append(d);
      if (opLinks.length) {
        const row = el('div', 'desc-row sd-oplinks'); row.append(el('b', null, 'Link thao tác:'));
        const ul = el('ul');
        opLinks.forEach(x => {
          const li = el('li'); li.append(el('span', 'op-name', x.name));
          // Link thao tác chỉ hiện tên tool + link (QC 10/12/2026): menu đã có ở thẻ Tool, Thao tác
          if (x.url) { const a = el('a', 'op-url', '↗ ' + x.url.replace(/^https?:\/\//, '').replace(/\/$/, '')); a.href = x.url; a.target = '_blank'; a.rel = 'noopener'; li.append(a); }
          if (x.host) li.append(el('span', 'tag', 'Cần host'));
          ul.append(li);
        });
        row.append(ul); c0.append(row);
      }
    }
    const sTool = docSection(inp, 'Tool'), sOps = docSection(inp, 'Thao tác'), sMain = docSection(inp, 'Ý chính tài liệu'), sSrc = docSection(inp, 'Nguồn'), sBiz = docSection(inp, 'Nghiệp vụ chính');
    // Link STG chỉ hiện 1 nơi (QC 10/12/2026): nhóm tool đã lên "Link thao tác" ở Giới thiệu thì thẻ Tool bỏ đường link, giữ tên tool + menu + mô tả
    const noUrl = txt => txt.replace(new RegExp('(^###\\s+' + opName + '[^\\n]*\\n)([\\s\\S]*?)(?=^###?\\s|(?![\\s\\S]))', 'mi'),
      (m, h, body) => h + body.replace(/\s*(?:—\s*)?(?:STG:\s*)?<?https?:\/\/[^\s)>]+>?\.?/g, '').replace(/\s+—\s*$/gm, '').replace(/\.\s+—\s+\*\*/g, ' — **'));
    if (sTool) md(card('🛠', 'Tool'), plainSys(opLinks.some(x => x.url) ? noUrl(sTool) : sTool));
    if (sOps) md(card('▶', 'Thao tác'), sOps);
    if (!sTool && !sMain && !sBiz && !inp) {
      wrap.append(el('p', 'doc-none doc-empty', 'Chưa có tài liệu cho mục này. Xem luồng ở tab 🔀 Workflow.'));
      document.querySelector('main.page').append(wrap);
      return;
    }
    // Nghiệp vụ chính (QC 10/12/2026: bỏ thẻ Tài liệu nhận được): gộp ý nghiệp vụ của các tài liệu thành 1 danh sách, bỏ tiêu đề theo tài liệu và tên nguồn
    const c3 = card('📋', 'Nghiệp vụ chính', '', 'doc-wide');
    if (sMain || sBiz) {
      const META = /^\s*[-*]\s+(Đây là yêu cầu bổ sung|File không có nội dung|Luồng chỉ có trong hình|Ý chính của từng URD)/;   // câu nói về tài liệu, không phải nghiệp vụ
      const flat = (sBiz || sMain).split('\n').filter(l => !/^#{3,}\s/.test(l) && !META.test(l)).join('\n').replace(/\n{3,}/g, '\n\n');
      md(c3, flat);
    } else if (inp) {
      c3.append(mdRender(inp.split('\n').filter(l => !/^#\s/.test(l) && !/^Tài liệu đầu vào/.test(l)).join('\n').replace(/^## /gm, '#### '), docLinkIn(folder + '/input')));
    } else c3.append(el('p', 'doc-none', 'Chưa có input/README.md — nguồn ghi ngay trong tài liệu quy trình.'));
    document.querySelector('main.page').append(wrap);
  }
  showView();
})();
