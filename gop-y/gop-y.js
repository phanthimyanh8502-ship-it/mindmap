/* Góp ý trên mindmap lite — ai mở trang cũng góp ý được, không cần đăng nhập (chỉ nhập tên).
   Lưu: Firestore (REST, không cần SDK) theo window.GOPY_FIREBASE; chưa cấu hình ⇒ chế độ xem thử, lưu localStorage.
   Luồng góp ý: 'chung' (cả trang) + 1 luồng / ô trên sơ đồ (mã ô = data-id). Xem gop-y/README.md. */
(function () {
  const CFG = window.GOPY_FIREBASE || {}, LIVE = !!(CFG.projectId && CFG.apiKey);
  const COL = 'gopy-lite', LS = 'gopy-lite-local', NAME_KEY = 'gopy-name', MAX = 1000, GAP = 15000;
  const BASE = LIVE ? `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(CFG.projectId)}/databases/(default)/documents` : '';
  const SVG = document.getElementById('flow');
  const NS = 'http://www.w3.org/2000/svg';
  const st = { items: [], thread: 'all', to: 'chung', loading: false, err: '', last: 0, timer: 0 };

  // ---------- Dữ liệu ----------
  const nodes = () => [...SVG.querySelectorAll('g[data-id]')].filter(g => g.querySelector('rect'));
  const nodeName = id => {
    const g = SVG.querySelector(`g[data-id="${CSS.escape(id)}"]`);
    if (!g) return null;
    const ft = g.querySelector('.ft'); return (ft && ft.textContent) || (g.getAttribute('aria-label') || id).split(':')[0];
  };
  const threadName = id => id === 'chung' ? 'Góp ý chung' : (nodeName(id) || id);

  async function load() {
    st.loading = true; st.err = ''; render();
    try {
      if (!LIVE) st.items = JSON.parse(localStorage.getItem(LS) || '[]');
      else {
        const r = await fetch(`${BASE}:runQuery?key=${encodeURIComponent(CFG.apiKey)}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ structuredQuery: { from: [{ collectionId: COL }], orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }], limit: 500 } })
        });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        st.items = (await r.json()).filter(x => x.document).map(x => {
          const f = x.document.fields || {}, s = k => (f[k] && f[k].stringValue) || '';
          return { thread: s('thread') || 'chung', threadName: s('threadName'), name: s('name'), text: s('text'), at: Date.parse((f.createdAt || {}).timestampValue) || 0 };
        });
      }
      st.items.sort((a, b) => b.at - a.at);
    } catch (e) { st.err = 'Chưa tải được góp ý (' + e.message + '). Thử lại sau ít phút.'; }
    st.loading = false; render(); pins();
  }

  async function save(c) {
    if (!LIVE) { const all = JSON.parse(localStorage.getItem(LS) || '[]'); all.push(c); localStorage.setItem(LS, JSON.stringify(all)); return; }
    const r = await fetch(`${BASE}/${COL}?key=${encodeURIComponent(CFG.apiKey)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: {
        thread: { stringValue: c.thread }, threadName: { stringValue: c.threadName },
        name: { stringValue: c.name }, text: { stringValue: c.text }, createdAt: { timestampValue: new Date(c.at).toISOString() } } })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
  }

  // ---------- Tiện ích hiển thị ----------
  const el = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const k in attrs || {}) { if (k === 'on') for (const ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); else if (attrs[k] != null) e.setAttribute(k, attrs[k]); } kids.flat().forEach(c => c != null && e.append(c)); return e; };
  const sv = (tag, attrs, txt) => { const e = document.createElementNS(NS, tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); if (txt != null) e.textContent = txt; return e; };
  const COLORS = ['#1f5fbf', '#0e7490', '#9d4ea8', '#3f8a82', '#c0703c', '#b5577f', '#4f8a5b', '#7b68b8', '#a8862f', '#b55050'];
  const color = s => COLORS[[...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % COLORS.length];
  const initials = s => s.trim().split(/\s+/).slice(-2).map(w => w[0]).join('').toUpperCase() || '?';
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
  const txtIn = el('textarea', { maxlength: MAX, placeholder: 'Viết góp ý… (Ctrl + Enter để gửi)', 'aria-label': 'Nội dung góp ý' });
  const hp = el('input', { class: 'gy-hp', type: 'text', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });   // bẫy bot
  const cnt = el('span', { class: 'gy-count' });
  const send = el('button', { class: 'gy-send', type: 'submit' }, 'Gửi');
  const form = el('form', { class: 'gy-form' }, toEl, nameIn, txtIn, hp, el('div', { class: 'gy-row' }, cnt, send));
  const panel = el('aside', { class: 'gy-panel', role: 'dialog', 'aria-label': 'Góp ý', 'aria-hidden': 'true' },
    el('div', { class: 'gy-hd' },
      el('div', null, el('h2', null, 'Góp ý'), el('p', null, 'Ai mở trang cũng xem và góp ý được. Bấm 💬 trên từng ô để góp ý riêng ô đó.')),
      el('button', { class: 'gy-x', type: 'button', 'aria-label': 'Đóng góp ý', on: { click: close } }, '✕')),
    LIVE ? null : el('p', { class: 'gy-mode' }, '⚠ Chế độ xem thử: góp ý chỉ lưu trên trình duyệt này, người khác chưa thấy. Cấu hình Firebase để bật chia sẻ.'),
    filterEl, listEl, form);
  document.body.append(fab, panel);

  nameIn.value = localStorage.getItem(NAME_KEY) || '';
  const sync = () => { cnt.textContent = txtIn.value.length + ' / ' + MAX; send.disabled = !nameIn.value.trim() || !txtIn.value.trim(); };
  nameIn.addEventListener('input', sync); txtIn.addEventListener('input', sync);
  txtIn.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('gy-open') && document.getElementById('fcModal').hidden) close(); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (hp.value) return;
    const name = nameIn.value.trim().slice(0, 40), text = txtIn.value.trim().slice(0, MAX);
    if (!name || !text) return;
    if (Date.now() - st.last < GAP) { st.err = 'Bạn gửi hơi nhanh, đợi vài giây rồi gửi tiếp nhé.'; render(); return; }
    const c = { thread: st.to, threadName: threadName(st.to), name, text, at: Date.now(), pending: true };
    localStorage.setItem(NAME_KEY, name);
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
      el('span', { class: 'gy-av', style: '--c:' + color(c.name), 'aria-hidden': 'true' }, initials(c.name)),
      el('div', null,
        el('div', { class: 'gy-meta' }, el('strong', null, c.name), el('time', { datetime: new Date(c.at).toISOString(), title: new Date(c.at).toLocaleString('vi-VN') }, c.pending ? 'đang gửi…' : ago(c.at)),
          st.thread === 'all' ? el('button', { class: 'gy-tag', type: 'button', on: { click: () => pick(c.thread) } }, threadName(c.thread) || c.threadName) : null),
        el('p', { class: 'gy-txt' }, c.text),
        el('button', { class: 'gy-reply', type: 'button', on: { click: () => { st.to = c.thread; render(); txtIn.value = '@' + c.name + ' ' + txtIn.value; sync(); txtIn.focus(); } } }, 'Trả lời')))));
    listEl.replaceChildren(...body);
    sync();
  }

  function pick(id) { st.thread = id; st.to = id === 'all' ? 'chung' : id; render(); pins(); listEl.scrollTop = 0; }
  function open(id) {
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
      const x = +r.getAttribute('x') + +r.getAttribute('width') - w - 6, y = +r.getAttribute('y') + +r.getAttribute('height') - h - 5;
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

  // ---------- Nút "💬 Góp ý ô này" trong popup chi tiết ----------
  let lastId = '';
  SVG.addEventListener('click', e => { const g = e.target.closest('g[data-id]'); if (g) lastId = g.dataset.id; }, true);
  const head = document.querySelector('#fcModal .fcm-head');
  if (head) {
    const b = el('button', { class: 'btn gy-head-btn', type: 'button', on: { click: () => open(lastId || 'chung') } }, '💬 Góp ý');
    head.insertBefore(b, document.getElementById('fcmClose'));
  }

  load();
})();
