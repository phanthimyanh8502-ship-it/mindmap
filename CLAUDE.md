# CLAUDE.md — luong_ban_hang2

Repo tài liệu nghiệp vụ **luồng bán hàng → hóa đơn** (môi trường STG): rule từng chủ thể, từng kênh bán, và mindmap HTML trực quan hóa toàn luồng. Không có code ứng dụng; chỉ Markdown + HTML tĩnh + 1 script nhúng.

## 1. Thứ tự đọc (nguồn sự thật)

1. [`RULE-XHD.md`](RULE-XHD.md) — rule module Xuất hóa đơn v2.0 (kênh/dịch vụ trong scope, BR đồng bộ, CL đã chốt).
2. [`RULE-CHINH-SACH-KENH-BAN.md`](RULE-CHINH-SACH-KENH-BAN.md) — mục lục tool chính sách & các kênh bán, trỏ vào `nghiep-vu/01-DON-HANG/kenh-ban/`.
3. [`nghiep-vu/README.md`](nghiep-vu/README.md) — bảng 13 chủ thể + quy ước thư mục + file gốc nằm ở đâu.
4. `nghiep-vu/<NN-CHU-THE>/quy-trinh-nghiep-vu.md` — chi tiết từng chủ thể; câu hỏi còn mở ở [`nghiep-vu/CAU-HOI-CON-VUONG.md`](nghiep-vu/CAU-HOI-CON-VUONG.md).

Chỉ đọc file cần cho task, không đọc cả 2 file mindmap HTML (rất lớn: 60–600 KB).

## 2. Bản đồ repo

| Đường dẫn | Vai trò |
|---|---|
| `nghiep-vu/<NN-CHU-THE>/` | 1 chủ thể = `input/` (nguồn + `README.md` liệt kê nguồn) + `quy-trinh-nghiep-vu.md` |
| `nghiep-vu/01-DON-HANG/kenh-ban/` | `01-DON-HANG/input/README.md` chỉ chứa nội dung tab 📋 Tổng quan của chủ thể Đơn hàng; nguồn rule kênh nằm ở `00-CHUNG.md` + 1 thư mục/kênh `<KÊNH>/<KÊNH>.md` + `input/` riêng. Desktop + Mobile chung `SOP/` |
| `nghiep-vu/<NN-CHU-THE>/so-do-chi-tiet.html` | Sơ đồ chi tiết của chủ thể (khối `flowData` = nguồn sự thật) + tài liệu của thư mục (script sinh). 33 file: 18 chủ thể (gồm MobiX, có 7 tab) + Tool SR và 9 loại SR + 5 kênh DKOL (`01-DON-HANG/kenh-ban/DKOL/<HIFPT|FPT-VN|AM|TRI-AN-CAND|F-CITIZEN>/`; popup kênh hiện trang này kèm owner, dịch vụ đang bán, Cách tạo đơn). Code vẽ + CSS dùng chung ở `nghiep-vu/so-do-chung/` |
| `nghiep-vu/05-GIAO-LAP-DAT/` | 3 thư mục con theo loại triển khai (thi công / giao tại quầy / vendor), mỗi con có `input/` + `quy-trinh-nghiep-vu.md` |
| `mindmap-don-hang-v2.html` | Mindmap duy nhất (v1 `mindmap-don-hang.html` đã bỏ 01/12/2026): sơ đồ tổng quan, popup kênh bán. **Không giữ sơ đồ chi tiết lẫn tài liệu**: popup chủ thể **Thông tin · <tên>** hiện trang `so-do-chi-tiet.html` của thư mục, trang có 2 tab **📋 Tổng quan** (Giới thiệu = dòng Tổng quan / Mục đích / Dự án / Owner của `flowData.desc` (Owner = Reviewer trong REVISION HISTORY tài liệu input) + Link thao tác (tool ở `### Tool thao tác, cập nhật`, có link STG; thẻ Tool bỏ link của nhóm này để link chỉ hiện 1 nơi) + Tool · Thao tác · Nghiệp vụ chính từ `input/README.md` (gộp ý của `## Ý chính tài liệu` / `## Nghiệp vụ chính` thành 1 danh sách, không hiện tên tài liệu, Nguồn); mặc định, `#tong-quan`) · **🔀 Workflow** (sơ đồ + tab con, `#workflow` hoặc `#<tên tab>`; popup kênh mở thẳng Workflow); nút 📋 Tổng quan trên cây mở popup này ở tab Tổng quan. Popup kênh bán **Kênh bán · <tên>** cũng có 2 tab: Tổng quan do v2 dựng từ cây dữ liệu (`channelOverview`: Giới thiệu (+ dòng Dự án từ `CH_PROJECT`) · Dịch vụ đang bán · Link tool thao tác · Cách tạo đơn kiểu demo `howStepper`; kênh trong `HOW_FROM_DEMO` (hiện `ch-hifpt`, `ch-fptvn`; kênh có `modes` hiện thanh chọn phương án thanh toán) lấy thẳng bước của hướng dẫn demo `GD_GUIDES` qua `howFromDemo`: mỗi bước có Thao tác · Kết quả · QC kiểm tra (không hiện ảnh, ảnh xem ở demo), nút ▶ Xem bước này trong demo mở demo đúng bước (`gdDemo.open(key, i)`): tab tình huống → dải số bước → từng bước + nút ▶ Xem demo có ảnh). Ô SOP hiện là **SOP - SalePlatform** (không ghi Desktop, Mobile; Tổng quan lấy dữ liệu kênh Desktop qua `CH_ONE`). Không hiện tool QC tự phát triển (đã bỏ khỏi dữ liệu 10/12/2026; demo ẩn nhãn ai thao tác), Workflow = sơ đồ luồng (kênh DKOL: trang `so-do-chi-tiet.html?…&only=flow`, ẩn thanh tab của trang). Sơ đồ tổng quan: mô tả mỗi ô nói rõ ai làm (Hệ thống tự … / Khách … / Nhân viên …), tối đa 2 dòng; không có ô Gạch nợ hóa đơn (10/12/2026; Gạch nợ là 1 ô trong Workflow của Xuất hóa đơn, bấm sang popup Gạch nợ), Xuất hóa đơn nối thẳng Add tiền trả trước / Phân bổ doanh thu; đường nối có thể kèm `end` = điểm kết thúc quy trình (khung bo tròn viền đậm, nhãn ■ KẾT THÚC vắt trên viền, 2 dòng `t` / `s` = Hoàn tất đơn hàng / Kết thúc quy trình; `end.at = 'lane'`: khung nằm ở cột cuối (cột Phân bổ doanh thu / Add tiền trả trước), thẳng hàng với đường Đã giao hàng, đường đi thẳng vào khung và rẽ lên Hóa đơn; có mục chú thích) hoặc `note` (chữ nhỏ); Hủy đơn hàng: mũi tên từ Đơn hàng, ô nằm cùng cột các chủ thể đơn sinh ra (dưới Biên bản điện tử), mô tả: Nhân viên hủy đơn theo yêu cầu của khách (không ghi chi tiết đã / chưa trả tiền) (iframe; mở từ máy / GitHub Pages: trang cùng chỗ; nơi khác như artifact: trang trên GitHub Pages). Script chỉ sinh `DETAIL_PAGES` (mã → thư mục, tab), `DOC_PAGES` (thư mục có tài liệu) giữa `FLOWS:BEGIN`/`FLOWS:END` và chép code vẽ (dùng cho sơ đồ kênh) giữa `FLOWLIB:BEGIN`/`FLOWLIB:END` |
| `mindmap-don-hang-lite.html` | **Bản đang cập nhật** (tiêu đề trang: **Nghiệp vụ tổng quan đơn hàng FTEL**) (QC yêu cầu 10/12/2026: từ nay chỉ sửa lite, **không sửa `mindmap-don-hang-v2.html`**; v2 giữ nguyên bản 10/12/2026). Lite có cùng cấu trúc v2 (mọi mô tả về v2 trong file này áp cho lite). Khác v2 (QC 10/12/2026): lite **không có tab Workflow** (popup chủ thể mở trang `so-do-chi-tiet.html?…&only=ov`, popup kênh chỉ tab Tổng quan), **bỏ chủ thể Phân bổ doanh thu**; **ẩn demo** của DKOL · HiFPT, FPL, TMĐT, CRM; lite bỏ ô **Add tiền trả trước** (rule + tool kiểm tra Inside › Cước trả trước › Tra cứu new chuyển vào Hóa đơn); lite ẩn ghi chú nguồn / ngày như "(QC cung cấp 26/11/2026)" khi hiển thị (`dropSrc` trong lite, `onlyOv` trong `trang-so-do.js`; file vẫn giữ); demo SOP chỉ giữ Desktop · Bán mới (xóa khóa `sop-desktop-ban-them`, `sop-ban-moi`, `sop-ban-them` khỏi `GD_GUIDES` ngay sau khi tải huong-dan.js của SOP) (`DEMO_HIDE`: không có nút ▶ Demo trên ô, Cách tạo đơn không có nút mở demo; bước hướng dẫn vẫn giữ); đường vào Hóa đơn: Hợp đồng nét chấm (cung cấp thông tin khách hàng), Khoản thu / Giao & lắp đặt nét liền kèm ghi chú ⚡ xuất HĐ dịch vụ / thiết bị (điều kiện kích hoạt). Thẻ Nghiệp vụ chính ưu tiên mục `## Nghiệp vụ chính` của `input/README.md` (4–6 ý cốt lõi, viết cho người mới), không có mới dùng `## Ý chính tài liệu`. Script `embed-docs.py` sinh `DETAIL_PAGES` / `DOC_PAGES` / thư viện vẽ vào **lite**. Có **Chế độ demo** (xem §6) |
| `nghiep-vu/01-DON-HANG/kenh-ban/_demo/` + `<KÊNH>/huong-dan-demo/` | Chế độ demo lên đơn: giao diện chung (`_demo/demo.js`, `demo.css`) + nội dung, ảnh từng kênh (hiện có: DKOL · FPT.vn, DKOL · App Hi FPT, SOP · Bán mới + Bán thêm, FPL · mua gói FPT Play, CRM · FPT Play SME, TikTok · Retry Order). Xem §6 |
| `gop-y/` | Góp ý (chỉ gắn lite, 11/12/2026): ai mở trang cũng góp ý được, chỉ nhập tên. Nút 💬 Góp ý nổi góc dưới phải, huy hiệu 💬 số trên từng ô, nút 💬 Góp ý trong popup chi tiết. Lưu Firestore (`firebase-config.js`; trống = chế độ xem thử, lưu trên trình duyệt), luật ở `firestore.rules`, cách bật ở `gop-y/README.md`. Sửa js / css thì đổi `?v=` trong lite |
| `scripts/embed-docs.py` | Sinh phần tự động: tài liệu của thư mục vào từng `so-do-chi-tiet.html` (giữa `DOCS:BEGIN`/`DOCS:END`); bảng `DETAIL_PAGES` / `DOC_PAGES` + thư viện vẽ vào v2. GitHub Actions `.github/workflows/embed-docs.yml` tự chạy sau mỗi lần push và commit kết quả |

## 3. Quy trình sửa nội dung

1. Sửa đúng file `.md` của chủ thể/kênh (rule kênh → `kenh-ban/<KÊNH>/<KÊNH>.md`; rule chung mọi kênh → `00-CHUNG.md`).
2. Thông tin mới từ user → ghi nguồn + ngày vào `input/README.md` tương ứng.
   `input/README.md` là nội dung tab 📋 Tổng quan trên mindmap v2: 3 mục `## Tool` (chia `### Tool thao tác, cập nhật`, `### Tool test nhanh` (chỉ SPF Web admin và Partner portal › Bypass: làm tắt khi test trên STG, vd thanh toán khoản thu, hoàn tất PTC, ký tay BBĐT; App HiFPT, Web thanh toán không phải tool test) và `### Tool kiểm tra`) · `## Thao tác` · `## Ý chính tài liệu` (ý chính + BR từng tài liệu, không mô tả UI/trường; không lặp lại rule đã có ở "Các case chi tiết") + `## Nguồn` (popup chỉ hiện tên tài liệu). Chủ thể chưa có tài liệu gốc thì thay `## Ý chính tài liệu` bằng `## Nghiệp vụ chính` (theo thông tin QC cung cấp); README không có tài liệu gốc lẫn `## Tool` thì không hiện nút. Tool chạy trên **Inside** (http://inside.fpt.net/default.asp) hoặc **Fox ERP** đều **cần host** (QC 10/12/2026): trang tự gắn nhãn Cần host và link mặc định theo tên tool / menu đầu (`HOST_SYS` trong `trang-so-do.js`); Chốt cước là menu Inside › Quản lý hợp đồng › Chốt cước. Tool Inside / Fox ERP: link + Cần host chỉ ở Link thao tác của Giới thiệu (1 dòng / hệ thống; Link thao tác chỉ hiện tên tool + link + Cần host, không hiện menu vì menu đã có ở thẻ Tool, Thao tác), thẻ Tool chỉ ghi menu; nhiều menu cùng hệ thống ghi chung 1 gạch đầu dòng. Tool quầy (QLVT, menu Quản lý chuỗi cung ứng) và M-Vendor nằm trong Fox ERP: dùng link Fox ERP. Tab Tổng quan tự ẩn mã BR / REQ / CL khi hiển thị (file vẫn giữ mã) — viết câu sao cho bỏ mã vẫn đủ nghĩa, không dùng mã làm chủ ngữ / tân ngữ.
3. Sửa sơ đồ chi tiết → sửa khối `flowData` trong `so-do-chi-tiet.html` của thư mục (v2 không chứa sơ đồ chi tiết lẫn tài liệu: popup Thông tin (tab Tổng quan · Workflow) hiện trang của thư mục).
   **Nhiều người cùng sửa (tránh conflict):** `git pull` trước khi sửa → chỉ sửa file nguồn của thư mục mình (`so-do-chi-tiet.html` khối `flowData`, `quy-trinh-nghiep-vu.md`, `input/README.md`) → commit + push đúng các file đó. Không sửa `mindmap-don-hang-v2.html` để đổi sơ đồ / tài liệu.
   Phần sinh tự động (khối `DOCS` trong từng `so-do-chi-tiet.html`, `DETAIL_PAGES` / `DOC_PAGES` / thư viện vẽ trong v2) do GitHub Actions (`.github/workflows/embed-docs.yml`) chạy `scripts/embed-docs.py` và tự commit sau mỗi lần push. Muốn xem trước trên máy thì chạy script, nhưng không bắt buộc commit phần sinh; lỡ conflict ở khối sinh tự động thì giữ bản nào cũng được, bot sẽ sinh lại.
4. Thêm/đổi kênh hoặc chủ thể → cập nhật luôn mục lục (`RULE-CHINH-SACH-KENH-BAN.md`, `nghiep-vu/README.md`) và node tương ứng trong mindmap lite (không sửa v2).
5. Không sửa HTML giữa `DOCS:BEGIN`/`DOCS:END`, `FLOWS:BEGIN`/`FLOWS:END`, `FLOWLIB:BEGIN`/`FLOWLIB:END` bằng tay.

## 4. Ràng buộc

- **Repo công khai.** Không commit tài liệu gốc nội bộ (`.gitignore` chặn `*.docx/*.xlsx/*.pdf/*.png` trong `nghiep-vu/`); chỉ ghi tên file trong `input/README.md`.
- Không ghi secret, token, mật khẩu, tài khoản STG vào bất kỳ file nào (kể cả `.env` trong zip tool — chỉ có `.env.example`).
- Viết tiếng Việt có dấu; giữ nguyên thuật ngữ/ID hệ thống (SaleChannelID, ServiceID, SubServiceType, BR-*, REQ-*, CL-*).

## 5. Commit

Conventional Commits + tag `[AI]`, scope theo vùng sửa:
- `feat(mindmap): ...` — thay đổi HTML mindmap
- `docs(kenh-ban): ...` / `docs(nghiep-vu): ...` — thay đổi rule Markdown

## 6. Hướng dẫn demo lên đơn (gắn cả lite và v2)

Ô kênh có hướng dẫn có nút **▶ Demo** ngay trong ô (góc trên phải; từ 10/12/2026 bỏ nút Chế độ demo): bấm nút → khung bên phải hướng dẫn từng bước: ảnh màn hình thật có khoanh đỏ + số, ô liên quan trên sơ đồ sáng lên, dữ liệu mẫu hiện dưới ô (mã đơn, số HĐ, khoản thu…). Bấm phần còn lại của ô luôn mở popup chi tiết (`gdDemo.owns` luôn false). Mẫu đã làm: DKOL · FPT.vn (7 bước, làm lại 09/12/2026 theo đơn COD thật, phương án online = ZaloPay QR theo đơn trả thật: bước 1 kiểm tra chính sách trên BP, bước cuối **Hậu kỳ** chia 5 tab Đơn hàng · Hợp đồng · Khoản thu · Phiếu thi công · BBĐT); DKOL · App Hi FPT (`DKOL/HIFPT/huong-dan-demo/`, ô `ch-hifpt`, lite gộp vào ô DKOL qua `alias`, 7 bước, ảnh thật 09/12/2026 đơn COD Giga 13 tháng: COD thì phiếu thi công sinh ngay không cần thanh toán); FPL (ô `ch-fpl`, 7 bước, ảnh thật 09/12/2026 gói V.VIP 1 trả thẻ: đơn Bán thêm gắn HĐ có sẵn, khoản thu Đã TT ngay, không PTC / BBĐT để ký, bước khách tự xuất hóa đơn, hậu kỳ 4 tab Đơn hàng · Hợp đồng · Khoản thu · Hóa đơn); CRM (ô `ch-crm`, 6 bước, ảnh thật 09/12/2026 theo đơn QC tạo 20/10 đã có Order ID SPF: chính sách BP → cơ hội → báo giá + version → đơn CRM + tab Triển khai → đơn SPF → hậu kỳ 3 tab Hợp đồng · Khoản thu · Phiếu thi công; tool CRM Data Tool làm được đến tạo đơn CRM, đơn tool tạo 09/12 bấm Tạo Order ID (SPF) bị lỗi); TikTok (ô `ch-tiktok`, 5 bước, ảnh thật 09/12/2026 đơn FPT Play Box 650 + Premium 6T: chính sách BP → Retry Order tìm refcode → cập nhật địa chỉ + Submit → đơn SPF (tự ký BBĐT) → hậu kỳ 3 tab Hợp đồng · Phiếu thi công · Thanh toán (theo TIKTOK.md, không có khoản thu)); SOP (ô `grp-sop`, tab 2 cấp (`group`): **Desktop** › Bán mới F-Game 3T 13 bước + Bán thêm 9 bước, ảnh thật Web SOP 09/12/2026; **Mobile** › Bán mới 11 bước (hậu kỳ ảnh thật đơn Giga 3T 09/12/2026) + Bán thêm thiết bị 8 bước (ảnh thật App SOP 09/12/2026, đơn chỉ mua thiết bị không có BBĐT để ký). Hậu kỳ chia 2 bước: ① Chưa thanh toán (đơn hàng, hợp đồng, khoản thu Chưa TT, Hi FPT & BBĐT) · ② Đã thanh toán (khoản thu Đã TT, phiếu thi công); viết cho QC mới vào). Gắn cả `mindmap-don-hang-lite.html` và `mindmap-don-hang-v2.html` (04/12/2026).

**Viết cho người mới (QC intern):** mỗi bước nên có `goal` (1 câu "Bước này để làm gì?"), `who` (`tool` = tool chạy hộ được · `qc` = QC tự thao tác), `qc` (điểm QC cần kiểm tra, luôn hiện); bước đầu có `terms` (thuật ngữ). Tách rõ **tạo đơn** (tool làm được) với **hậu kỳ** (thanh toán, phiếu, ký BBĐT → hóa đơn: QC tự làm). 1 ô có nhiều hướng dẫn (cùng `node`) thì khung hiện tab chọn, tên tab = `tab` của hướng dẫn. 1 bước cần xem nhiều nơi (vd hậu kỳ) thì khai `tabs: [{ tab, ...trường ghi đè }]` trong bước: khung hiện tab con, mỗi tab có ảnh, điểm kiểm, ô sáng riêng.

**Cấu trúc file**
| Đường dẫn | Vai trò |
|---|---|
| `nghiep-vu/01-DON-HANG/kenh-ban/_demo/demo.js` | Giao diện + logic dùng chung mọi kênh: tự chèn nút demo, khung hướng dẫn, ảnh phóng to; sáng ô / đường nối, gắn dữ liệu mẫu dưới ô. Không phụ thuộc trang (bộ chọn đổi qua `window.GD_DEMO_CONFIG`) |
| `nghiep-vu/01-DON-HANG/kenh-ban/_demo/demo.css` | CSS dùng chung (dùng biến màu của trang: `--b15`, `--line`, `--fg`…) |
| `nghiep-vu/01-DON-HANG/kenh-ban/<KÊNH>/huong-dan-demo/huong-dan.js` | Nội dung riêng của kênh: các bước, ô sáng, dữ liệu mẫu, toạ độ đánh dấu ảnh. Đăng ký vào `window.GD_GUIDES[<khóa>]`, `node` = mã ô kênh |
| `nghiep-vu/01-DON-HANG/kenh-ban/<KÊNH>/huong-dan-demo/NN-ten-man.jpg` | Ảnh màn hình gốc (không vẽ dấu lên ảnh) |

**Gắn vào trang (đã gắn lite + v2)**
1. `<link rel="stylesheet" href="nghiep-vu/01-DON-HANG/kenh-ban/_demo/demo.css">` trong `<head>`.
2. Cuối trang, **sau** script vẽ sơ đồ: 1 dòng `<script src=".../<KÊNH>/huong-dan-demo/huong-dan.js">` cho mỗi kênh, rồi `<script src="nghiep-vu/01-DON-HANG/kenh-ban/_demo/demo.js">`. Đường dẫn có `?v=<ngày>` (vd `demo.js?v=2026120936`): sửa script / CSS demo thì đổi số này ở cả lite và v2 để trình duyệt (GitHub Pages cache 10 phút) tải bản mới.
3. Sơ đồ phải có: ô là `<g data-id="mã">` chứa `<rect>`; đường nối `<g data-a="mã nguồn" data-b="mã đích">` (để sáng đường). Bộ chọn mặc định: svg `#flow`, khung bọc `.panel.flow`, ô kênh có mã bắt đầu `ch-` / `grp-`. v2 khác thì khai báo trước demo.js: `window.GD_DEMO_CONFIG = { svg, panel, node, edge, isChannel, toast, closeCard }`.
4. Ở chỗ trang xử lý rê / bấm ô: `if (window.gdDemo && gdDemo.owns(id)) gdDemo.click(id); else <hiện thẻ/popup cũ>` (rê chuột: bỏ qua hiện thẻ khi `owns` = true). Không có demo.js thì trang chạy như cũ.
5. Đường dẫn ảnh trong `huong-dan.js` (`DIR`) tính từ file HTML ở gốc repo; v2 cũng ở gốc nên dùng chung được.
6. v2: mã ô khác lite thì khai `GD_DEMO_CONFIG.alias` (hiện `{ 'ch-dkol': 'ch-fptvn' }`); đường nối `g.fe` có `data-a` / `data-b`; v2 vẽ lại sơ đồ sau khi tải font nên gọi `gdDemo.refresh()` ngay sau `buildFlow()` lần 2.

**Thêm kênh mới (làm theo DKOL)**
1. Tạo `<KÊNH>/huong-dan-demo/`, chép `DKOL/huong-dan-demo/huong-dan.js`, đổi `DIR`, khóa hướng dẫn, `node` và nội dung bước. Thêm 1 dòng script kênh vào trang (bước 2 ở trên). Ô kênh tự có nút "▶ Demo".
2. Gộp bước theo luồng thật, ít bước: màn lên đơn → thanh toán → **Hoàn tất đơn = sinh cùng lúc Hợp đồng, Khoản thu, Giao & lắp đặt, BBĐT** (1 bước, sáng cả 4 ô) → 1 bước "Sau khi có đơn" (PTC, ký BBĐT, thu tiền → hóa đơn, gạch nợ, phân bổ).
3. Trạng thái trong dữ liệu mẫu phải đúng thời điểm của bước (vd khoản thu: COD **Chưa TT** lúc tạo đơn, online **Đã TT**; sau khi khách trả tiền mới là Đã TT).

**Ảnh màn hình**
- Ưu tiên ảnh hơn chữ: bước có `shots` thì hiện ảnh + danh sách số ngắn; chữ còn lại (out, data, warn, guess) tự gom vào mục thu gọn "Xem thêm".
- Chụp trên STG bằng trình duyệt của QC (Claude in Chrome; mạng cloud không vào được staging) hoặc lấy ảnh khảo sát của tool (`data_tool/Tao_DH/khao-sat/screens/`; SOP: ảnh tool Don_SOP chụp khi chạy tab Mobile, `~/Desktop/Tool/Don_SOP/output/mobile-*/`). Dừng trước bước thanh toán thật; chỉ dùng dữ liệu test.
- Ảnh điện thoại: thu về 540 × 1230 (khung tự thu nhỏ ảnh khổ dọc). Che SĐT, danh sách đơn / hợp đồng / tài khoản của người khác, link + QR báo giá trước khi commit.
- Lưu `.jpg` (`.gitignore` chặn `*.png` trong `nghiep-vu/`), tên `NN-ten-man.jpg` theo thứ tự bước. Repo công khai: ảnh không được có dữ liệu thật.
- Đánh dấu bằng `marks: [[x1, y1, x2, y2, 'chữ', 'dash'?]]` theo **pixel của ảnh gốc** (`w`, `h` = kích thước ảnh), demo.js tự quy ra %; `'dash'` = viền đứt cho chỗ không bắt buộc.
- Kênh có nhiều phương án (vd DKOL: Online mặc định / COD): khai `modes` trong `huong-dan.js`, bước chọn đặt `pick: true`, bước riêng của 1 phương án đặt `only`, nội dung khác nhau đặt trong `by`.
- Mỗi bước gắn nhãn nguồn `src`: `real` (đã chạy / đã chụp thật), `doc` (theo tài liệu), `guess` (phỏng đoán, hỏi QC rồi cập nhật).

## 7. Tạo đơn test trên STG (tool ngoài repo)

Tool tạo đơn nằm ở repo riêng `/home/giangdc2/AI_2/Tool/` (không thuộc repo này). Mỗi tool có `CLAUDE.md` / `README.md` riêng: đọc file đó trước khi chạy.
- **"Tạo đơn camera"**: `Tool/Don_SOP/net-nhanh/cam.sh create` (FPT Camera Only mặc định; xem `Tool/Don_SOP/CLAUDE.md` §4).
- **"Tạo đơn FPT Play"** (không box / kèm 1 box, mỗi phương án 1 đơn): `Tool/Don_SOP/net-nhanh/play.sh create [nobox|box]` (xem `Tool/Don_SOP/CLAUDE.md` §6). SĐT liên hệ KH luôn là `SMS_PHONE` trong `Tool/Don_SOP/.env` (nhận SMS); SĐT dùng dịch vụ là số bất kỳ. FPT Play Stand Alone: `SA=1 ./play.sh create [nobox|box]` (tài khoản Play = SĐT KH nên KH là số bất kỳ, `SMS_PHONE` ở ô người liên hệ).
- **"Tạo đơn FSafe Go"**: `Tool/Don_SOP/net-nhanh/fsafe.sh create [1|3|5] [1T|3T|6T]` (xem `Tool/Don_SOP/CLAUDE.md` §7).
- **"Tạo đơn Oncall"** (Tổng đài Oncall): `Tool/Don_SOP/net-nhanh/oncall.sh create [1|2] [1T|6T|14T|21T]` (xem `Tool/Don_SOP/CLAUDE.md` §8).
- **"Tạo đơn Smart Home"** (1 hoặc nhiều thiết bị/đơn): `Tool/Don_SOP/net-nhanh/smarthome.sh create [mẫu[xSL]] ...` (xem `Tool/Don_SOP/CLAUDE.md` §9).
- **"Tạo đơn VioEdu"** (kèm Internet Sky bắt buộc, PTTT mặc định Napas): `Tool/Don_SOP/net-nhanh/vioedu.sh create [gói] [6T|12T]` (xem `Tool/Don_SOP/CLAUDE.md` §11).
- **"Tạo đơn VIP 247"** (kèm FPT Camera bắt buộc): `Tool/Don_SOP/net-nhanh/vip247.sh create` (xem `Tool/Don_SOP/CLAUDE.md` §12). **SIM data** chưa tạo được: STG thiếu chính sách thiết bị SIM (`sim.sh`, xem §13).
- **"Tạo đơn Ultra Fast"**: SOP Desktop = Internet + dịch vụ thêm UltraFast: `Tool/Don_SOP/net-nhanh/ultrafast.sh create [gói net] [1T|3T|6T]` (UltraFast không có 12T/13T). Cách cũ qua FPT.vn vẫn dùng được (xem `Tool/Don_SOP/CLAUDE.md` §10). **HyperFast** chưa tạo được: STG chưa có gói (§14).
- **"Tạo đơn gộp"** (nhiều dịch vụ trên 1 đơn, gói mặc định từng dịch vụ): `Tool/Don_SOP/net-nhanh/combo.sh create "<nhóm nền>" "kèm1,kèm2"`, hoặc trên tool SOP: khung ⚡ Tạo nhanh → tick **Gộp vào 1 đơn** / **Tick tối đa** (8 dịch vụ). Không gộp được: FPT Play, Play Stand Alone, Smart Home (xem `Tool/Don_SOP/CLAUDE.md` §15).
- **"Tạo đơn tivi"** (Sản phẩm khác, 1 hoặc nhiều tivi/đơn): `Tool/Don_SOP/net-nhanh/tv.sh create [mẫu[xSL]] ...` (xem `Tool/Don_SOP/CLAUDE.md` §5).
- **"Tạo đơn net" SOP Desktop** (đơn + HĐ Internet, gọi API, ~17s/đơn): `Tool/Don_SOP/net-nhanh/run.sh create`. Gói có chính sách, địa chỉ mặc định, các lỗi đã gặp (proxy, lệch giờ, HĐ bị chặn vì tồn phiếu chưa OTP): xem `Tool/Don_SOP/CLAUDE.md`.
- Máy có `NO_PROXY` chứa `.fpt.vn`: Node/curl gọi thẳng STG sẽ timeout, phải đi qua proxy công ty (run.sh đã tự đặt).
- Không chép tài khoản, khóa ký hay mã đơn/HĐ thật vào repo này (repo công khai).
