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
  toast: msg => (window.toast ? window.toast(msg) : console.log(msg)),
  intro: '',                                     // phần giới thiệu ẩn khi bật demo; để trống = mọi khối đứng trước thanh demo
  closeCard: () => { if (window.hideCard) window.hideCard(); }
}, window.GD_DEMO_CONFIG || {});
const SVG = document.querySelector(C.svg);
const NS = 'http://www.w3.org/2000/svg';
function sv(tag, attrs, text) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
const nodeEl = id => SVG.querySelector('[data-id="' + id + '"]');
function box(id) { const g = nodeEl(id); if (!g) return null; const b = g.querySelector('rect').getBBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; }
SVG.classList.add('gd-svg');
SVG.querySelectorAll(C.node).forEach(g => { g.classList.add('gd-node'); if (C.isChannel(g.dataset.id)) g.classList.add('gd-chnode'); });
/* ---------- Dựng giao diện ---------- */
const panel = document.querySelector(C.panel);
panel.insertAdjacentHTML('beforebegin', '  <div class="gd-bar" role="group" aria-label="Chế độ demo lên đơn">\n    <button type="button" class="gd-ch gd-demo" id="gdDemo" aria-pressed="false">▶ Chế độ demo: Tắt</button>\n    <span class="hint" id="gdDemoHint">Bật chế độ demo rồi bấm vào ô kênh trên sơ đồ (vd <b>DKOL</b>) để xem lên đơn từ đâu, qua màn hình nào, thao tác gì.</span>\n  </div>\n');
const layout = document.createElement('div'); layout.className = 'gd-layout'; layout.id = 'gdLayout';
panel.before(layout); layout.append(panel);
layout.insertAdjacentHTML('beforeend', '  <aside class="gd-side" id="gdSide" hidden aria-labelledby="gdTitle">\n    <div class="gd-head">\n      <h3><span id="gdTitle"></span><button type="button" class="gd-x" id="gdClose" aria-label="Tắt hướng dẫn">✕</button></h3>\n      <ol class="gd-steps" id="gdSteps" aria-label="Các bước"></ol>\n      <div class="gd-legend"><span class="gd-src real">Đã chạy thật bằng tool</span><span class="gd-src doc">Theo tài liệu</span><span class="gd-src guess">Phỏng đoán</span></div>\n    </div>\n    <div class="gd-body" id="gdBody" aria-live="polite"></div>\n    <div class="gd-nav">\n      <button type="button" id="gdPrev">← Bước trước</button>\n      <button type="button" id="gdNext" class="pri">Bước tiếp →</button>\n    </div>\n  </aside>\n');
document.body.insertAdjacentHTML('beforeend', '<div class="gd-lb" id="gdLb" hidden role="dialog" aria-label="Ảnh màn hình phóng to"></div>');

/* ---------- Chế độ hướng dẫn lên đơn ----------
   GUIDES[kênh] = { title, modes?: [{ id, t, desc }], steps[] }. Mỗi bước:
     only: chỉ hiện ở phương án này · by: { phương án: { trường ghi đè } } · pick: true = bước có nút chọn phương án
     phase · t (tên bước) · src: real (đã chạy thật bằng tool data_tool/Tao_DH) | doc (theo tài liệu nghiep-vu/) | guess (phỏng đoán)
     hit: ô sáng chính · rel: ô liên quan (viền đứt) · screen: [{ n: tên màn, url, link: 1 = mở được }]
     note: khung nổi bật trên ảnh · act: thao tác · out: hệ thống trả ra · data: [[trường, giá trị mẫu]] · warn: lưu ý · guess: chỗ còn đoán
     badge: { mã ô: [chữ, 'guess' | 'temp' (chưa dùng được, viền đứt)?] } = dữ liệu mẫu hiện dưới ô trên sơ đồ (giữ lại ở các bước sau)
   Nguồn: data_tool/Tao_DH (README, CLAUDE.md, khao-sat/) · nghiep-vu/01-DON-HANG/kenh-ban/DKOL/DKOL.md · 00-CHUNG.md */
/* Dữ liệu hướng dẫn nằm ở file riêng của từng kênh (nghiep-vu/.../<KÊNH>/huong-dan-demo/huong-dan.js), nạp bằng <script src> phía trên */
const GUIDES = window.GD_GUIDES || {};

const gd = { key: null, i: 0, mode: null, badges: null };
// Kênh có nhiều phương án (modes): bước có only chỉ hiện ở phương án đó, by[phương án] ghi đè nội dung bước
const gdSteps = () => GUIDES[gd.key].steps.filter(s => !s.only || s.only === gd.mode).map(s => Object.assign({}, s, s.by && s.by[gd.mode]));
const gdEsc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GD_SRC = { real: ['real', 'Đã chạy thật bằng tool'], doc: ['doc', 'Theo tài liệu'], guess: ['guess', 'Phỏng đoán'] };
function gdOpen(key) {
  gd.key = key; gd.i = 0; gd.mode = GUIDES[key].modes ? GUIDES[key].modes[0].id : null;   // phương án đầu là mặc định
  document.getElementById('gdLayout').classList.add('on');
  document.getElementById('gdSide').hidden = false;
  document.getElementById('gdTitle').textContent = GUIDES[key].title;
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
}
function gdShow(i) {
  const G = GUIDES[gd.key], S = gdSteps(), s = S[i]; gd.i = i;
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
  h += '<h4>' + gdEsc(s.t) + ' <span class="gd-src ' + cls + '">' + lbl + '</span></h4>';
  if (s.pick && mode) h += '<div class="gd-modes" role="group" aria-label="Chọn phương án">' + G.modes.map(m => '<button type="button" class="gd-ch" data-mode="' + gdEsc(m.id) + '" aria-pressed="' + (m.id === gd.mode) + '">' + gdEsc(m.t) + '</button>').join('') + '</div><div class="gd-cap">' + gdEsc(mode.desc) + '</div>';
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
    if (s.screen && s.screen[0] && s.screen[0].link) h += '<div><a class="gd-url" href="' + gdEsc(s.screen[0].url) + '" target="_blank" rel="noopener">Mở ' + gdEsc(s.screen[0].url) + '</a></div>';
    h += '<details class="gd-more"><summary>Xem thêm: nguồn ảnh, hệ thống trả ra, dữ liệu mẫu, lưu ý</summary><div>' +
      s.shots.map(sh => '<div class="gd-cap">' + gdEsc(sh.cap) + '</div>').join('') + screens + more + notes + '</div></details>';
  } else {
    h += screens + sec('Thao tác', list(s.act, 'ol')) + more + notes;
  }
  const body = document.getElementById('gdBody'); body.innerHTML = h; body.scrollTop = 0;
  document.getElementById('gdPrev').disabled = i === 0;
  const nx = document.getElementById('gdNext'); nx.disabled = i === S.length - 1;
  // Sáng ô trên sơ đồ + đường nối giữa các ô đang sáng
  const on = new Set([...(s.hit || []), ...(s.rel || [])]);
  SVG.querySelectorAll('.gd-node').forEach(g => {
    const id = g.dataset.id;
    g.classList.toggle('hit', (s.hit || []).includes(id));
    g.classList.toggle('rel', (s.rel || []).includes(id) && !(s.hit || []).includes(id));
    g.classList.toggle('dim', !on.has(id));
  });
  SVG.querySelectorAll(C.edge).forEach(g => {
    const v = on.has(g.dataset.a) && on.has(g.dataset.b);
    g.classList.toggle('gd-on', v); if (g._label) g._label.classList.toggle('gd-on', v);
  });
  gdBadges(S, i);
}
function gdShot(sh, idx = 0, n0 = 0) {
  const pc = (v, t) => (v / t * 100).toFixed(2) + '%';
  return '<figure class="gd-shot" data-k="' + idx + '" data-n0="' + n0 + '"><img src="' + gdEsc(sh.img) + '" width="' + sh.w + '" height="' + sh.h + '" alt="' + gdEsc(sh.cap) + '">' +
    sh.marks.map(m => {
      // Chữ ghi thẳng lên ảnh, cạnh khung: m[6] = vị trí chữ t (trên) | b (dưới, mặc định) | l (trái) | r (phải) | in (trong, góc trên phải)
      const pos = m[6] || 'b', room = pos === 'l' || pos[1] === 'r' ? m[2] - (pos === 'l' ? m[2] - m[0] : 0) : pos === 'r' ? sh.w - m[2] : pos === 'in' ? m[2] - m[0] : sh.w - m[0];
      return '<span class="gd-mk' + (m[5] ? ' ' + m[5] : '') + '" style="left:' + pc(m[0], sh.w) + ';top:' + pc(m[1], sh.h) + ';width:' + pc(m[2] - m[0], sh.w) + ';height:' + pc(m[3] - m[1], sh.h) + '">' +
        (m[4] ? '<em class="gd-lbl ' + pos + '" style="max-width:' + (Math.min(room - 12, sh.w * .48) / sh.w * 100).toFixed(1) + 'cqw">' + gdEsc(m[4]) + '</em>' : '') + '</span>';
    }).join('') + '</figure>';
}
document.getElementById('gdBody').addEventListener('click', e => {
  const m = e.target.closest('[data-mode]');
  if (m) { e.stopPropagation(); gd.mode = m.dataset.mode; gdShow(gd.i); document.querySelector('#gdBody [data-mode="' + gd.mode + '"]').focus(); return; }
  const f = e.target.closest('.gd-shot'); if (!f) return;
  const s = gdSteps()[gd.i], lb = document.getElementById('gdLb'), k = +f.dataset.k;
  lb.innerHTML = gdShot(s.shots[k], k, +f.dataset.n0); lb.hidden = false;
});
document.getElementById('gdLb').addEventListener('click', e => { e.stopPropagation(); e.currentTarget.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.getElementById('gdLb').hidden = true; });
function gdBadges(S, i) {
  const svg = SVG;
  if (!gd.badges) { gd.badges = sv('g', { class: 'gd-badges', 'pointer-events': 'none' }); }
  svg.append(gd.badges); gd.badges.replaceChildren();
  // Số bước trên góc ô sáng
  (S[i].hit || []).forEach(id => { const n = box(id); if (!n) return;
    const g = sv('g', { class: 'gd-num' }); g.append(sv('circle', { cx: n.x + n.w - 4, cy: n.y + 4, r: 10 }), sv('text', { x: n.x + n.w - 4, y: n.y + 8, 'text-anchor': 'middle' }, i + 1)); gd.badges.append(g); });
  // Dữ liệu mẫu: lấy bước mới nhất có badge cho mỗi ô, tới bước hiện tại
  const last = {};
  S.slice(0, i + 1).forEach((s, k) => Object.entries(s.badge || {}).forEach(([id, b]) => { last[id] = [b, k]; }));
  Object.entries(last).forEach(([id, [[txt, kind], k]]) => {
    const n = box(id); if (!n) return;
    const g = sv('g', { class: 'gd-badge' + (kind ? ' ' + kind : '') + (k < i ? ' old' : '') });
    const r = sv('rect', { x: n.x + 8, y: n.y + n.h + 4, height: 20, rx: 10 });
    const t = sv('text', { x: n.x + 18, y: n.y + n.h + 18 }, txt);
    g.append(r, t); gd.badges.append(g);
    r.setAttribute('width', Math.min(n.w + 90, t.getComputedTextLength() + 20));
  });
}
/* Chế độ demo: bật thì bấm ô kênh mở hướng dẫn thay cho thẻ owner / nơi thao tác. Kênh nào có hướng dẫn thì thêm vào GD_CH */
const GD_CH = Object.fromEntries(Object.entries(GUIDES).map(([k, g]) => [g.node, k]));   // mã ô kênh → hướng dẫn
let gdDemoOn = false;
function gdDemoNode(n) { return gdDemoOn && C.isChannel(n.id || n); }
window.gdDemo = { owns: gdDemoNode, click: n => gdDemoClick(n), open: key => gdOpen(key), close: () => gdCloseAll() };
function gdDemoClick(n) {
  const id = n.id || n, key = GD_CH[id];
  if (!key) { const t = nodeEl(id) && nodeEl(id).querySelector('text'); C.toast('Hiện chưa có thông tin demo cho kênh ' + (t ? t.textContent : id)); return; }
  if (gd.key === key) gdCloseAll(); else gdOpen(key);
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
// Ô kênh có hướng dẫn: thêm nhãn "▶ Demo" (chỉ hiện khi bật chế độ demo)
Object.keys(GD_CH).forEach(id => { const n = box(id); if (!n) return;
  const t = sv('text', { class: 'gd-tag', x: n.x + n.w - 18, y: n.y + 17, 'text-anchor': 'end' }, '▶ Demo');
  const g = nodeEl(id); g.append(t); g.classList.add('has-demo'); });
try { if (localStorage.getItem('mindmapLiteDemo') === '1') gdSetDemo(true); } catch (e) {}
document.getElementById('gdClose').addEventListener('click', gdCloseAll);
document.getElementById('gdPrev').addEventListener('click', () => gd.i > 0 && gdShow(gd.i - 1));
document.getElementById('gdNext').addEventListener('click', () => gd.i < gdSteps().length - 1 && gdShow(gd.i + 1));
document.getElementById('gdSide').addEventListener('click', e => e.stopPropagation());
document.addEventListener('keydown', e => {
  if (!gd.key || e.target.closest('input, textarea, select')) return;
  if (e.key === 'ArrowRight' && gd.i < gdSteps().length - 1) gdShow(gd.i + 1);
  else if (e.key === 'ArrowLeft' && gd.i > 0) gdShow(gd.i - 1);
});

})();
