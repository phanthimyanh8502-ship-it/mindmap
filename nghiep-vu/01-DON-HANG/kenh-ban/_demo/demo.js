/* Chế độ demo lên đơn – giao diện + logic dùng chung mọi kênh.
   Không phụ thuộc trang cụ thể: gắn được vào mindmap lite (đang demo) và sau này mindmap v2. Cách gắn + thêm kênh: CLAUDE.md §6.
   Trang chủ cần: 1 <svg> sơ đồ có ô là <g data-id="..."> chứa <rect> (đường nối <g data-a data-b> nếu muốn sáng đường), 1 khung bọc svg.
   Nạp file này SAU khi sơ đồ đã vẽ và SAU các file <KÊNH>/huong-dan-demo/huong-dan.js; có thể khai báo window.GD_DEMO_CONFIG trước để đổi bộ chọn.
   Demo mở bằng nút ▶ Demo trong ô kênh; bấm ô trên sơ đồ luôn mở chi tiết (gdDemo.owns(id) luôn false, giữ để trang cũ chạy được). */
(function () {
const C = Object.assign({
  svg: '#flow',                                  // sơ đồ
  panel: '.panel.flow',                          // khung bọc sơ đồ (nút demo chèn phía trên, khung hướng dẫn chèn bên phải)
  node: 'g[data-id]',                            // ô
  edge: 'g[data-a]',                             // đường nối (data-a, data-b = mã 2 ô)
  isChannel: id => /^(ch|grp)-/.test(id),        // ô kênh: bấm khi bật demo sẽ mở hướng dẫn
  toast: msg => (window.toast ? window.toast(msg) : gdToast(msg)),
  intro: '',                                     // phần giới thiệu ẩn khi bật demo; để trống = mọi khối đứng trước thanh demo
  alias: {},                                     // mã ô trong hướng dẫn → mã ô trên trang này (vd v2: { 'ch-dkol': 'ch-fptvn' })
  closeCard: () => { if (window.hideCard) window.hideCard(); }
}, window.GD_DEMO_CONFIG || {});
const SVG = document.querySelector(C.svg);
const A = id => C.alias[id] || id;               // đổi mã ô theo trang
function gdToast(msg) {                          // trang không có toast riêng: hiện thông báo nhỏ 2,5 giây
  let t = document.getElementById('gdToast');
  if (!t) { t = document.createElement('div'); t.id = 'gdToast'; t.className = 'gd-toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2500);
}
const NS = 'http://www.w3.org/2000/svg';
function sv(tag, attrs, text) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
const nodeEl = id => SVG.querySelector('[data-id="' + id + '"]');
function box(id) { const g = nodeEl(id); if (!g) return null; const b = g.querySelector('rect').getBBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }
SVG.classList.add('gd-svg');
/* ---------- Dựng giao diện ---------- */
const panel = document.querySelector(C.panel);
// Nút ▶ Demo nằm ngay trong ô kênh trên sơ đồ (QC yêu cầu 10/12/2026, bỏ nút "Chế độ demo"): bấm nút mở demo, bấm phần còn lại của ô mở chi tiết
panel.insertAdjacentHTML('beforebegin', '  <p class="hint gd-hint" id="gdDemoHint">Ô kênh có nút <b>▶ Demo</b>: bấm nút để xem lên đơn từ đâu, qua màn hình nào, thao tác gì. Bấm phần còn lại của ô để xem chi tiết.</p>\n');
const layout = document.createElement('div'); layout.className = 'gd-layout'; layout.id = 'gdLayout';
panel.before(layout); layout.append(panel);
layout.insertAdjacentHTML('beforeend', '  <aside class="gd-side" id="gdSide" hidden aria-labelledby="gdTitle">\n    <div class="gd-head">\n      <h3><span id="gdTitle"></span><button type="button" id="gdGopy" class="gd-gopy" hidden title="Góp ý cho bước đang xem">💬 Góp ý</button><button type="button" class="gd-x" id="gdClose" aria-label="Tắt hướng dẫn">✕</button></h3>\n      <div class="gd-tabs" id="gdTabs" role="tablist" aria-label="Loại đơn" hidden></div>\n      <ol class="gd-steps" id="gdSteps" aria-label="Các bước"></ol>\n      <div class="gd-legend"><span class="gd-src real">Đã chạy thật</span><span class="gd-src doc">Theo tài liệu</span><span class="gd-src guess">Phỏng đoán</span></div>\n    </div>\n    <div class="gd-body" id="gdBody" aria-live="polite"></div>\n    <div class="gd-nav">\n      <button type="button" id="gdPrev">← Bước trước</button>\n      <button type="button" id="gdNext" class="pri">Bước tiếp →</button>\n    </div>\n  </aside>\n');
document.body.insertAdjacentHTML('beforeend', '<div class="gd-lb" id="gdLb" hidden role="dialog" aria-label="Ảnh màn hình phóng to"></div>');

/* ---------- Chế độ hướng dẫn lên đơn ----------
   GUIDES[kênh] = { title, modes?: [{ id, t, desc }], steps[] }. Mỗi bước:
     only: chỉ hiện ở phương án này · by: { phương án: { trường ghi đè } } · pick: true = bước có nút chọn phương án
     phase · t (tên bước) · src: real (đã chạy thật bằng tool data_tool/Tao_DH) | doc (theo tài liệu nghiep-vu/) | guess (phỏng đoán)
     hit: ô sáng chính · rel: ô liên quan (viền đứt) · screen: [{ n: tên màn, url, link: 1 = mở được }]
     note: khung nổi bật trên ảnh · act: thao tác · out: hệ thống trả ra · data: [[trường, giá trị mẫu]] · warn: lưu ý · guess: chỗ còn đoán
     badge: { mã ô: [chữ, 'guess' | 'temp' (chưa dùng được, viền đứt)?] } = dữ liệu mẫu hiện dưới ô trên sơ đồ (giữ lại ở các bước sau)
     Cho người mới (không bắt buộc): goal = 1 câu "bước này để làm gì" · who: tool (tool chạy hộ được) | qc (QC tự thao tác)
     qc: [điểm QC cần kiểm tra, luôn hiện] · qcTitle (tên mục qc, mặc định "QC cần kiểm tra") · terms: [[thuật ngữ, giải thích]]
     group: tên nhóm (vd 'Desktop' / 'Mobile'): các hướng dẫn cùng ô có group thì khung hiện 2 hàng tab, hàng 1 = nhóm, hàng 2 = tab trong nhóm
     tabs: [{ tab: tên tab, ...trường ghi đè (shots, act, out, data, warn, qc, hit, rel…) }] = chia 1 bước thành nhiều tab (vd Hậu kỳ: Đơn hàng / Hợp đồng / Khoản thu…); tab có by[phương án] ghi đè tiếp theo phương án đang chọn
   Guide: { node, title, tab?: tên tab khi 1 ô có nhiều hướng dẫn (vd Bán mới / Bán thêm), tool?: tên tool hiện ở nhãn who }
   Nguồn: data_tool/Tao_DH (README, CLAUDE.md, khao-sat/) · nghiep-vu/01-DON-HANG/kenh-ban/DKOL/DKOL.md · 00-CHUNG.md */
/* Dữ liệu hướng dẫn nằm ở file riêng của từng kênh (nghiep-vu/.../<KÊNH>/huong-dan-demo/huong-dan.js), nạp bằng <script src> phía trên */
const GUIDES = window.GD_GUIDES || {};

const gd = { key: null, i: 0, sub: 0, mode: null, badges: null, cur: null };
// Kênh có nhiều phương án (modes): bước có only chỉ hiện ở phương án đó, by[phương án] ghi đè nội dung bước
const gdSteps = () => GUIDES[gd.key].steps.filter(s => !s.only || s.only === gd.mode).map(s => Object.assign({}, s, s.by && s.by[gd.mode]));
const gdEsc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GD_WHO = { tool: ['tool', t => 'Tool ' + t + ' chạy hộ được'], qc: ['qc', () => 'QC tự thao tác'] };
const GD_SRC = { real: ['real', 'Đã chạy thật'], doc: ['doc', 'Theo tài liệu'], guess: ['guess', 'Phỏng đoán'] };
function gdOpen(key) {
  gd.key = key; gdMarkBtns(); gd.i = 0; gd.mode = GUIDES[key].modes ? GUIDES[key].modes[0].id : null;   // phương án đầu là mặc định
  document.getElementById('gdLayout').classList.add('on');
  document.getElementById('gdSide').hidden = false;
  document.getElementById('gdTitle').textContent = GUIDES[key].title;
  const sib = GD_CH[A(GUIDES[key].node)] || [key], tabs = document.getElementById('gdTabs');
  tabs.hidden = sib.length < 2; tabs.replaceChildren();
  const tabBtn = (txt, on, go) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab');
    b.textContent = txt; b.setAttribute('aria-selected', String(on)); b.addEventListener('click', go); return b; };
  // Hướng dẫn có group (vd Desktop / Mobile): hàng 1 = nhóm, hàng 2 = các hướng dẫn trong nhóm đang chọn
  const grp = GUIDES[key].group, groups = [...new Set(sib.map(k => GUIDES[k].group).filter(Boolean))];
  tabs.classList.toggle('grouped', !!grp && groups.length > 0);
  if (sib.length > 1 && grp) {
    const r1 = document.createElement('div'), r2 = document.createElement('div');
    r1.className = 'gd-trow'; r2.className = 'gd-trow sub';
    groups.forEach(g => r1.append(tabBtn(g, g === grp, () => g !== grp && gdOpen((gd.lastIn && gd.lastIn[g]) || sib.find(k => GUIDES[k].group === g)))));
    sib.filter(k => GUIDES[k].group === grp).forEach(k => r2.append(tabBtn(GUIDES[k].tab || GUIDES[k].title, k === key, () => k !== gd.key && gdOpen(k))));
    (gd.lastIn = gd.lastIn || {})[grp] = key;
    tabs.append(r1, r2);
  } else if (sib.length > 1) sib.forEach(k => tabs.append(tabBtn(GUIDES[k].tab || GUIDES[k].title, k === key, () => k !== gd.key && gdOpen(k))));
  C.closeCard();
  gdShow(0);
}
function gdCloseAll() {
  gd.key = null; gdMarkBtns();
  document.getElementById('gdLayout').classList.remove('on');
  document.getElementById('gdSide').hidden = true;
  SVG.querySelectorAll('.gd-node').forEach(g => g.classList.remove('dim', 'hit', 'rel'));
  SVG.querySelectorAll('.gd-on').forEach(g => g.classList.remove('gd-on'));
  SVG.querySelectorAll('.fend').forEach(g => g.classList.remove('dim'));
  if (gd.badges) gd.badges.replaceChildren();
}
function gdShow(i, sub = 0) {
  const G = GUIDES[gd.key], S = gdSteps(), b = S[i]; gd.i = i;
  // Bước chia tab: nội dung tab đang chọn ghi đè lên bước
  gd.sub = b.tabs ? Math.min(sub, b.tabs.length - 1) : 0;
  const tb = b.tabs && b.tabs[gd.sub];   // tab cũng có thể có by[phương án]
  const s = tb ? Object.assign({}, b, tb, tb.by && tb.by[gd.mode]) : b; gd.cur = s;
  const mode = (G.modes || []).find(m => m.id === gd.mode), picked = S.findIndex(x => x.pick);
  // Danh sách bước (vạch ngăn giữa 2 giai đoạn)
  const ol = document.getElementById('gdSteps'); ol.replaceChildren();
  S.forEach((x, k) => {
    if (k && x.phase !== S[k - 1].phase) { const sep = document.createElement('li'); sep.className = 'gd-sep'; sep.setAttribute('aria-hidden', 'true'); ol.append(sep); }
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.textContent = k + 1; b.title = x.t;
    b.className = k === i ? 'cur' : k < i ? 'done' : '';
    if (k === i) b.setAttribute('aria-current', 'step');
    b.setAttribute('aria-label', 'Bước ' + (k + 1) + ': ' + x.t);
    b.addEventListener('click', () => gdShow(k));
    li.append(b); ol.append(li);
  });
  // Nội dung bước
  const sec = (k, html) => html ? '<div><div class="gd-k">' + k + '</div>' + html + '</div>' : '';
  const list = (a, tag) => a && a.length ? '<' + tag + '>' + a.map(x => '<li>' + x + '</li>').join('') + '</' + tag + '>' : '';
  const [cls, lbl] = GD_SRC[s.src];
  let h = '<div class="gd-phase">Bước ' + (i + 1) + '/' + S.length + ' · ' + gdEsc(s.phase) + (mode && picked >= 0 && i > picked ? ' · ' + gdEsc(mode.t) : '') + '</div>';
  // Nhãn ai thao tác (tool chạy hộ / QC tự làm) không hiện nữa: bỏ thông tin tool QC tự phát triển (QC yêu cầu 10/12/2026)
  const who = false && s.who && GD_WHO[s.who] ? ' <span class="gd-who ' + GD_WHO[s.who][0] + '">' + GD_WHO[s.who][1](G.tool || '') + '</span>' : '';
  h += '<h4>' + gdEsc(s.t) + ' <span class="gd-src ' + cls + '">' + lbl + '</span>' + who + '</h4>';
  if (b.tabs) h += '<div class="gd-tabs gd-subtabs" role="tablist" aria-label="Chọn mục">' + b.tabs.map((x, k) => '<button type="button" role="tab" data-sub="' + k + '" aria-selected="' + (k === gd.sub) + '">' + gdEsc(x.tab) + '</button>').join('') + '</div>';
  if (s.pick && mode) h += '<div class="gd-modes" role="group" aria-label="Chọn phương án">' + G.modes.map(m => '<button type="button" class="gd-ch" data-mode="' + gdEsc(m.id) + '" aria-pressed="' + (m.id === gd.mode) + '">' + gdEsc(m.t) + '</button>').join('') + '</div><div class="gd-cap">' + gdEsc(mode.desc) + '</div>';
  if (s.goal) h += '<p class="gd-goal"><b>Bước này để làm gì?</b> ' + s.goal + '</p>';
  const qcBox = s.qc && s.qc.length ? '<div class="gd-qc"><b>' + (s.qcTitle || 'QC cần kiểm tra') + '</b>' + list(s.qc, 'ul') + '</div>' : '';
  const terms = s.terms ? sec('Thuật ngữ', '<table class="gd-data gd-terms">' + s.terms.map(([k, v]) => '<tr><td><b>' + gdEsc(k) + '</b></td><td>' + v + '</td></tr>').join('') + '</table>') : '';
  const screens = sec('Màn hình / nơi thao tác', (s.screen || []).map(p => '<div class="gd-screen"><b>' + gdEsc(p.n) + '</b>' +
    (p.url ? (p.link ? '<a class="gd-url" href="' + gdEsc(p.url) + '" target="_blank" rel="noopener">' + gdEsc(p.url) + '</a>' : '<span class="gd-url">' + gdEsc(p.url) + '</span>') : '<span class="gd-url">Chưa có link</span>') + '</div>').join(''));
  const more = sec('Hệ thống trả ra', list(s.out, 'ul')) +
    (s.data ? sec('Dữ liệu mẫu', '<table class="gd-data">' + s.data.map(([k, v]) => '<tr><td>' + gdEsc(k) + '</td><td><code>' + gdEsc(v) + '</code></td></tr>').join('') + '</table>') : '');
  const notes = (s.warn || []).map(w => '<div class="gd-warn"><b>Lưu ý</b>' + w + '</div>').join('') +
    (s.guess || []).map(w => '<div class="gd-guess"><b>Phỏng đoán, cần xác nhận</b>' + w + '</div>').join('');
  if (s.note) h += '<div class="gd-note">' + s.note + '</div>';
  if (s.shots) {
    // Ảnh là nội dung chính: ảnh → danh sách số ngắn; chữ khác gom vào mục thu gọn
    let n0 = 0;
    s.shots.forEach((sh, k) => {
      h += gdShot(sh, k, n0);
      n0 += sh.marks.length;
    });
    h += qcBox;
    if (s.screen && s.screen[0] && s.screen[0].link) h += '<div><a class="gd-url" href="' + gdEsc(s.screen[0].url) + '" target="_blank" rel="noopener">Mở ' + gdEsc(s.screen[0].url) + '</a></div>';
    h += '<details class="gd-more"><summary>Xem thêm: nguồn ảnh, hệ thống trả ra, dữ liệu mẫu, lưu ý</summary><div>' +
      s.shots.map(sh => '<div class="gd-cap">' + gdEsc(sh.cap) + '</div>').join('') + screens + more + notes + terms + '</div></details>';
  } else {
    h += screens + sec('Thao tác', list(s.act, 'ol')) + qcBox + more + notes + terms;
  }
  const body = document.getElementById('gdBody'); body.innerHTML = h; body.scrollTop = 0;
  document.getElementById('gdPrev').disabled = i === 0;
  const nx = document.getElementById('gdNext'); nx.disabled = i === S.length - 1;
  // Sáng ô trên sơ đồ + đường nối giữa các ô đang sáng
  const hit = (s.hit || []).map(A), rel = (s.rel || []).map(A);
  const on = new Set([...hit, ...rel]);
  SVG.querySelectorAll('.gd-node').forEach(g => {
    const id = g.dataset.id;
    g.classList.toggle('hit', hit.includes(id));
    g.classList.toggle('rel', rel.includes(id) && !hit.includes(id));
    g.classList.toggle('dim', !on.has(id));
  });
  SVG.querySelectorAll(C.edge).forEach(g => {
    const v = on.has(g.dataset.a) && on.has(g.dataset.b);
    g.classList.toggle('gd-on', v); if (g._label) g._label.classList.toggle('gd-on', v);
  });
  // Khung Kết thúc (Hoàn tất đơn hàng) không phải ô: chỉ sáng khi bước khai done: true (phiếu đã hoàn tất, đã giao hàng)
  // và ô nguồn (data-of) đang sáng; phiếu thi công chưa hoàn tất thì khung luôn mờ
  SVG.querySelectorAll('.fend').forEach(g => g.classList.toggle('dim', !(s.done && on.has(g.dataset.of))));
  gdBadges(S, i, hit);
  gdGopyBtn();
}
/* Góp ý cho từng bước demo (gop-y/gop-y.js, QC yêu cầu 11/12/2026): mỗi bước = 1 luồng góp ý riêng.
   Mã luồng = demo:<khóa hướng dẫn>[:<phương án>]:<số bước> (≤ 60 ký tự), tên = Demo <tên hướng dẫn> · Bước N: <tên bước> */
// Tên vị trí góp ý tối đa 120 ký tự (luật Firestore): rút gọn kèm "…" lần lượt tên hướng dẫn → tên bước → chú thích ảnh
// (phần sau quan trọng hơn, rút sau cùng), mỗi phần giữ tối thiểu [2] ký tự; luôn còn đủ các phần, không cắt mất đuôi "Ảnh: …"
function gdFit(parts, max = 120) {
  const v = parts.map(p => p[1] || ''), len = () => parts.reduce((n, p, k) => n + p[0].length + v[k].length, 0);
  parts.forEach((p, k) => {
    const over = len() - max; if (over <= 0) return;
    const keep = Math.max(p[2] || 16, v[k].length - over - 1);
    if (keep < v[k].length) v[k] = v[k].slice(0, keep).trimEnd() + '…';
  });
  return parts.map((p, k) => p[0] + v[k]).join('').slice(0, max);
}
function gdThread() {
  if (!gd.key) return null;
  const G = GUIDES[gd.key], S = gdSteps(), s = S[gd.i]; if (!s) return null;
  const mode = G.modes ? gd.mode + ':' : '';
  return { id: ('demo:' + gd.key + ':' + mode + (gd.i + 1)).slice(0, 60),
    name: gdFit([['Demo ', G.title + (G.tab && !G.title.includes(G.tab) ? ' · ' + G.tab : '')], [' · Bước ' + (gd.i + 1) + ': ', s.t]]) };
}
// Góp ý cho từng ảnh (QC yêu cầu 11/12/2026): mã luồng = demo:<khóa hướng dẫn>:<tên file ảnh>, tên = Demo <tên hướng dẫn> · Bước N · Ảnh: <chú thích>
function gdImgThread(sh) {
  const G = GUIDES[gd.key], s = gdSteps()[gd.i], f = String(sh.img).split('/').pop().replace(/\.[a-z]+$/i, '');
  return { id: ('demo:' + gd.key + ':' + f).slice(0, 60),
    name: gdFit([['Demo ', G.title, 20], [' · Bước ' + (gd.i + 1) + ': ', s ? s.t : '', 24], [' · Ảnh: ', sh.cap || f, 30]]) };
}
function gdGyImgBtn(sh) {
  if (!window.gopy || !gd.key) return '';
  const t = gdImgThread(sh), k = window.gopy.count(t.id);
  return '<button type="button" class="gd-gyimg" data-gy="' + gdEsc(t.id) + '" data-gyn="' + gdEsc(t.name) + '" title="Góp ý cho ảnh này" aria-label="Góp ý cho ảnh này' + (k ? ', đã có ' + k + ' góp ý' : '') + '">💬 Góp ý' + (k ? ' (' + k + ')' : '') + '</button>';
}
// Bấm 💬 Góp ý trên ảnh: mở ảnh phóng to bên trái + khung góp ý bên phải cùng lúc (QC yêu cầu 11/12/2026);
// đang mở cả 2 mà bấm ‹ › sang ảnh khác thì khung góp ý chuyển theo ảnh; đóng khung góp ý thì ảnh phóng to lại cả màn
function gdGyImgOpen(b) {
  if (!window.gopy) return;
  const lb = document.getElementById('gdLb');
  if (lb.hidden) {
    const img = b.closest('.gd-shot').querySelector('img').getAttribute('src'), L = gdAllShots();
    let pos = L.findIndex(x => x.i === gd.i && x.sh.img === img); if (pos < 0) pos = L.findIndex(x => x.sh.img === img);
    gdLbShow(Math.max(0, pos));
  }
  lb.classList.add('gy-with');
  const t = gdImgThread(gdAllShots()[gd.lbPos].sh);
  window.gopy.open(t.id, t.name);
}
new MutationObserver(() => { if (!document.body.classList.contains('gy-open')) document.getElementById('gdLb').classList.remove('gy-with'); })
  .observe(document.body, { attributes: true, attributeFilter: ['class'] });
function gdGopyBtn() {
  const b = document.getElementById('gdGopy'), t = gdThread();
  if (!window.gopy || !t) { b.hidden = true; return; }
  const k = window.gopy.count(t.id);
  b.hidden = false; b.textContent = '💬 Góp ý' + (k ? ' (' + k + ')' : '');
  b.setAttribute('aria-label', 'Góp ý cho bước ' + (gd.i + 1) + (k ? ', đã có ' + k + ' góp ý' : ''));
}
document.getElementById('gdGopy').addEventListener('click', () => { const t = gdThread(); if (t && window.gopy) window.gopy.open(t.id, t.name); });
document.addEventListener('gopy:change', () => {
  if (!gd.key) return;
  gdGopyBtn();
  document.querySelectorAll('.gd-gyimg').forEach(b => { const k = window.gopy.count(b.dataset.gy); b.textContent = '💬 Góp ý' + (k ? ' (' + k + ')' : ''); });
});
// Nhãn rút gọn: m[8] = chữ hiện khi rê chuột. m[9] = bề rộng tối đa của nhãn chữ (pixel ảnh gốc), hoặc cỡ số tròn với vị trí nb / nbi / nbt.
// Số tròn (m[6]): nb = sát mép phải ngoài khung · nbi = trong khung, sát mép phải · nbt = trong khung, góc trên phải; cỡ mặc định = chiều cao khung.
const gdTip = m => (m[8] ? ' gd-tipl" data-tip="' + gdEsc(m[8]) + '"' : '"');
function gdNumStyle(m, sh) {
  const cq = ((m[9] || (m[3] - m[1])) / sh.w * 100).toFixed(2);
  return 'width:max(14px,' + cq + 'cqw);height:max(14px,' + cq + 'cqw);font-size:max(9px,' + (cq * .62).toFixed(2) + 'cqw)';
}
function gdShot(sh, idx = 0, n0 = 0, lb = false) {
  const pc = (v, t) => (v / t * 100).toFixed(2) + '%';
  // Ảnh dọc: điện thoại (hẹp) = tall; tài liệu dài (hợp đồng, BBĐT…) = doc, trong khung hướng dẫn nằm trong ô cuộn được
  const long = sh.h > sh.w * 1.3, doc = long && sh.w >= 800;
  return (doc && !lb ? '<div class="gd-docwrap" title="Cuộn để xem hết, bấm để phóng to">' : '') + '<figure class="gd-shot' + (doc ? ' doc' : long ? ' tall' : '') + '" data-k="' + idx + '" data-n0="' + n0 + '"><img src="' + gdEsc(sh.img) + '" width="' + sh.w + '" height="' + sh.h + '" alt="' + gdEsc(sh.cap) + '">' +
    sh.marks.map(m => {
      // Chữ ghi thẳng lên ảnh, cạnh khung: m[6] = vị trí chữ t (trên) | b (dưới, mặc định) | l (trái) | r (phải) | in (trong, góc trên phải)
      const pos = m[6] || 'b', room = pos === 'l' || pos[1] === 'r' ? m[2] - (pos === 'l' ? m[2] - m[0] : 0) : pos === 'r' ? sh.w - m[2] : pos === 'in' ? m[2] - m[0] : sh.w - m[0];
      return '<span class="gd-mk' + (m[5] ? ' ' + m[5] : '') + '" style="left:' + pc(m[0], sh.w) + ';top:' + pc(m[1], sh.h) + ';width:' + pc(m[2] - m[0], sh.w) + ';height:' + pc(m[3] - m[1], sh.h) + '">' +
        (m[4] ? '<em class="gd-lbl ' + pos + gdTip(m) + ' style="' + (/^nb/.test(pos) ? gdNumStyle(m, sh) : 'max-width:' + (Math.min(room - 12, m[9] || sh.w * .48) / sh.w * 100).toFixed(1) + 'cqw') + '">' + gdEsc(m[4]) + '</em>' : '') + '</span>';
    }).join('') + (sh.marks.some(m => m[4]) ? '<button type="button" class="gd-lbtg" title="Ẩn / hiện chữ chú thích để xem phần ảnh bị che (rê chuột lên 1 chữ cũng làm chữ đó mờ đi)">Ẩn chữ</button>' : '') +
    gdGyImgBtn(sh) +
    (lb ? '' : '<button type="button" class="gd-zoom" title="Phóng to ảnh" aria-label="Phóng to ảnh">⤢</button>') + '</figure>' +
    (doc && !lb ? '</div><div class="gd-dochint">↕ Cuộn trong khung để xem hết tài liệu, hoặc bấm ⤢ để phóng to</div>' : '');
}
document.getElementById('gdBody').addEventListener('click', e => {
  const m = e.target.closest('[data-mode]');
  if (m) { e.stopPropagation(); gd.mode = m.dataset.mode; gdShow(gd.i); document.querySelector('#gdBody [data-mode="' + gd.mode + '"]').focus(); return; }
  const t = e.target.closest('[data-sub]');
  if (t) { e.stopPropagation(); gdShow(gd.i, +t.dataset.sub); document.querySelector('#gdBody [data-sub="' + gd.sub + '"]').focus(); return; }
  const gy = e.target.closest('.gd-gyimg');
  if (gy) { e.stopPropagation(); gdGyImgOpen(gy); return; }
  const tg = e.target.closest('.gd-lbtg');
  if (tg) { e.stopPropagation(); const fg = tg.closest('.gd-shot'); fg.classList.toggle('nolbl'); tg.textContent = fg.classList.contains('nolbl') ? 'Hiện chữ' : 'Ẩn chữ'; return; }
  const f = e.target.closest('.gd-shot'); if (!f) return;
  const k = +f.dataset.k, L = gdAllShots();
  gdLbShow(Math.max(0, L.findIndex(x => x.i === gd.i && x.sub === gd.sub && x.k === k)));
});
/* Xem ảnh phóng to: ‹ › (hoặc phím ← →) chạy qua mọi ảnh của hướng dẫn, theo thứ tự bước → tab → ảnh; sang ảnh của bước / tab khác thì khung hướng dẫn chuyển theo */
function gdAllShots() {
  const L = [];
  gdSteps().forEach((b, i) => (b.tabs ? b.tabs.map((tb, sub) => [Object.assign({}, b, tb, tb.by && tb.by[gd.mode]), sub]) : [[b, 0]]).forEach(([s, sub]) =>
    (s.shots || []).forEach((sh, k) => { if (!L.some(x => x.i === i && x.sh.img === sh.img)) L.push({ i, sub, k, sh, tab: b.tabs ? b.tabs[sub].tab : '' }); })));
  return L;
}
function gdLbShow(pos) {
  const L = gdAllShots(), x = L[pos]; if (!x) return;
  if (x.i !== gd.i || x.sub !== gd.sub) gdShow(x.i, x.sub);
  gd.lbPos = pos;
  const lb = document.getElementById('gdLb'), n = gdSteps().length;
  lb.innerHTML = '<button type="button" class="gd-lbx" title="Đóng ảnh (Esc)" aria-label="Đóng ảnh">✕</button>' +
    '<div class="gd-lbbar">Ảnh ' + (pos + 1) + '/' + L.length + ' · Bước ' + (x.i + 1) + '/' + n + (x.tab ? ' · ' + gdEsc(x.tab) : '') + '<span>' + gdEsc(x.sh.cap || '') + '</span></div>' +
    (pos > 0 ? '<button type="button" class="gd-lbnav prev" data-go="' + (pos - 1) + '" title="Ảnh trước (←)" aria-label="Ảnh trước">‹</button>' : '') +
    (pos < L.length - 1 ? '<button type="button" class="gd-lbnav next" data-go="' + (pos + 1) + '" title="Ảnh tiếp theo (→)" aria-label="Ảnh tiếp theo">›</button>' : '') +
    gdShot(x.sh, x.k, 0, true);
  lb.hidden = false; lb.scrollTop = 0;
  if (lb.classList.contains('gy-with') && window.gopy) { const t = gdImgThread(x.sh); window.gopy.open(t.id, t.name); }
}
document.getElementById('gdLb').addEventListener('click', e => {
  e.stopPropagation();
  const gy = e.target.closest('.gd-gyimg'); if (gy) { gdGyImgOpen(gy); return; }
  const tg = e.target.closest('.gd-lbtg');
  if (tg) { e.stopPropagation(); const fg = tg.closest('.gd-shot'); fg.classList.toggle('nolbl'); tg.textContent = fg.classList.contains('nolbl') ? 'Hiện chữ' : 'Ẩn chữ'; return; }
  const go = e.target.closest('[data-go]'); if (go) { gdLbShow(+go.dataset.go); return; }
  if (e.target.closest('.gd-lbbar')) return;
  e.currentTarget.hidden = true; e.currentTarget.classList.remove('gy-with');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.getElementById('gdLb').hidden = true; });
function gdBadges(S, i, hit) {
  const svg = SVG;
  if (!gd.badges) { gd.badges = sv('g', { class: 'gd-badges', 'pointer-events': 'none' }); }
  svg.append(gd.badges); gd.badges.replaceChildren();
  // Số bước trên góc ô sáng
  (hit || []).forEach(id => { const n = box(id); if (!n) return;
    const g = sv('g', { class: 'gd-num' }); g.append(sv('circle', { cx: n.x + n.w - 4, cy: n.y + 4, r: 10 }), sv('text', { x: n.x + n.w - 4, y: n.y + 8, 'text-anchor': 'middle' }, i + 1)); gd.badges.append(g); });
  // Dữ liệu mẫu: lấy bước mới nhất có badge cho mỗi ô, tới bước hiện tại
  const last = {};
  // Bước chia tab: gộp badge của mọi tab (bước đang xem: tab đang chọn ghi đè sau cùng)
  S.slice(0, i + 1).forEach((s, k) => [s, ...(s.tabs || []), k === i && s.tabs ? s.tabs[gd.sub] : null].forEach(x => x && Object.entries(x.badge || {}).forEach(([id, b]) => { last[A(id)] = [b, k]; })));
  Object.entries(last).forEach(([id, [[txt, kind], k]]) => {
    const n = box(id); if (!n) return;
    const g = sv('g', { class: 'gd-badge' + (kind ? ' ' + kind : '') + (k < i ? ' old' : '') });
    // Ô kênh xếp sát nhau: badge nằm trong ô, đè dòng phụ (góc dưới phải) để không che ô kênh bên dưới
    const ch = C.isChannel(id), y = ch ? n.y + n.h - 19 : n.y + n.h + 4;
    const r = sv('rect', { x: n.x + 8, y, height: ch ? 16 : 20, rx: ch ? 8 : 10 });
    const t = sv('text', { x: n.x + 18, y: y + (ch ? 12 : 14) }, txt);
    g.append(r, t); gd.badges.append(g);
    const wd = Math.min(ch ? n.w - 8 : n.w + 90, t.getComputedTextLength() + 20);
    r.setAttribute('width', wd);
    if (ch) { g.classList.add('in'); r.setAttribute('x', n.x + n.w - 4 - wd); t.setAttribute('x', n.x + n.w - 4 - wd + 10); }
  });
}
/* Chế độ demo: bật thì bấm ô kênh mở hướng dẫn thay cho thẻ owner / nơi thao tác. Kênh nào có hướng dẫn thì thêm vào GD_CH */
const GD_CH = {};   // mã ô kênh → [các hướng dẫn] (nhiều hướng dẫn thì hiện tab chọn)
Object.entries(GUIDES).forEach(([k, g]) => (GD_CH[A(g.node)] = GD_CH[A(g.node)] || []).push(k));
// Bấm ô trên sơ đồ luôn mở chi tiết (owns = false); demo chỉ mở bằng nút ở thanh Demo
function gdDemoNode() { return false; }
window.gdDemo = { owns: gdDemoNode, click: n => gdDemoClick(n), open: (key, i, mode) => { gdOpen(key); if (mode && mode !== gd.mode && (GUIDES[key].modes || []).some(m => m.id === mode)) { gd.mode = mode; gdShow(0); } if (i) gdShow(Math.min(i, gdSteps().length - 1)); }, close: () => gdCloseAll() };
function gdDemoClick(n) {
  const id = n.id || n, keys = GD_CH[id];
  if (!keys) { const t = nodeEl(id) && nodeEl(id).querySelector('text'); C.toast('Hiện chưa có thông tin demo cho kênh ' + (t ? t.textContent : id)); return; }
  if (keys.includes(gd.key)) gdCloseAll(); else { C.closeCard(); gdOpen(keys[0]); }
}
// Nút ▶ Demo trong ô kênh có hướng dẫn: góc trên bên phải ô, bấm không làm mở popup của ô
function gdButtons() {
  Object.keys(GD_CH).forEach(id => {
    const n = box(id), g = nodeEl(id); if (!n || g.querySelector('.gd-btn')) return;
    const w = 50, h = 17, x = n.x + n.w - w - 8, y = n.y + 5;
    const b = sv('g', { class: 'gd-btn', tabindex: 0, role: 'button', 'aria-label': 'Xem demo lên đơn ' + ((g.querySelector('text') || {}).textContent || id), 'aria-pressed': 'false' });
    b.append(sv('rect', { x, y, width: w, height: h, rx: h / 2 }), sv('text', { x: x + w / 2, y: y + 12, 'text-anchor': 'middle' }, '▶ Demo'));
    const go = e => { e.stopPropagation(); e.preventDefault(); gdDemoClick(id); };
    b.addEventListener('click', go);
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(e); });
    g.append(b); g.classList.add('has-demo');
  });
  gdMarkBtns();
  document.dispatchEvent(new CustomEvent('gd:buttons'));   // gop-y.js xếp huy hiệu 💬 sang trái nút Demo
}
function gdMarkBtns() { SVG.querySelectorAll('.gd-btn').forEach(b => b.setAttribute('aria-pressed', String((GD_CH[b.closest('[data-id]').dataset.id] || []).includes(gd.key)))); }
// Gắn lớp cho ô (để sáng / mờ khi xem demo) + nút Demo. Trang vẽ lại sơ đồ (vd v2 vẽ lại sau khi tải font) thì gọi gdDemo.refresh() để gắn lại.
function gdDecorate() {
  SVG.classList.add('gd-svg');
  SVG.querySelectorAll(C.node).forEach(g => { g.classList.add('gd-node'); if (C.isChannel(g.dataset.id)) g.classList.add('gd-chnode'); });
  gdButtons();
}
gdDecorate();
window.gdDemo.refresh = () => { gdDecorate(); if (gd.key) gdShow(gd.i); };
document.getElementById('gdClose').addEventListener('click', gdCloseAll);
document.getElementById('gdPrev').addEventListener('click', () => gd.i > 0 && gdShow(gd.i - 1));
document.getElementById('gdNext').addEventListener('click', () => gd.i < gdSteps().length - 1 && gdShow(gd.i + 1));
document.getElementById('gdSide').addEventListener('click', e => e.stopPropagation());
document.addEventListener('keydown', e => {
  if (!gd.key || e.target.closest('input, textarea, select')) return;
  if (!document.getElementById('gdLb').hidden) {   // đang xem ảnh phóng to: ← → chuyển ảnh
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); gdLbShow(gd.lbPos + (e.key === 'ArrowRight' ? 1 : -1)); }
    return;
  }
  if (e.key === 'ArrowRight' && gd.i < gdSteps().length - 1) gdShow(gd.i + 1);
  else if (e.key === 'ArrowLeft' && gd.i > 0) gdShow(gd.i - 1);
});

})();
