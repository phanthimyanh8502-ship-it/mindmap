/* Góp ý trên mindmap (lite + v2) — ai mở trang cũng góp ý được, không cần đăng nhập (chỉ nhập tên).
   Lưu qua gop-y/kho.js (Firestore; chưa cấu hình ⇒ chế độ xem thử, lưu localStorage). Phiên bản trang = data-version của thẻ script.
   Luồng góp ý: 'chung' (cả trang) + 1 luồng / ô trên sơ đồ (mã ô = data-id). Khung chỉ hiện góp ý của phiên bản đang mở;
   xem tất cả + đổi trạng thái ở trang gop-y/index.html. Xem gop-y/README.md.
   QC 11/12/2026: trên mindmap ẩn tên người góp ý (tên chỉ hiện ở trang tổng hợp); góp ý Đã xử lý ẩn; Không xử lý hiện kèm lý do 7 ngày rồi ẩn (S.visible). */
(function () {
  const S = window.GopyStore, LIVE = S.LIVE;
  const VER = (document.currentScript && document.currentScript.dataset.version) || 'lite';
  const NAME_KEY = 'gopy-name', EMAIL_KEY = 'gopy-email', MAX = 1000, GAP = 15000;
  const SVG = document.getElementById('flow');
  const NS = 'http://www.w3.org/2000/svg';
  const st = { items: [], thread: 'all', to: 'chung', loading: false, err: '', last: 0, timer: 0, editId: '', editText: '' };

  // ---------- Dữ liệu ----------
  const nodes = () => [...SVG.querySelectorAll('g[data-id]')].filter(g => g.querySelector('rect'));
  const nodeName = id => {
    const g = SVG.querySelector(`g[data-id="${CSS.escape(id)}"]`);
    if (!g) return null;
    const ft = g.querySelector('.ft'); return (ft && ft.textContent) || (g.getAttribute('aria-label') || id).split(':')[0];
  };
  // Luồng không phải ô trên sơ đồ (vd bước demo, mã demo:…): tên do nơi mở khung đặt (gopy.open) hoặc lấy từ góp ý đã lưu
  const names = {};
  const threadName = id => id === 'chung' ? 'Góp ý chung'
    : (names[id] || nodeName(id) || ((st.items.find(c => c.thread === id) || {}).threadName) || id);

  async function load() {
    st.loading = true; st.err = ''; render();
    try {
      const now = Date.now();
      st.items = (await S.list()).filter(c => c.version === VER && S.visible(c, now));
    } catch (e) { st.err = 'Chưa tải được góp ý (' + e.message + '). Thử lại sau ít phút.'; }
    st.loading = false; render(); pins();
  }

  const save = c => S.add(c);

  // ---------- Tiện ích hiển thị ----------
  const el = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const k in attrs || {}) { if (k === 'on') for (const ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); else if (attrs[k] != null) e.setAttribute(k, attrs[k]); } kids.flat().forEach(c => c != null && e.append(c)); return e; };
  const sv = (tag, attrs, txt) => { const e = document.createElementNS(NS, tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); if (txt != null) e.textContent = txt; return e; };
  const ago = t => {
    const s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 60) return 'vừa xong'; if (s < 3600) return Math.floor(s / 60) + ' phút trước';
    if (s < 86400) return Math.floor(s / 3600) + ' giờ trước'; if (s < 7 * 86400) return Math.floor(s / 86400) + ' ngày trước';
    return new Date(t).toLocaleDateString('vi-VN');
  };
  const counts = () => st.items.reduce((m, c) => (m[c.thread] = (m[c.thread] || 0) + 1, m), {});

  // ---------- Nút nổi + khung ----------
  const fab = el('button', { class: 'gy-fab', type: 'button', 'aria-haspopup': 'dialog', on: { click: () => open('all') } },
    el('span', { 'aria-hidden': 'true' }, '💬'), el('span', { class: 'gy-l' }, 'Góp ý'), el('span', { class: 'gy-n' }, '0'));
  const listEl = el('div', { class: 'gy-list', 'aria-live': 'polite' });
  const filterEl = el('div', { class: 'gy-filter', role: 'toolbar', 'aria-label': 'Lọc theo ô' });
  const toEl = el('div', { class: 'gy-to' });
  const nameIn = el('input', { type: 'text', maxlength: 40, placeholder: 'Tên của bạn (bắt buộc)', autocomplete: 'name', 'aria-label': 'Tên của bạn' });
  // Email không bắt buộc: không hiện trên mindmap, chỉ hiện ở trang tổng hợp gop-y/index.html
  const mailIn = el('input', { type: 'email', maxlength: 100, placeholder: 'Email (không bắt buộc, không hiện trên mindmap)', autocomplete: 'email', 'aria-label': 'Email của bạn (không bắt buộc)' });
  const txtIn = el('textarea', { maxlength: MAX, placeholder: 'Viết góp ý… (Ctrl + Enter để gửi)', 'aria-label': 'Nội dung góp ý' });
  const hp = el('input', { class: 'gy-hp', type: 'text', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });   // bẫy bot
  const cnt = el('span', { class: 'gy-count' });
  const send = el('button', { class: 'gy-send', type: 'submit' }, 'Gửi');
  const form = el('form', { class: 'gy-form' }, toEl, nameIn, mailIn, txtIn, hp, el('div', { class: 'gy-row' }, cnt, send));
  const panel = el('aside', { class: 'gy-panel', role: 'dialog', 'aria-label': 'Góp ý', 'aria-hidden': 'true' },
    el('div', { class: 'gy-hd' },
      el('div', null, el('h2', null, 'Góp ý'), el('p', null, 'Ai mở trang cũng xem và góp ý được. Bấm 💬 trên từng ô để góp ý riêng ô đó. Tên người góp ý được ẩn; góp ý đã xử lý tự ẩn. Góp ý bạn gửi từ trình duyệt này sửa / xóa được.')),
      el('button', { class: 'gy-x', type: 'button', 'aria-label': 'Đóng góp ý', on: { click: close } }, '✕')),
    LIVE ? null : el('p', { class: 'gy-mode' }, '⚠ Chế độ xem thử: góp ý chỉ lưu trên trình duyệt này, người khác chưa thấy. Cấu hình Firebase để bật chia sẻ.'),
    filterEl, listEl, form);
  document.body.append(fab, panel);

  nameIn.value = localStorage.getItem(NAME_KEY) || '';
  mailIn.value = localStorage.getItem(EMAIL_KEY) || '';
  const sync = () => { cnt.textContent = txtIn.value.length + ' / ' + MAX; send.disabled = !nameIn.value.trim() || !txtIn.value.trim() || !mailIn.checkValidity(); };
  nameIn.addEventListener('input', sync); mailIn.addEventListener('input', sync); txtIn.addEventListener('input', sync);
  txtIn.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('gy-open') && document.getElementById('fcModal').hidden) close(); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (hp.value) return;
    const name = nameIn.value.trim().slice(0, 40), text = txtIn.value.trim().slice(0, MAX);
    if (!name || !text) return;
    if (Date.now() - st.last < GAP) { st.err = 'Bạn gửi hơi nhanh, đợi vài giây rồi gửi tiếp nhé.'; render(); return; }
    const email = mailIn.value.trim().slice(0, 100);
    if (email && !mailIn.checkValidity()) { st.err = 'Email chưa đúng định dạng (vd ten@fpt.com) hoặc để trống.'; render(); return; }
    const c = { version: VER, thread: st.to, threadName: threadName(st.to), name, email, text, at: Date.now(), pending: true };
    localStorage.setItem(NAME_KEY, name); localStorage.setItem(EMAIL_KEY, email);
    st.items.unshift(c); txtIn.value = ''; sync(); st.err = ''; render(); pins();
    send.disabled = true;
    try { await save(c); delete c.pending; st.last = Date.now(); }
    catch (er) { st.items.splice(st.items.indexOf(c), 1); txtIn.value = text; st.err = 'Chưa gửi được (' + er.message + '). Nội dung vẫn còn trong ô, bấm Gửi lại.'; }
    sync(); render(); pins();
  });

  function render() {
    const n = counts(), total = st.items.length;
    fab.querySelector('.gy-n').textContent = total;
    // Thanh lọc: Tất cả · Chung · các ô đã có góp ý · ô đang chọn
    const ids = ['chung', ...Object.keys(n).filter(k => k !== 'chung').sort((a, b) => n[b] - n[a])];
    if (st.thread !== 'all' && !ids.includes(st.thread)) ids.push(st.thread);
    filterEl.replaceChildren(...[['all', 'Tất cả', total], ...ids.map(id => [id, threadName(id), n[id] || 0])].map(([id, label, k]) =>
      el('button', { class: 'gy-chip', type: 'button', 'aria-pressed': String(st.thread === id), on: { click: () => pick(id) } }, label, el('b', null, String(k)))));
    toEl.replaceChildren('Góp ý vào: ', el('b', null, threadName(st.to)));
    const shown = st.thread === 'all' ? st.items : st.items.filter(c => c.thread === st.thread);
    const body = [];
    if (st.err) body.push(el('p', { class: 'gy-err', role: 'alert' }, st.err));
    if (st.loading && !st.items.length) body.push(el('p', { class: 'gy-empty' }, 'Đang tải góp ý…'));
    else if (!shown.length) body.push(el('p', { class: 'gy-empty' }, el('span', { class: 'gy-ico', 'aria-hidden': 'true' }, '💬'),
      st.thread === 'all' ? 'Chưa có góp ý nào. Hãy là người đầu tiên!' : 'Chưa có góp ý cho “' + threadName(st.thread) + '”.'));
    shown.forEach(c => body.push(el('article', { class: 'gy-item' + (c.pending ? ' pending' : '') },
      el('span', { class: 'gy-av', 'aria-hidden': 'true' }, '👤'),
      el('div', null,
        el('div', { class: 'gy-meta' }, el('strong', null, c.pending || S.mine(c) ? 'Bạn' : 'Người góp ý'), el('time', { datetime: new Date(c.at).toISOString(), title: new Date(c.at).toLocaleString('vi-VN') }, c.pending ? 'đang gửi…' : ago(c.at) + ' · ' + new Date(c.at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })),
          st.thread === 'all' ? el('button', { class: 'gy-tag', type: 'button', on: { click: () => pick(c.thread) } }, threadName(c.thread) || c.threadName) : null,
          c.pending ? null : el('span', { class: 'gy-st gy-st-' + c.status }, S.STATUS[c.status])),
        st.editId === c.id ? editBox(c) : el('p', { class: 'gy-txt' }, c.text, c.editedAt ? el('span', { class: 'gy-edited', title: new Date(c.editedAt).toLocaleString('vi-VN') }, ' (đã sửa)') : null),
        c.status === 'khong' ? el('p', { class: 'gy-why' }, el('b', null, 'Lý do không sửa: '), c.statusNote || '—',
          el('span', null, ' · ẩn sau ' + new Date(S.hideAt(c)).toLocaleDateString('vi-VN'))) : null,
        st.editId === c.id ? null : el('div', { class: 'gy-acts' },
          el('button', { class: 'gy-reply', type: 'button', on: { click: () => { st.to = c.thread; render(); sync(); txtIn.focus(); } } }, 'Trả lời'),
          // Sửa / xóa: chỉ góp ý do trình duyệt này gửi; sửa khi còn Chưa xử lý
          S.mine(c) && !c.pending && c.status === 'chua' ? el('button', { class: 'gy-reply', type: 'button', on: { click: () => { st.editId = c.id; st.editText = c.text; render(); } } }, 'Sửa') : null,
          S.mine(c) && !c.pending ? el('button', { class: 'gy-reply gy-del', type: 'button', on: { click: () => del(c) } }, 'Xóa') : null)))));
    listEl.replaceChildren(...body);
    sync();
    document.dispatchEvent(new CustomEvent('gopy:change'));   // demo.js cập nhật số góp ý của bước đang xem
  }

  // Ô sửa nội dung ngay trong góp ý (giữ bản nháp khi khung tự tải lại)
  function editBox(c) {
    const ta = el('textarea', { class: 'gy-edit', maxlength: MAX, 'aria-label': 'Sửa nội dung góp ý' });
    ta.value = st.editText;
    const ok = el('button', { class: 'gy-send', type: 'button' }, 'Lưu'), no = el('button', { class: 'gy-reply', type: 'button' }, 'Hủy');
    const busy = v => { ok.disabled = no.disabled = ta.disabled = v; };
    ta.addEventListener('input', () => { st.editText = ta.value; ok.disabled = !ta.value.trim(); });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ok.click(); } if (e.key === 'Escape') { e.stopPropagation(); no.click(); } });
    no.addEventListener('click', () => { st.editId = ''; render(); });
    ok.addEventListener('click', async () => {
      const text = ta.value.trim().slice(0, MAX); if (!text) return;
      if (text === c.text) { st.editId = ''; render(); return; }
      busy(true);
      try { c.editedAt = await S.edit(c.id, text); c.text = text; st.editId = ''; st.err = ''; }
      catch (er) { st.err = 'Chưa sửa được (' + er.message + '). Góp ý đã được xử lý thì không sửa được nữa.'; busy(false); }
      render();
    });
    setTimeout(() => { if (document.activeElement !== ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } });
    return el('div', { class: 'gy-editbox' }, ta, el('div', { class: 'gy-row' }, no, ok));
  }
  async function del(c) {
    if (!confirm('Xóa góp ý này? Xóa xong không khôi phục được.')) return;
    try { await S.remove(c.id); st.items.splice(st.items.indexOf(c), 1); st.err = ''; }
    catch (er) { st.err = 'Chưa xóa được (' + er.message + ').'; }
    render(); pins();
  }

  function pick(id) { st.thread = id; st.to = id === 'all' ? 'chung' : id; render(); pins(); listEl.scrollTop = 0; }
  function open(id, name) {
    if (name && id) names[id] = name;
    document.body.classList.add('gy-open'); panel.setAttribute('aria-hidden', 'false');
    pick(id || 'all'); load();
    clearInterval(st.timer); if (LIVE) st.timer = setInterval(load, 30000);
    setTimeout(() => (nameIn.value ? txtIn : nameIn).focus(), 230);
  }
  function close() {
    document.body.classList.remove('gy-open'); panel.setAttribute('aria-hidden', 'true');
    clearInterval(st.timer); st.thread = 'all'; pins(); fab.focus();
  }

  // ---------- Huy hiệu 💬 trên từng ô ----------
  function pins() {
    const n = counts(), cur = document.body.classList.contains('gy-open') ? st.thread : '';
    nodes().forEach(g => {
      const id = g.dataset.id, r = g.querySelector('rect.bx') || g.querySelector('rect'); if (!r) return;
      let p = g.querySelector(':scope > .gy-pin');
      const k = n[id] || 0, label = k ? '💬 ' + k : '💬', w = k ? 32 + String(k).length * 6 : 26, h = 17;
      let x = +r.getAttribute('x') + +r.getAttribute('width') - w - 6, y = +r.getAttribute('y') + +r.getAttribute('height') - h - 5;
      // Ô kênh có nút ▶ Demo (góc trên phải, demo.js): huy hiệu nằm cùng hàng, ngay bên trái nút Demo để không đè nhau
      // (lite ẩn nút Demo của vài kênh bằng CSS: nút ẩn thì huy hiệu giữ chỗ cũ ở góc dưới phải)
      const dbtn = g.querySelector(':scope > .gd-btn'), db = dbtn && getComputedStyle(dbtn).display !== 'none' && dbtn.querySelector('rect');
      if (db) { x = +db.getAttribute('x') - w - 4; y = +db.getAttribute('y'); }
      if (!p) {
        p = sv('g', { class: 'gy-pin', tabindex: 0, role: 'button' });
        p.append(sv('rect', { rx: h / 2, height: h }), sv('text', { 'text-anchor': 'middle' }));
        const go = e => { e.stopPropagation(); e.preventDefault(); open(id); };
        p.addEventListener('click', go);
        p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(e); });
        g.append(p);
      }
      p.setAttribute('class', 'gy-pin' + (k ? ' has' : ' empty') + (cur === id ? ' cur' : ''));
      p.setAttribute('aria-label', 'Góp ý về ' + threadName(id) + (k ? ' (' + k + ')' : ''));
      const rc = p.querySelector('rect'), tx = p.querySelector('text');
      rc.setAttribute('x', x); rc.setAttribute('y', y); rc.setAttribute('width', w);
      tx.setAttribute('x', x + w / 2); tx.setAttribute('y', y + 12.5); tx.textContent = label;
    });
  }
  // Trang vẽ lại sơ đồ (sau khi tải font) ⇒ gắn lại huy hiệu
  new MutationObserver(() => { if (SVG.querySelector('g[data-id]') && !SVG.querySelector('.gy-pin')) pins(); }).observe(SVG, { childList: true });
  document.addEventListener('gd:buttons', pins);   // demo.js vừa gắn nút ▶ Demo ⇒ xếp lại huy hiệu

  // ---------- Nút "💬 Góp ý ô này" trong popup chi tiết ----------
  let lastId = '';
  SVG.addEventListener('click', e => { const g = e.target.closest('g[data-id]'); if (g) lastId = g.dataset.id; }, true);
  const head = document.querySelector('#fcModal .fcm-head');
  if (head) {
    const b = el('button', { class: 'btn gy-head-btn', type: 'button', on: { click: () => open(lastId || 'chung') } }, '💬 Góp ý');
    head.insertBefore(b, document.getElementById('fcmClose'));
  }

  // Cho trang khác gọi (demo.js: nút 💬 Góp ý trong khung hướng dẫn demo)
  window.gopy = { open: (id, name) => open(id, name), count: id => counts()[id] || 0 };
  document.dispatchEvent(new CustomEvent('gopy:change'));

  load();
})();
