/* Kho góp ý dùng chung cho mindmap lite, v2 và trang quản lý gop-y/index.html.
   Lưu Firestore (REST, không cần SDK) theo window.GOPY_FIREBASE; chưa cấu hình ⇒ chế độ xem thử, lưu localStorage của trình duyệt.
   Mỗi góp ý: { id, version ('lite' | 'v2'), thread (mã ô | 'chung'), threadName (vị trí), name, email (không bắt buộc, chỉ hiện ở trang tổng hợp), text, at, status, statusBy, statusAt, statusNote }.
   statusNote = lý do không xử lý (bắt buộc khi status = 'khong'). Hiển thị trên mindmap: xem visible().
   Sửa / xóa (QC 11/12/2026): chỉ người góp ý, trên trình duyệt đã gửi. Mỗi trình duyệt có 1 tài khoản ẩn danh Firebase
   (Anonymous sign-in, REST Identity Toolkit); góp ý lưu uid, luật Firestore chỉ cho uid đó sửa (khi còn Chưa xử lý) / xóa.
   Chưa bật Anonymous sign-in ⇒ vẫn gửi được, chỉ không có nút sửa / xóa. */
(function () {
  const CFG = window.GOPY_FIREBASE || {}, LIVE = !!(CFG.projectId && CFG.apiKey);
  const COL = 'gopy', LS = 'gopy-local', OLD_LS = 'gopy-lite-local';
  const BASE = LIVE ? `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(CFG.projectId)}/databases/(default)/documents` : '';
  const KEY = LIVE ? 'key=' + encodeURIComponent(CFG.apiKey) : '';
  const STATUS = { chua: 'Chưa xử lý', da: 'Đã xử lý', khong: 'Không xử lý' };
  const VERSIONS = { lite: 'Bản lite', v2: 'Bản v2' };
  const AUTH_LS = 'gopy-auth';
  let authFail = false;

  // ---------- Tài khoản ẩn danh của trình duyệt (để sửa / xóa góp ý của chính mình) ----------
  const readAuth = () => { try { return JSON.parse(localStorage.getItem(AUTH_LS) || 'null'); } catch (e) { return null; } };
  const myUid = () => LIVE ? ((readAuth() || {}).uid || '') : 'local';
  async function token() {
    if (!LIVE || authFail) return '';
    let a = readAuth(), j = null;
    if (a && a.exp > Date.now() + 60000) return a.idToken;
    try {
      if (a && a.refreshToken) {
        const r = await fetch(`https://securetoken.googleapis.com/v1/token?${KEY}`, { method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.refreshToken) });
        if (r.ok) { j = await r.json(); a = { uid: j.user_id, idToken: j.id_token, refreshToken: j.refresh_token, exp: Date.now() + j.expires_in * 1000 }; }
      }
      if (!j) {
        const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?${KEY}`, { method: 'POST',
          headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }) });
        if (!r.ok) { authFail = true; return ''; }
        j = await r.json(); a = { uid: j.localId, idToken: j.idToken, refreshToken: j.refreshToken, exp: Date.now() + j.expiresIn * 1000 };
      }
      localStorage.setItem(AUTH_LS, JSON.stringify(a)); return a.idToken;
    } catch (e) { return ''; }
  }
  const headers = async () => { const t = await token(); return Object.assign({ 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}); };

  const KEEP_DAYS = 7, KEEP = KEEP_DAYS * 86400000;
  // Trên mindmap (QC 11/12/2026): Chưa xử lý ⇒ hiện; Đã xử lý ⇒ ẩn; Không xử lý ⇒ hiện kèm lý do 7 ngày kể từ lúc cập nhật rồi ẩn
  const hideAt = c => c.status === 'da' ? c.statusAt || c.at : c.status === 'khong' ? (c.statusAt || c.at) + KEEP : 0;
  const visible = (c, now) => c.status === 'chua' || (c.status === 'khong' && (now || Date.now()) < hideAt(c));

  // Chế độ xem thử: đọc / ghi localStorage (chuyển luôn góp ý xem thử cũ của lite sang kho mới)
  function local() {
    let all = JSON.parse(localStorage.getItem(LS) || '[]');
    const old = JSON.parse(localStorage.getItem(OLD_LS) || 'null');
    if (old) {
      all = all.concat(old.map(c => Object.assign({ version: 'lite' }, c)));
      localStorage.setItem(LS, JSON.stringify(all)); localStorage.removeItem(OLD_LS);
    }
    let changed = false;
    all.forEach(c => { if (!c.id) { c.id = 'l' + c.at + Math.random().toString(36).slice(2, 7); changed = true; } });
    if (changed) localStorage.setItem(LS, JSON.stringify(all));
    return all;
  }

  const norm = c => Object.assign(c, { version: c.version || 'lite', thread: c.thread || 'chung', status: STATUS[c.status] ? c.status : 'chua' });

  async function list() {
    let items;
    if (!LIVE) items = local();
    else {
      const r = await fetch(`${BASE}:runQuery?${KEY}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ structuredQuery: { from: [{ collectionId: COL }], orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }], limit: 1000 } })
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      items = (await r.json()).filter(x => x.document).map(x => {
        const f = x.document.fields || {}, s = k => (f[k] && f[k].stringValue) || '', t = k => Date.parse((f[k] || {}).timestampValue) || 0;
        return { id: x.document.name.split('/').pop(), version: s('version'), thread: s('thread'), threadName: s('threadName'), name: s('name'), text: s('text'),
          at: t('createdAt'), status: s('status'), statusBy: s('statusBy'), statusAt: t('statusAt'), statusNote: s('statusNote'), email: s('email'), uid: s('uid'), editedAt: t('editedAt') };
      });
    }
    return items.map(norm).sort((a, b) => b.at - a.at);
  }

  async function add(c) {
    c.status = 'chua';
    if (!LIVE) { const all = local(); c.id = 'l' + c.at + Math.random().toString(36).slice(2, 7); c.uid = 'local'; all.push(Object.assign({}, c, { pending: undefined })); localStorage.setItem(LS, JSON.stringify(all)); return; }
    const h = await headers();
    c.uid = h.Authorization ? myUid() : '';
    const r = await fetch(`${BASE}/${COL}?${KEY}`, {
      method: 'POST', headers: h,
      body: JSON.stringify({ fields: {
        version: { stringValue: c.version }, thread: { stringValue: c.thread }, threadName: { stringValue: c.threadName },
        name: { stringValue: c.name }, text: { stringValue: c.text }, status: { stringValue: 'chua' },
        ...(c.email ? { email: { stringValue: c.email } } : {}),
        ...(c.uid ? { uid: { stringValue: c.uid } } : {}),
        createdAt: { timestampValue: new Date(c.at).toISOString() } } })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    c.id = (await r.json()).name.split('/').pop();
  }

  // Đổi trạng thái (trang quản lý): chỉ 4 trường status / statusBy / statusAt / statusNote, luật Firestore chặn sửa trường khác
  async function setStatus(id, status, by, note) {
    if (!STATUS[status]) throw new Error('Trạng thái không hợp lệ');
    note = status === 'khong' ? String(note || '').trim().slice(0, 500) : '';
    if (status === 'khong' && !note) throw new Error('Cần nhập lý do không xử lý');
    const at = Date.now();
    if (!LIVE) {
      const all = local(), c = all.find(x => x.id === id); if (!c) throw new Error('Không tìm thấy góp ý');
      Object.assign(c, { status, statusBy: by, statusAt: at, statusNote: note }); localStorage.setItem(LS, JSON.stringify(all)); return at;
    }
    const mask = ['status', 'statusBy', 'statusAt', 'statusNote'].map(k => 'updateMask.fieldPaths=' + k).join('&');
    const r = await fetch(`${BASE}/${COL}/${encodeURIComponent(id)}?${KEY}&${mask}&currentDocument.exists=true`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { status: { stringValue: status }, statusBy: { stringValue: by }, statusAt: { timestampValue: new Date(at).toISOString() }, statusNote: { stringValue: note } } })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return at;
  }

  // Người góp ý sửa nội dung (chỉ khi còn Chưa xử lý) / xóa góp ý của mình; luật Firestore kiểm uid
  async function edit(id, text) {
    const at = Date.now();
    if (!LIVE) { const all = local(), c = all.find(x => x.id === id); if (!c) throw new Error('Không tìm thấy góp ý'); Object.assign(c, { text, editedAt: at }); localStorage.setItem(LS, JSON.stringify(all)); return at; }
    const mask = ['text', 'editedAt'].map(k => 'updateMask.fieldPaths=' + k).join('&');
    const r = await fetch(`${BASE}/${COL}/${encodeURIComponent(id)}?${KEY}&${mask}&currentDocument.exists=true`, {
      method: 'PATCH', headers: await headers(),
      body: JSON.stringify({ fields: { text: { stringValue: text }, editedAt: { timestampValue: new Date(at).toISOString() } } })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return at;
  }
  async function remove(id) {
    if (!LIVE) { localStorage.setItem(LS, JSON.stringify(local().filter(x => x.id !== id))); return; }
    const r = await fetch(`${BASE}/${COL}/${encodeURIComponent(id)}?${KEY}`, { method: 'DELETE', headers: await headers() });
    if (!r.ok) throw new Error('HTTP ' + r.status);
  }
  const mine = c => !!c.uid && c.uid === myUid();

  window.GopyStore = { LIVE, STATUS, VERSIONS, KEEP_DAYS, hideAt, visible, list, add, setStatus, edit, remove, mine, token };
})();
