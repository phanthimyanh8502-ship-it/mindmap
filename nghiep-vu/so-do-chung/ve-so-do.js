/* Thư viện dùng chung: vẽ sơ đồ chi tiết + hiển thị mô tả và tài liệu Markdown.
   Dùng ở: mọi file so-do-chi-tiet.html trong nghiep-vu (mở riêng) và mindmap-don-hang-v2.html (scripts/embed-docs.py chép nguyên file vào giữa FLOWLIB:BEGIN / FLOWLIB:END).
   Cần sẵn 2 hàm el(tag, cls, text) và sv(tag, attrs, text). */
const FK = { st: 15, A: 2, B: 4, dep: 5, done: 3, inv: 7, gn: 8, na: 10, d: 10, o: 12, pb: 14, x: 9 };

function fitText(g, el1, text, maxW, maxLines, mk) {
  if (!text) return false;
  const make = i => (i === 0 && el1) ? el1 : mk(i);
  const words = text.split(' ');
  let line = 0, cur = make(0), cut = false;
  g.append(cur);
  const fits = t => { cur.textContent = t; return cur.getComputedTextLength() <= maxW; };
  let buf = '';
  for (let wi = 0; wi < words.length; wi++) {
    const w = words[wi], tryT = buf ? buf + ' ' + w : w;
    if (fits(tryT)) { buf = tryT; continue; }
    if (buf && line < maxLines - 1) { cur.textContent = buf; line++; cur = make(line); g.append(cur); buf = ''; wi--; continue; }
    // dòng cuối: cắt ký tự cho vừa rồi thêm …
    let t = tryT; cut = true;
    while (t.length > 1 && !fits(t + '…')) t = t.slice(0, -1);
    cur.textContent = t.trimEnd() + '…';
    return true;
  }
  cur.textContent = buf;
  return cut;
}

/* hooks (nơi gọi truyền vào, đều tùy chọn):
   noLinks  true ⇒ không ô nào bấm được (sơ đồ luồng bán hàng của kênh)
   canGo(g) ⇒ mã chủ thể g có sơ đồ để mở · go(g, tab) mở sơ đồ đó (tab: phần sau dấu # trong mã, vd 'mobix#Vật tư')
   howKey(k) ⇒ k nếu có hướng dẫn thao tác cho ô 'how:k' · how(k) mở hướng dẫn đó */
function drawFlowChart(node, def, svg, hooks = {}) {
  const linkable = g => !!(g && !hooks.noLinks && hooks.canGo && hooks.canGo(g));
  const CW = 228, BW = 182, RH = 112, BH = 88, X0 = 16, Y0 = 34, DW = 116, DH = 68;
  const N = {};
  def.nodes.forEach(([id, c, r, t, s, sys, k, go0]) => {
    const d = k === 'd';
    // go 'mobix#Vật tư': mở popup mobix ở đúng tab "Vật tư"
    const [go, gtab] = (go0 || '').split('#');
    N[id] = { id, t, s, sys, k, go: go || undefined, gtab, d, x: X0 + c * CW + (d ? (BW - DW) / 2 : 0), y: Y0 + r * RH + (d ? (BH - DH) / 2 : 0), w: d ? DW : BW, h: d ? DH : BH };
  });
  const VW = Math.max(...Object.values(N).map(n => n.x + n.w)) + 24;
  const VH = Math.max(...Object.values(N).map(n => n.y + n.h)) + 18;
  svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
  // Mọi sơ đồ cùng 1 tỉ lệ (1 đơn vị = 1px): không co giãn theo bề rộng popup; rộng hơn thì cuộn ngang, hẹp thì nằm giữa
  svg.style.width = VW + 'px'; svg.style.height = VH + 'px'; svg.style.minWidth = VW + 'px'; svg.style.maxWidth = 'none'; svg.style.margin = '0 auto';
  svg.setAttribute('aria-label', 'Sơ đồ luồng bán hàng ' + node.t);
  svg.replaceChildren();
  const defs = sv('defs');
  const mk = sv('marker', { id: 'fcarr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
  mk.append(sv('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill: context-stroke' }));
  defs.append(mk); svg.append(defs);
  // Dải nền theo nhánh nghiệp vụ: chỉ bao các bước cùng nhóm màu với ghi chú nhánh (A, B…), nằm từ hàng / cột của ghi chú tới ghi chú kế tiếp
  const notesSorted = [...(def.notes || [])].sort((p, q) => p[1] - q[1]);
  notesSorted.forEach(([c, r, t, k], i) => {
    const nextR = i + 1 < notesSorted.length ? notesSorted[i + 1][1] : Infinity;
    const mem = Object.values(N).filter(n => !n.d && n.k === k && n.x >= X0 + c * CW - 1 && n.y >= Y0 + r * RH - 1 && n.y < Y0 + nextR * RH - 1);
    if (!mem.length) return;
    const x1 = Math.min(...mem.map(n => n.x)) - 12, x2 = Math.max(...mem.map(n => n.x + n.w)) + 12;
    const y1 = Y0 + r * RH - 24, y2 = Math.max(...mem.map(n => n.y + n.h)) + 12;
    svg.append(sv('rect', { class: 'fc-band', x: x1, y: y1, width: x2 - x1, height: y2 - y1, rx: 12, style: `fill: color-mix(in srgb, var(--b${FK[k]}) 5%, transparent); stroke: color-mix(in srgb, var(--b${FK[k]}) 22%, transparent)` }));
  });
  (def.notes || []).forEach(([c, r, t, k]) => svg.append(sv('text', { class: 'fcn', x: X0 + c * CW, y: Y0 + r * RH - 9, style: `fill: var(--b${FK[k]})` }, t)));
  const P = (n, side) => side === 'r' ? [n.x + n.w, n.y + n.h / 2] : side === 'l' ? [n.x, n.y + n.h / 2] : side === 't' ? [n.x + n.w / 2, n.y] : [n.x + n.w / 2, n.y + n.h];
  // Tách điểm ra: nhiều cạnh ra cùng một mặt của ô thì rải đều dọc mặt đó (hình thoi giữ đỉnh). Cạnh vào cùng một ô thì gom chung 1 điểm
  const ES = def.edges.map(([a, b, o]) => ({ a, b, o, f: o.f || 'r', t: o.t || 'l' }));
  // BA: điểm bắt đầu (không có cạnh vào), kết thúc (không có cạnh ra)
  Object.values(N).forEach(n => {
    if (n.d) return;
    n.start = !ES.some(e => e.b === n.id);
    n.end = !ES.some(e => e.a === n.id) && n.k !== 'na';
  });
  drawLegend(def, ES, def.nodes.some(n => { const g = n[7] && n[7].split('#')[0]; return linkable(g) && (g !== node.id || n[7].includes('#')); }));
  const spread = (key, list, n, side, other) => {
    if (n.d || list.length < 2) return;
    const vert = side === 'l' || side === 'r';
    list.sort((p, q) => vert ? other(p)[1] - other(q)[1] : other(p)[0] - other(q)[0]);
    list.forEach((e, i) => { const k = (i + 1) / (list.length + 1); e[key] = vert ? [P(n, side)[0], n.y + 8 + (n.h - 16) * k] : [n.x + 14 + (n.w - 28) * k, P(n, side)[1]]; });
  };
  const grp = (fn) => { const m = {}; ES.forEach(e => (m[fn(e)] = m[fn(e)] || []).push(e)); return Object.values(m); };
  // Rẽ nhánh sang phải tới nhiều hàng: chung 1 điểm ra + 1 thân dọc giữa khe cột (không đè lên ô cột sau)
  const fan = e => e.f === 'r' && e.t === 'l' && !N[e.a].d;
  grp(e => e.a + '|' + e.f).forEach(l => {
    if (l.length > 1 && l.every(fan)) { l.forEach(e => { e.p1 = P(N[e.a], 'r'); e.trunk = 1; }); return; }
    spread('p1', l, N[l[0].a], l[0].f, e => P(N[e.b], e.t));
  });
  ES.forEach(e => { e.p1 = e.p1 || P(N[e.a], e.f); e.p2 = e.p2 || P(N[e.b], e.t); });
  // Làn dọc riêng cho từng cạnh gấp khúc
  grp(e => e.f === 'r' && e.t === 'l' && !e.o.mx && Math.abs(e.p1[1] - e.p2[1]) >= 1 ? 'src|' + e.a : '-').forEach(l => {
    if (!(l[0].f === 'r' && l[0].t === 'l' && !l[0].o.mx && Math.abs(l[0].p1[1] - l[0].p2[1]) >= 1)) return;
    if (N[l[0].a].d) { l.forEach(e => { e.lane = e.p1[0] + 22; e.tree = 1; }); return; }
    if (l[0].trunk) { l.forEach(e => { e.lane = e.p1[0] + (CW - BW) / 2; }); return; }
    l.sort((p, q) => p.p2[1] - q.p2[1]).forEach((e, i) => { e.lane = e.p1[0] + 12 + i * 10; });
  });
  // Các cạnh gom về cùng một ô (mx) chạy chung một làn dọc rồi vào ô ở một điểm
  ES.forEach(e => { if (e.o.mx) e.lane = N[e.o.mx].x - 18; });
  // Mọi nhánh ra từ hình thoi: nhãn thẳng hàng sau thân dọc
  ES.forEach(e => { if (N[e.a].d && e.f === 'r' && e.t === 'l') { e.tree = 1; e.lane = e.p1[0] + 22; } });
  const edges = [];
  ES.forEach(e => {
    const { a, b, o, f, t } = e;
    const [x1, y1] = e.p1, [x2r, y2r] = e.p2;
    const x2 = t === 'l' ? x2r - 2 : x2r, y2 = t === 't' ? y2r - 2 : t === 'b' ? y2r + 2 : y2r;
    let d, lx, ly, anchor = 'end';
    if (f === 'r' && t === 'l') {
      if (Math.abs(y1 - y2) < 1) { d = `M${x1},${y1} H${x2}`; lx = e.tree ? x1 + 30 : x2 - 6; ly = y2 - 6; if (e.tree) anchor = 'start'; }
      else { const mx = e.lane ?? x1 + 12; d = `M${x1},${y1} H${mx} V${y2} H${x2}`; lx = e.tree ? mx + 8 : x2 - 6; ly = y2 - 6; if (e.tree) anchor = 'start'; }
    } else if ((f === 'b' || f === 't') && t === 'l') { d = `M${x1},${y1} V${y2} H${x2}`; lx = x1 + 8; ly = y2 - 6; anchor = 'start'; }
    else if (f === 'r' && (t === 't' || t === 'b')) { d = `M${x1},${y1} H${x2} V${y2}`; lx = x2 - 6; ly = y1 - 6; }
    else { const my = (y1 + y2) / 2; d = `M${x1},${y1} V${my} H${x2} V${y2}`; lx = x2 + 8; ly = my + (y2 - my) / 2 + 4; anchor = 'start'; }
    const g = sv('g', { class: 'fce' + (o.dash ? ' dash' : '') });
    const col = o.c ? `var(--b${FK[o.c]})` : 'var(--muted)';
    g.append(sv('path', { d, 'marker-end': 'url(#fcarr)', style: `stroke: ${col}` }));
    if (o.l) g.append(sv('text', { x: lx, y: ly, 'text-anchor': anchor, style: `fill: ${col}` }, o.l));
    svg.append(g); edges.push({ g, a, b });
  });
  // Sơ đồ luồng bán hàng (kênh): ô không bấm mở chủ thể khác; sơ đồ của chủ thể (vd Khoản thu) thì bấm được
  const canGo = n => linkable(n.go) && (n.go !== node.id || n.gtab);  // gtab: chuyển sang tab khác của chính popup
  // Ô có hướng dẫn thao tác + tool (vd Hoàn tất phiếu quầy, Hoàn tất đơn Vendor): bấm được ở mọi sơ đồ
  const howKey = n => n.go && n.go.startsWith('how:') && hooks.howKey ? hooks.howKey(n.go.slice(4)) : null;
  const wrap = (t, n) => { const out = []; let cur = ''; (t || '').split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > n && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) out.push(cur); return out; };
  Object.values(N).forEach(n => {
    const col = `var(--b${FK[n.k] || 10})`, root = n.k === 'st' && false;
    const g = sv('g', { 'data-id': n.id, class: 'fcb' + (n.k === 'na' ? ' na' : '') + (canGo(n) || howKey(n) ? ' go' : ''), tabindex: 0, role: canGo(n) || howKey(n) ? 'button' : 'img', 'aria-label': [n.t, n.s, n.sys].filter(Boolean).join(' · ') });
    if (n.d) {
      const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
      g.append(sv('polygon', { points: `${cx},${n.y} ${n.x + n.w},${cy} ${cx},${n.y + n.h} ${n.x},${cy}`, style: `fill: color-mix(in srgb, var(--b16) 12%, var(--surface)); stroke: var(--b16)` }));
      const lines = wrap(n.t, 13);
      lines.forEach((l, i) => g.append(sv('text', { class: 'fct', x: cx, y: cy + 4 + (i - (lines.length - 1) / 2) * 13, 'text-anchor': 'middle' }, l)));
    } else {
      g.append(sv('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: n.start ? 16 : 7, class: n.end ? 'fc-end' : '', style: `fill: color-mix(in srgb, ${col} ${n.start ? 18 : 10}%, var(--surface)); stroke: ${col}` }));
      svg.append(g);
      if (n.end) g.append(sv('text', { class: 'fc-endflag', x: n.x + n.w - 6, y: n.y + 13, 'text-anchor': 'end', style: `fill: ${col}` }, '⏹'));
      if (howKey(n)) g.append(sv('text', { class: 'fc-tool', x: n.x + n.w - (n.end ? 18 : 6), y: n.y + 14, 'text-anchor': 'end' }, '🛠'));
      // Ô mở được sơ đồ con: icon ↗ ở góc dưới phải
      else if (canGo(n)) g.append(sv('text', { class: 'fc-sub', x: n.x + n.w - 6, y: n.y + n.h - 5, 'text-anchor': 'end', style: `fill: ${col}` }, '↗'));

      const maxW = n.w - 16;
      // Tiêu đề tối đa 2 dòng; mô tả dùng phần còn lại (3 dòng nếu tiêu đề 1 dòng, 2 dòng nếu tiêu đề 2 dòng)
      let tLines = 1;
      const tt = fitText(g, null, n.t, maxW - (n.end ? 14 : 0) - (howKey(n) ? 16 : 0), 2, (i) => { tLines = i + 1; return sv('text', { class: 'fct', x: n.x + 9, y: n.y + 17 + i * 14 }); });
      const sTop = n.y + 17 + tLines * 14;
      const ss = fitText(g, null, n.s, maxW, tLines > 1 ? 2 : 3, (i) => sv('text', { class: 'fcs', x: n.x + 9, y: sTop + i * 12 }));
      const sy = n.sys ? fitText(g, sv('text', { class: 'fcy', x: n.x + 9, y: n.y + n.h - 7, style: `fill: ${col}` }), '◉ ' + n.sys, maxW, 1) : false;
      if (tt || ss || sy) g.append(sv('title', null, [n.t, n.s, n.sys].filter(Boolean).join(' · ')));
    }
    const on = v => edges.forEach(e => { if (e.a === n.id || e.b === n.id) e.g.classList.toggle('on', v); });
    g.addEventListener('mouseenter', () => on(true)); g.addEventListener('mouseleave', () => on(false));
    g.addEventListener('focus', () => on(true)); g.addEventListener('blur', () => on(false));
    if (canGo(n)) {
      g.addEventListener('click', () => hooks.go(n.go, n.gtab));
      g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); hooks.go(n.go, n.gtab); } });
    } else if (howKey(n)) {
      const k = howKey(n);
      g.addEventListener('click', () => hooks.how(k));
      g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); hooks.how(k); } });
      g.append(sv('title', null, 'Bấm để xem cách thao tác'));
    }
    svg.append(g);
  });
}

/* Chú giải dưới phần mô tả popup: hình dạng ô và kiểu đường có trong sơ đồ đang xem */
function drawLegend(def, ES, hasSub) {
  const box = document.getElementById('fcmLegend'); if (!box) return;
  box.replaceChildren();
  const ic = (svgInner, w = 26) => { const x = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); x.setAttribute('viewBox', `0 0 ${w} 16`); x.setAttribute('width', w); x.setAttribute('height', 16); x.innerHTML = svgInner; return x; };
  const item = (icon, label) => { const s = el('span', 'lg-it'); s.append(icon, el('span', null, label)); box.append(s); };
  item(ic('<rect x="1" y="2" width="24" height="12" rx="6" class="lg-start"/>'), 'Bắt đầu');
  item(ic('<rect x="1" y="2" width="24" height="12" rx="2.5" class="lg-box"/>'), 'Bước');
  if (def.nodes.some(n => n[6] === 'd')) item(ic('<polygon points="13,1 25,8 13,15 1,8" class="lg-dia"/>'), 'Quyết định');
  item(ic('<rect x="1.5" y="2.5" width="23" height="11" rx="2.5" class="lg-end"/>'), 'Kết thúc ⏹');
  item(ic('<path d="M1,8 H21" class="lg-line"/><path d="M19,4 L25,8 L19,12 z" class="lg-arr"/>'), 'Luồng xử lý');
  // Nét đứt có 3 nghĩa: tín hiệu (màu hóa đơn) · nhánh dừng / không thành công (xám) · nhánh phụ có điều kiện (màu khác)
  const dashSig = e => e.o.dash && e.o.c === 'inv', dashStop = e => e.o.dash && e.o.c === 'na';
  if (ES.some(dashSig)) item(ic('<path d="M1,8 H21" class="lg-line lg-dash"/><path d="M19,4 L25,8 L19,12 z" class="lg-arr lg-sig"/>'), '⚡ Tín hiệu, sự kiện (vd tín hiệu xuất hóa đơn)');
  if (ES.some(dashStop)) item(ic('<path d="M1,8 H21" class="lg-line lg-dash"/><path d="M19,4 L25,8 L19,12 z" class="lg-arr"/>'), 'Nhánh dừng / không thành công');
  if (ES.some(e => e.o.dash && !dashSig(e) && !dashStop(e))) item(ic('<path d="M1,8 H21" class="lg-line lg-dash"/><path d="M19,4 L25,8 L19,12 z" class="lg-arr"/>'), 'Nhánh phụ, có điều kiện');
  if (ES.some(e => e.o.mx)) item(ic('<path d="M1,3 H12 V8 H21 M1,13 H12 V8" class="lg-line"/><path d="M19,4 L25,8 L19,12 z" class="lg-arr"/>'), 'Gom về 1 bước');
  // Ô nét đứt: kết thúc không thành công / dừng, hoặc chưa có thông tin
  const naStop = n => n[6] === 'na' && /không thành công|Hủy|dừng|NOT OK/i.test(n[3] + ' ' + n[4]);
  if (def.nodes.some(naStop)) item(ic('<rect x="1" y="2" width="24" height="12" rx="2.5" class="lg-box lg-na"/>'), 'Kết thúc không thành công / dừng');
  if (def.nodes.some(n => n[6] === 'na' && !naStop(n))) item(ic('<rect x="1" y="2" width="24" height="12" rx="2.5" class="lg-box lg-na"/>'), 'Chưa có thông tin');
  item(el('span', 'lg-sys', '◉'), 'Hệ thống / tool thực hiện');
  if (hasSub) item(el('span', 'lg-sub', '↗'), 'Bấm để mở sơ đồ con');
  if (def.notes && def.notes.length) item(ic('<rect x="1" y="2" width="24" height="12" rx="4" class="lg-band"/>'), 'Dải nhánh nghiệp vụ');
  box.hidden = false;
}

/* Mô tả popup: nhiều dòng "Tổng quan: … / Mục đích: … / Luồng chính: …" thì hiện từng dòng, nhãn in đậm */
function setDesc(box, text) {
  box.replaceChildren();
  const lines = String(text || '').split('\n').filter(Boolean);
  if (lines.length < 2 && !/^(Tổng quan|Mục đích|Dự án|Owner|Luồng chính):/.test(lines[0] || '')) { box.textContent = text || ''; return; }
  lines.forEach(l => {
    const m = /^(Tổng quan|Mục đích|Dự án|Owner|Luồng chính):\s*(.*)$/.exec(l), row = el('div', 'desc-row' + (m ? '' : ' desc-warn'));
    if (m) { row.append(el('b', null, m[1] + ': '), m[2]); } else row.textContent = l;
    box.append(row);
  });
}

// Markdown tối giản: tiêu đề, đoạn, danh sách (lồng theo thụt lề), bảng, trích dẫn, kẻ ngang, **đậm**, `code`, [link](…)
// link(href) do nơi gọi truyền vào: trả hàm (bấm để mở) hoặc chuỗi URL; null ⇒ chỉ hiện chữ
function mdInline(parent, text, link) {
  const re = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*([^*\s][^*]*)\*/g;
  let i = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > i) parent.append(text.slice(i, m.index));
    if (m[1] != null) { const b = el('b'); mdInline(b, m[1], link); parent.append(b); }
    else if (m[2] != null) parent.append(el('code', null, m[2]));
    else if (m[5] != null) { const i2 = el('i'); mdInline(i2, m[5], link); parent.append(i2); }
    else {
      const target = /^https?:/.test(m[4]) ? null : (link ? link(m[4]) : null);
      if (typeof target === 'function') { const a = el('a'); mdInline(a, m[3], link); a.href = '#'; a.addEventListener('click', e => { e.preventDefault(); target(); }); parent.append(a); }
      else if (typeof target === 'string') { const a = el('a'); mdInline(a, m[3], link); a.href = target; parent.append(a); }
      else if (/^https?:/.test(m[4])) { const a = el('a', null, m[3]); a.href = m[4]; a.target = '_blank'; a.rel = 'noopener'; parent.append(a); }
      else { const c = el('span'); mdInline(c, m[3], link); parent.append(c); }
    }
    i = re.lastIndex;
  }
  if (i < text.length) parent.append(text.slice(i));
}
function mdRender(src, link) {
  const box = el('div', 'doc-md');
  const L = src.replace(/\r/g, '').split('\n');
  const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
  for (let i = 0; i < L.length;) {
    const line = L[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = /^(#{1,4})\s+(.*)/.exec(line))) { const h = el('h' + m[1].length); mdInline(h, m[2], link); box.append(h); i++; continue; }
    if (/^\s*---+\s*$/.test(line)) { box.append(el('hr')); i++; continue; }
    if (/^\s*>/.test(line)) {
      const q = el('blockquote');
      while (i < L.length && /^\s*>/.test(L[i])) { const t = L[i].replace(/^\s*>\s?/, ''); if (t.trim()) { const p = el('p'); mdInline(p, t, link); q.append(p); } i++; }
      box.append(q); continue;
    }
    if (/^\s*\|/.test(line)) {
      const rows = [];
      while (i < L.length && /^\s*\|/.test(L[i])) rows.push(L[i++]);
      const wrap = el('div', 'tbl'), tb = el('table');
      const sepAt = rows.findIndex(r => /^\s*\|?\s*:?-{2,}/.test(r));
      rows.forEach((r, k) => {
        if (k === sepAt) return;
        const tr = el('tr');
        cells(r).forEach(c => { const td = el(sepAt > 0 && k < sepAt ? 'th' : 'td'); mdInline(td, c, link); tr.append(td); });
        tb.append(tr);
      });
      wrap.append(tb); box.append(wrap); continue;
    }
    if (/^\s*([-*•]|\d+\.)\s+/.test(line)) {
      const stack = [];
      while (i < L.length && /^\s*([-*•]|\d+\.)\s+/.test(L[i])) {
        const mm = /^(\s*)([-*•]|\d+\.)\s+(.*)/.exec(L[i]);
        const ind = mm[1].length, tag = /\d/.test(mm[2]) ? 'ol' : 'ul';
        while (stack.length && stack[stack.length - 1].ind > ind) stack.pop();
        if (!stack.length || stack[stack.length - 1].ind < ind) {
          const list = el(tag);
          if (stack.length) { const top = stack[stack.length - 1]; (top.list.lastElementChild || top.list).append(list); } else box.append(list);
          stack.push({ ind, list });
        }
        const li = el('li'); mdInline(li, mm[3], link); stack[stack.length - 1].list.append(li);
        i++;
      }
      continue;
    }
    const p = el('p');
    const buf = [];
    while (i < L.length && L[i].trim() && !/^(#{1,4}\s|\s*>|\s*\||\s*([-*•]|\d+\.)\s|\s*---+\s*$)/.test(L[i])) buf.push(L[i++].trim());
    mdInline(p, buf.join(' '), link); box.append(p);
  }
  return box;
}

/* Link tương đối trong tài liệu của thư mục `base` (vd 05-GIAO-LAP-DAT/01-PHIEU-THI-CONG) → khóa thư mục trong nghiep-vu/ */
function docTargetFrom(base, href) {
  const out = [];
  (base + '/' + href).split('/').forEach(p => { if (p === '..') out.pop(); else if (p && p !== '.') out.push(p); });
  return out.join('/').replace(/\/(quy-trinh-nghiep-vu\.md|so-do-chi-tiet\.html|input\/README\.md|input)$/, '');
}
