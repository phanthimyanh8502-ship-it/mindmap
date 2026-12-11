# Góp ý trên mindmap (lite + v2)

Ai mở `mindmap-don-hang-lite.html` hoặc `mindmap-don-hang-v2.html` cũng góp ý được, không cần đăng nhập (nhập tên, email không bắt buộc):

- Nút **💬 Góp ý** nổi ở góc dưới phải: mở khung góp ý (lọc theo **Tất cả** · **Góp ý chung** · từng ô). Khung chỉ hiện góp ý của bản đang mở, mỗi góp ý có nhãn trạng thái.
- Mỗi ô trên sơ đồ có huy hiệu **💬 số** ở góc dưới phải (ô chưa có góp ý: huy hiệu hiện khi rê chuột); bấm để góp ý riêng ô đó.
- Popup chi tiết có nút **💬 Góp ý** mở luồng góp ý của ô vừa bấm.
- Trên mindmap (QC 11/12/2026): **ẩn tên và email** người góp ý (hiện "Người góp ý"); góp ý **Đã xử lý** tự ẩn; góp ý **Không xử lý** hiện kèm **lý do không sửa** trong 7 ngày kể từ lúc cập nhật, sau đó ẩn. Số 💬 trên ô chỉ đếm góp ý đang hiện.
- **Sửa / Xóa** (QC 11/12/2026): người góp ý sửa / xóa góp ý của chính mình, trên đúng trình duyệt đã gửi (góp ý hiện tên "Bạn" + nút Sửa · Xóa). Sửa được khi còn Chưa xử lý; xóa lúc nào cũng được. Mỗi trình duyệt có 1 tài khoản ẩn danh Firebase (cần bật Anonymous sign-in, xem bước 6); đổi trình duyệt / xóa dữ liệu trình duyệt thì mất quyền sửa góp ý cũ. Trang tổng hợp ghi "Đã sửa …" dưới thời gian góp ý.

## Trang tổng hợp góp ý: `gop-y/index.html`

Mindmap không có link tới trang này (QC 11/12/2026): người xử lý mở thẳng `…/gop-y/` trên GitHub Pages. Bảng gồm:
**Phiên bản** (Bản lite / Bản v2) · **Vị trí** (Góp ý chung hoặc tên ô) · **Tên · Email** · **Nội dung** · **Thời gian góp ý** · **Trạng thái** · **Thời gian xử lý** (kèm người cập nhật).

- Trạng thái: **Chưa xử lý** (mặc định khi gửi) · **Đã xử lý** · **Không xử lý** (bắt buộc nhập lý do, sửa được bằng *Sửa lý do*). Dưới trạng thái ghi góp ý đang hiện / đã ẩn trên mindmap (Không xử lý: hiện đến ngày nào). Người cập nhật nhập tên ở ô *Người cập nhật* rồi chọn trạng thái ở cột cuối; dưới trạng thái hiện tên người cập nhật + thời gian.
- Lọc theo phiên bản, trạng thái (bấm thẻ đếm hoặc ô chọn), tìm theo tên / vị trí / nội dung.
- Nút **⬇ Xuất Excel** (cạnh ↻ Tải lại): xuất đúng danh sách đang lọc ra `gop-y-<ngày>.xlsx` (STT · Phiên bản · Vị trí · Tên · Email · Nội dung · Thời gian góp ý · Đã sửa lúc · Trạng thái · Lý do không xử lý · Người xử lý · Thời gian xử lý · Hiển thị trên mindmap). Thư viện ExcelJS tải từ jsDelivr khi bấm nút.
- Góp ý lưu vĩnh viễn trên Firestore (ẩn trên mindmap không xóa dữ liệu); trang tải tối đa 1.000 góp ý mới nhất.
- Trang không có đăng nhập: ai mở trang cũng đổi được trạng thái (chỉ trạng thái, không sửa / xóa được nội dung).
- ⚠ Trang tổng hợp là trang công khai: ai có link đều xem được tên và email người góp ý (mindmap chỉ ẩn khi hiển thị, dữ liệu vẫn đọc được qua Firestore).

| File | Vai trò |
|---|---|
| `kho.js` | Lưu / đọc / đổi trạng thái góp ý (Firestore REST, không cần SDK), dùng chung cho 2 mindmap và trang tổng hợp |
| `gop-y.js` / `gop-y.css` | Giao diện góp ý trên mindmap; phiên bản = `data-version` của thẻ script (`lite` / `v2`) |
| `index.html` | Trang tổng hợp góp ý + đổi trạng thái |
| `firebase-config.js` | `apiKey` + `projectId`; để trống = chế độ xem thử (chỉ lưu trên trình duyệt) |
| `firestore.rules` | Luật Firestore: ai cũng đọc / thêm; chỉ đổi được 4 trường trạng thái (gồm lý do không xử lý); không xóa qua trang. Sửa file này thì dán lại vào Firebase › Rules › Publish |

Sửa js / css thì đổi `?v=` ở cả lite, v2 và `index.html`.

## Bật chia sẻ góp ý (làm 1 lần, ~5 phút)

1. Vào https://console.firebase.google.com → **Add project** (tắt Google Analytics cũng được).
2. **Build › Firestore Database › Create database** → chọn vùng `asia-southeast1` → chế độ **production**.
3. Tab **Rules**: dán toàn bộ `firestore.rules` → **Publish**.
4. **Project settings (⚙) › General › Your apps › Web (`</>`)** → đăng ký app → chép `apiKey` và `projectId` vào `firebase-config.js`.
5. Commit + push, đợi GitHub Pages cập nhật (~1–10 phút).
6. Bật sửa / xóa góp ý: **Security › Authentication** (hoặc Build › Authentication) **› Get started › Sign-in method › Anonymous › Enable › Save**. Chưa bật thì vẫn góp ý được, chỉ không có nút Sửa / Xóa.

`apiKey` web của Firebase là khóa công khai, để trong repo công khai được; quyền ghi do `firestore.rules` giới hạn.
Xóa góp ý rác: Firebase Console › Firestore › collection `gopy` › xóa document.
Chống spam có sẵn: ô bẫy bot, mỗi trình duyệt gửi cách nhau ≥ 15 giây, tên ≤ 40 ký tự, nội dung ≤ 1000 ký tự.
