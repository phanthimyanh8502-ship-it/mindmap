# Góp ý trên mindmap lite

Ai mở `mindmap-don-hang-lite.html` cũng góp ý được, không cần đăng nhập (chỉ nhập tên):

- Nút **💬 Góp ý** nổi ở góc dưới phải: mở khung góp ý (lọc theo **Tất cả** · **Góp ý chung** · từng ô).
- Mỗi ô trên sơ đồ có huy hiệu **💬 số** ở góc dưới phải (ô chưa có góp ý: huy hiệu hiện khi rê chuột); bấm để góp ý riêng ô đó.
- Popup chi tiết có nút **💬 Góp ý** mở luồng góp ý của ô vừa bấm.

| File | Vai trò |
|---|---|
| `gop-y.js` / `gop-y.css` | Giao diện + lưu / đọc góp ý (Firestore REST, không cần SDK) |
| `firebase-config.js` | `apiKey` + `projectId`; để trống = chế độ xem thử (chỉ lưu trên trình duyệt) |
| `firestore.rules` | Luật Firestore: ai cũng đọc / thêm; không sửa, xóa qua trang |

## Bật chia sẻ góp ý (làm 1 lần, ~5 phút)

1. Vào https://console.firebase.google.com → **Add project** (tắt Google Analytics cũng được).
2. **Build › Firestore Database › Create database** → chọn vùng `asia-southeast1` → chế độ **production**.
3. Tab **Rules**: dán toàn bộ `firestore.rules` → **Publish**.
4. **Project settings (⚙) › General › Your apps › Web (`</>`)** → đăng ký app → chép `apiKey` và `projectId` vào `firebase-config.js`.
5. Commit + push, đợi GitHub Pages cập nhật (~1–10 phút).

`apiKey` web của Firebase là khóa công khai, để trong repo công khai được; quyền ghi do `firestore.rules` giới hạn.
Xóa góp ý rác: Firebase Console › Firestore › collection `gopy-lite` › xóa document.
Chống spam có sẵn: ô bẫy bot, mỗi trình duyệt gửi cách nhau ≥ 15 giây, tên ≤ 40 ký tự, nội dung ≤ 1000 ký tự.
