/* Kho góp ý dùng chung cho mindmap lite, v2 và trang quản lý gop-y/index.html.
   Lưu Firestore (REST, không cần SDK) theo window.GOPY_FIREBASE; chưa cấu hình ⇒ chế độ xem thử, lưu localStorage của trình duyệt.
   Mỗi góp ý: { id, version ('lite' | 'v2'), thread (mã ô | 'chung'), threadName (vị trí), name, text, at, status, statusBy, statusAt }. */
(function () {
  const CFG = window.GOPY_FIREBASE || {}, LIVE = !!(CFG.projectId && CFG.apiKey);
  const COL = 'gopy', LS = 'gopy-local', OLD_LS = 'gopy-lite-local';
  const BASE = LIVE ? `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(CFG.projectId)}/databases/(default)/documents` : '';
  const KEY = LIVE ? 'key=' + encodeURIComponent(CFG.apiKey) : '';
  const STATUS = { chua: 'Chưa xử lý', da: 'Đã xử lý', khong: 'Không xử lý' };
  const VERSIONS = { lite: 'Bản lite', v2: 'Bản v2' };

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
          at: t('createdAt'), status: s('status'), statusBy: s('statusBy'), statusAt: t('statusAt') };
      });
    }
    return items.map(norm).sort((a, b) => b.at - a.at);
  }

  async function add(c) {
    c.status = 'chua';
    if (!LIVE) { const all = local(); c.id = 'l' + c.at + Math.random().toString(36).slice(2, 7); all.push(Object.assign({}, c, { pending: undefined })); localStorage.setItem(LS, JSON.stringify(all)); return; }
    const r = await fetch(`${BASE}/${COL}?${KEY}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: {
        version: { stringValue: c.version }, thread: { stringValue: c.thread }, threadName: { stringValue: c.threadName },
        name: { stringValue: c.name }, text: { stringValue: c.text }, status: { stringValue: 'chua' },
        createdAt: { timestampValue: new Date(c.at).toISOString() } } })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    c.id = (await r.json()).name.split('/').pop();
  }

  // Đổi trạng thái (trang quản lý): chỉ 3 trường status / statusBy / statusAt, luật Firestore chặn sửa trường khác
  async function setStatus(id, status, by) {
    if (!STATUS[status]) throw new Error('Trạng thái không hợp lệ');
    const at = Date.now();
    if (!LIVE) {
      const all = local(), c = all.find(x => x.id === id); if (!c) throw new Error('Không tìm thấy góp ý');
      Object.assign(c, { status, statusBy: by, statusAt: at }); localStorage.setItem(LS, JSON.stringify(all)); return at;
    }
    const mask = ['status', 'statusBy', 'statusAt'].map(k => 'updateMask.fieldPaths=' + k).join('&');
    const r = await fetch(`${BASE}/${COL}/${encodeURIComponent(id)}?${KEY}&${mask}&currentDocument.exists=true`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { status: { stringValue: status }, statusBy: { stringValue: by }, statusAt: { timestampValue: new Date(at).toISOString() } } })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return at;
  }

  window.GopyStore = { LIVE, STATUS, VERSIONS, list, add, setStatus };
})();
