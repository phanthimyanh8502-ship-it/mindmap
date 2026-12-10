/* Chế độ demo lên đơn – giao diện + logic dùng chung mọi kênh.
   Không phụ thuộc trang cụ thể: gắn được vào mindmap lite (đang demo) và sau này mindmap v2. Cách gắn + thêm kênh: CLAUDE.md §6.
   Trang chủ cần: 1 <svg> sơ đồ có ô là <g data-id="..."> chứa <rect> (đường nối <g data-a data-b> nếu muốn sáng đường), 1 khung bọc svg.
   Nạp file này SAU khi sơ đồ đã vẽ và SAU các file <KÊNH>/huong-dan-demo/huong-dan.js; có thể khai báo window.GD_DEMO_CONFIG trước để đổi bộ chọn.
   Khi chế độ demo bật, trang gọi gdDemo.owns(id) trước khi hiện thẻ thông tin của ô; owns = true thì gọi gdDemo.click(id) thay vì hiện thẻ. */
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
panel.insertAdjacentHTML('beforebegin', '  <div class="gd-bar" role="group" aria-label="Chế độ demo lên đơn">\n    <button type="button" class="gd-ch gd-demo" id="gdDemo" aria-pressed="false">▶ Chế độ demo: Tắt</button>\n    <span class="hint" id="gdDemoHint">Bật chế độ demo rồi bấm vào ô kênh có nhãn ▶ Demo (vd <b>SOP</b>, <b>DKOL</b>) để xem lên đơn từ đâu, qua màn hình nào, thao tác gì.</span>\n  </div>\n');
const layout = document.createElement('div'); layout.className = 'gd-layout'; layout.id = 'gdLayout';
panel.before(layout); layout.append(panel);
layout.insertAdjacentHTML('beforeend', '  <aside class="gd-side" id="gdSide" hidden aria-labelledby="gdTitle">\n    <div class="gd-head">\n      <h3><span id="gdTitle"></span><button type="button" class="gd-x" id="gdClose" aria-label="Tắt hướng dẫn">✕</button></h3>\n      <div class="gd-tabs" id="gdTabs" role="tablist" aria-label="Loại đơn" hidden></div>\n      <ol class="gd-steps" id="gdSteps" aria-label="Các bước"></ol>\n      <div class="gd-legend"><span class="gd-src real">Đã chạy thật bằng tool</span><span class="gd-src doc">Theo tài liệu</span><span class="gd-src guess">Phỏng đoán</span></div>\n    </div>\n    <div class="gd-body" id="gdBody" aria-live="polite"></div>\n    <div class="gd-nav">\n      <button type="button" id="gdPrev">← Bước trước</button>\n      <button type="button" id="gdNext" class="pri">Bước tiếp →</button>\n    </div>\n  </aside>\n');
// Khung "Ví dụ đơn" dưới sơ đồ (hướng dẫn có example): chính sách → gói & giá → khách trả → mua xong sinh ra gì
layout.insertAdjacentHTML('beforeend', '  <section class="gd-ex" id="gdEx" hidden aria-labelledby="gdExT"></section>\n');
document.body.insertAdjacentHTML('beforeend', '<div class="gd-lb" id="gdLb" hidden role="dialog" aria-label="Ảnh màn hình phóng to"></div>');

/* ---------- Chế độ hướng dẫn lên đơn ----------
   GUIDES[kênh] = { title, modes?: [{ id, t, desc }], steps[] }. Mỗi bước:
     only: chỉ hiện ở phương án này · by: { phương án: { trường ghi đè } } · pick: true = bước có nút chọn phương án
     phase · t (tên bước) · src: real (đã chạy thật bằng tool data_tool/Tao_DH) | doc (theo tài liệu nghiep-vu/) | guess (phỏng đoán)
     hit: ô sáng chính · rel: ô liên quan (viền đứt) · screen: [{ n: tên màn, url, link: 1 = mở được }]
     note: khung nổi bật trên ảnh · act: thao tác · out: hệ thống trả ra · data: [[trường, giá trị mẫu]] · warn: lưu ý · guess: chỗ còn đoán
     badge: { mã ô: [chữ, 'guess' | 'temp' (chưa dùng được, viền đứt)?] } = dữ liệu mẫu hiện dưới ô trên sơ đồ (giữ lại ở các bước sau)
     Cho người mới (không bắt buộc): goal = 1 câu "bước này để làm gì" · who: tool (tool chạy hộ được) | qc (QC tự thao tác)
     qc: [điểm QC cần kiểm tra, luôn hiện] · terms: [[thuật ngữ, giải thích]]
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
const GD_SRC = { real: ['real', 'Đã chạy thật bằng tool'], doc: ['doc', 'Theo tài liệu'], guess: ['guess', 'Phỏng đoán'] };
function gdOpen(key) {
  gd.key = key; gd.i = 0; gd.mode = GUIDES[key].modes ? GUIDES[key].modes[0].id : null;   // phương án đầu là mặc định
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
  gd.key = null;
  document.getElementById('gdLayout').classList.remove('on');
  document.getElementById('gdSide').hidden = true;
  SVG.querySelectorAll('.gd-node').forEach(g => g.classList.remove('dim', 'hit', 'rel'));
  SVG.querySelectorAll('.gd-on').forEach(g => g.classList.remove('gd-on'));
  if (gd.badges) gd.badges.replaceChildren();
  document.getElementById('gdEx').hidden = true;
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
  const who = s.who && GD_WHO[s.who] ? ' <span class="gd-who ' + GD_WHO[s.who][0] + '">' + GD_WHO[s.who][1](G.tool || '') + '</span>' : '';
  h += '<h4>' + gdEsc(s.t) + ' <span class="gd-src ' + cls + '">' + lbl + '</span>' + who + '</h4>';
  if (b.tabs) h += '<div class="gd-tabs gd-subtabs" role="tablist" aria-label="Chọn mục">' + b.tabs.map((x, k) => '<button type="button" role="tab" data-sub="' + k + '" aria-selected="' + (k === gd.sub) + '">' + gdEsc(x.tab) + '</button>').join('') + '</div>';
  if (s.pick && mode) h += '<div class="gd-modes" role="group" aria-label="Chọn phương án">' + G.modes.map(m => '<button type="button" class="gd-ch" data-mode="' + gdEsc(m.id) + '" aria-pressed="' + (m.id === gd.mode) + '">' + gdEsc(m.t) + '</button>').join('') + '</div><div class="gd-cap">' + gdEsc(mode.desc) + '</div>';
  if (s.goal) h += '<p class="gd-goal"><b>Bước này để làm gì?</b> ' + s.goal + '</p>';
  const qcBox = s.qc && s.qc.length ? '<div class="gd-qc"><b>QC cần kiểm tra</b>' + list(s.qc, 'ul') + '</div>' : '';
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
  gdBadges(S, i, hit);
  gdExample(S, i);
}
/* Ví dụ đơn (BA): GUIDES[kênh].example = { title, cap?, cards: [{ k: tiêu đề, q: câu hỏi thẻ trả lời, node: ô sơ đồ, at?: chữ trong tên bước (gắn thẻ với bước đó thay vì theo ô), rows: [[trường, giá trị, ô?, 'pick' | 'sum'?]], foot?, by?: { phương án: ghi đè } }] }
   Thẻ / dòng có ô: tới bước đầu tiên làm sáng ô đó thì hiện đậm ("đã tới"), chưa tới thì mờ kèm "Bước N"; bấm vào thì nhảy tới bước đó */
function gdFind(S, id) {
  for (const key of ['hit', 'rel']) for (let k = 0; k < S.length; k++) {
    const xs = S[k].tabs ? S[k].tabs.map(tb => Object.assign({}, S[k], tb, tb.by && tb.by[gd.mode])) : [S[k]];
    const sub = xs.findIndex(x => (x[key] || []).map(A).includes(id));
    if (sub >= 0) return [k, sub];
  }
  return null;
}
function gdExample(S, i) {
  const exBox = document.getElementById('gdEx'), E = GUIDES[gd.key].example;
  if (!E) { exBox.hidden = true; return; }
  const mode = (GUIDES[gd.key].modes || []).find(m => m.id === gd.mode);
  const st = id => { const f = id && gdFind(S, A(id)); return f ? { f, cls: f[0] < i ? 'done' : f[0] === i ? 'cur' : 'later' } : null; };
  const go = f => f ? ' data-go="' + f[0] + '" data-gosub="' + f[1] + '" tabindex="0" role="button" title="Xem bước ' + (f[0] + 1) + ': ' + gdEsc(S[f[0]].t) + '"' : '';
  let h = '<div class="gd-exhead"><h3 id="gdExT">' + gdEsc(E.title) + '</h3>' + (mode ? '<span class="gd-exmode">Phương án: ' + gdEsc(mode.t) + '</span>' : '') + '</div>';
  if (E.cap) h += '<p class="gd-excap">' + E.cap + '</p>';
  h += '<ol class="gd-excards">' + E.cards.map((c0, n) => {
    const c = Object.assign({}, c0, c0.by && c0.by[gd.mode]), ak = c.at ? S.findIndex(x => x.t.includes(c.at)) : -1,
      s = ak >= 0 ? { f: [ak, 0], cls: ak < i ? 'done' : ak === i ? 'cur' : 'later' } : st(c.node);
    return '<li class="gd-excard ' + (s ? s.cls : '') + '"><div class="gd-exk"' + go(s && s.f) + '><span class="gd-exn">' + (n + 1) + '</span>' + gdEsc(c.k) +
      (s && s.cls === 'later' ? '<span class="gd-exat">Bước ' + (s.f[0] + 1) + '</span>' : '') + '</div>' +
      (c.q ? '<div class="gd-exq">' + c.q + '</div>' : '') +
      '<table>' + c.rows.map(([k, v, id, fl]) => { const r = st(id);
        return '<tr class="' + [fl || '', r ? r.cls : ''].join(' ').trim() + '"' + go(r && r.f) + '><td>' + gdEsc(k) + '</td><td>' + v +
          (r && r.cls === 'later' && !(s && s.f[0] === r.f[0]) ? ' <span class="gd-exat">Bước ' + (r.f[0] + 1) + '</span>' : '') + '</td></tr>'; }).join('') + '</table>' +
      (c.foot ? '<div class="gd-exfoot">' + c.foot + '</div>' : '') + '</li>';
  }).join('') + '</ol>';
  exBox.innerHTML = h; exBox.hidden = false;
}
document.getElementById('gdEx').addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) gdShow(+g.dataset.go, +g.dataset.gosub); });
document.getElementById('gdEx').addEventListener('keydown', e => { const g = e.target.closest('[data-go]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); gdShow(+g.dataset.go, +g.dataset.gosub); } });
function gdShot(sh, idx = 0, n0 = 0, lb = false) {
  const pc = (v, t) => (v / t * 100).toFixed(2) + '%';
  // Ảnh dọc: điện thoại (hẹp) = tall; tài liệu dài (hợp đồng, BBĐT…) = doc, trong khung hướng dẫn nằm trong ô cuộn được
  const long = sh.h > sh.w * 1.3, doc = long && sh.w >= 800;
  return (doc && !lb ? '<div class="gd-docwrap" title="Cuộn để xem hết, bấm để phóng to">' : '') + '<figure class="gd-shot' + (doc ? ' doc' : long ? ' tall' : '') + '" data-k="' + idx + '" data-n0="' + n0 + '"><img src="' + gdEsc(sh.img) + '" width="' + sh.w + '" height="' + sh.h + '" alt="' + gdEsc(sh.cap) + '">' +
    sh.marks.map(m => {
      // Chữ ghi thẳng lên ảnh, cạnh khung: m[6] = vị trí chữ t (trên) | b (dưới, mặc định) | l (trái) | r (phải) | in (trong, góc trên phải)
      const pos = m[6] || 'b', room = pos === 'l' || pos[1] === 'r' ? m[2] - (pos === 'l' ? m[2] - m[0] : 0) : pos === 'r' ? sh.w - m[2] : pos === 'in' ? m[2] - m[0] : sh.w - m[0];
      return '<span class="gd-mk' + (m[5] ? ' ' + m[5] : '') + '" style="left:' + pc(m[0], sh.w) + ';top:' + pc(m[1], sh.h) + ';width:' + pc(m[2] - m[0], sh.w) + ';height:' + pc(m[3] - m[1], sh.h) + '">' +
        (m[4] ? '<em class="gd-lbl ' + pos + '" style="max-width:' + (Math.min(room - 12, sh.w * .48) / sh.w * 100).toFixed(1) + 'cqw">' + gdEsc(m[4]) + '</em>' : '') + '</span>';
    }).join('') + (sh.marks.some(m => m[4]) ? '<button type="button" class="gd-lbtg" title="Ẩn / hiện chữ chú thích để xem phần ảnh bị che (rê chuột lên 1 chữ cũng làm chữ đó mờ đi)">Ẩn chữ</button>' : '') +
    (lb ? '' : '<button type="button" class="gd-zoom" title="Phóng to ảnh" aria-label="Phóng to ảnh">⤢</button>') + '</figure>' +
    (doc && !lb ? '</div><div class="gd-dochint">↕ Cuộn trong khung để xem hết tài liệu, hoặc bấm ⤢ để phóng to</div>' : '');
}
document.getElementById('gdBody').addEventListener('click', e => {
  const m = e.target.closest('[data-mode]');
  if (m) { e.stopPropagation(); gd.mode = m.dataset.mode; gdShow(gd.i); document.querySelector('#gdBody [data-mode="' + gd.mode + '"]').focus(); return; }
  const t = e.target.closest('[data-sub]');
  if (t) { e.stopPropagation(); gdShow(gd.i, +t.dataset.sub); document.querySelector('#gdBody [data-sub="' + gd.sub + '"]').focus(); return; }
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
}
document.getElementById('gdLb').addEventListener('click', e => {
  e.stopPropagation();
  const tg = e.target.closest('.gd-lbtg');
  if (tg) { e.stopPropagation(); const fg = tg.closest('.gd-shot'); fg.classList.toggle('nolbl'); tg.textContent = fg.classList.contains('nolbl') ? 'Hiện chữ' : 'Ẩn chữ'; return; }
  const go = e.target.closest('[data-go]'); if (go) { gdLbShow(+go.dataset.go); return; }
  if (e.target.closest('.gd-lbbar')) return;
  e.currentTarget.hidden = true;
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
let gdDemoOn = false;
function gdDemoNode(n) { return gdDemoOn && C.isChannel(n.id || n); }
window.gdDemo = { owns: gdDemoNode, click: n => gdDemoClick(n), open: key => gdOpen(key), close: () => gdCloseAll() };
function gdDemoClick(n) {
  const id = n.id || n, keys = GD_CH[id];
  if (!keys) { const t = nodeEl(id) && nodeEl(id).querySelector('text'); C.toast('Hiện chưa có thông tin demo cho kênh ' + (t ? t.textContent : id)); return; }
  if (keys.includes(gd.key)) gdCloseAll(); else gdOpen(keys[0]);
}
function gdSetDemo(on) {
  gdDemoOn = on;
  const b = document.getElementById('gdDemo');
  b.setAttribute('aria-pressed', String(on)); b.textContent = '▶ Chế độ demo: ' + (on ? 'Bật' : 'Tắt');
  SVG.classList.toggle('demo', on);
  // Bật demo: ẩn phần giới thiệu phía trên (C.intro, mặc định là các khối đứng trước thanh demo), chỉ giữ 1 dòng chú thích
  const bar = b.closest('.gd-bar');
  const intro = C.intro ? [...document.querySelectorAll(C.intro)] : (() => { const a = []; for (let e = bar.previousElementSibling; e; e = e.previousElementSibling) a.push(e); return a; })();
  intro.forEach(e => e.classList.toggle('gd-hide', on));
  bar.classList.toggle('on', on);
  document.getElementById('gdDemoHint').innerHTML = on ? 'Đang xem demo lên đơn: ô kênh có nhãn <b>▶ Demo</b> là đã có hướng dẫn, ô nhạt hơn là chưa có. Tắt demo để xem lại thông tin sơ đồ.' : 'Bật chế độ demo rồi bấm vào ô kênh trên sơ đồ (vd <b>DKOL</b>) để xem lên đơn từ đâu, qua màn hình nào, thao tác gì.';
  if (!on) gdCloseAll(); else C.closeCard();
  try { localStorage.setItem('mindmapLiteDemo', on ? '1' : '0'); } catch (e) {}
}
document.getElementById('gdDemo').addEventListener('click', () => gdSetDemo(!gdDemoOn));
// Gắn lớp cho ô + nhãn "▶ Demo" ở ô kênh có hướng dẫn (chỉ hiện khi bật chế độ demo).
// Trang vẽ lại sơ đồ (vd v2 vẽ lại sau khi tải font) thì gọi gdDemo.refresh() để gắn lại.
function gdDecorate() {
  SVG.classList.add('gd-svg'); SVG.classList.toggle('demo', gdDemoOn);
  SVG.querySelectorAll(C.node).forEach(g => { g.classList.add('gd-node'); if (C.isChannel(g.dataset.id)) g.classList.add('gd-chnode'); });
  Object.keys(GD_CH).forEach(id => { const n = box(id), g = nodeEl(id); if (!n || g.querySelector('.gd-tag')) return;
    g.append(sv('text', { class: 'gd-tag', x: n.x + n.w - 18, y: n.y + 17, 'text-anchor': 'end' }, '▶ Demo')); g.classList.add('has-demo'); });
}
gdDecorate();
window.gdDemo.refresh = () => { gdDecorate(); if (gd.key) gdShow(gd.i); };
try { if (localStorage.getItem('mindmapLiteDemo') === '1') gdSetDemo(true); } catch (e) {}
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
