# baotangvietnam.com
Trang cá nhân giới thiệu các bảo tàng ở Việt Nam: bản đồ, tìm kiếm, "Gần tôi", check-in, huy hiệu. Tiếng Việt trước. Không thuộc bảo tàng nào, không dùng logo đề xuất cho Bảo tàng Kính màu.
## Cấu trúc
- `src/bao-tang.json`: mỗi dòng một bảo tàng. `id` không được đổi (link và check-in gắn với id), `t` p tư nhân / s nhà nước / d di tích, nhà lưu niệm (nơi giữ nguyên địa điểm, ngôi nhà, dấu tích gắn với người hoặc sự kiện; nơi chủ yếu là nhà trưng bày thì vẫn p hoặc s), `mi` bac/trung/nam, `cd` chủ đề (danh sách ở `src/chung.js`), `cu` tên cũ, tên khác để tìm, `ap` 1 là ghim gần đúng, `ph` ảnh kèm tác giả và giấy phép, `src` nguồn, `dong` ghi chú khi nơi đó chưa mở cửa hoặc tạm đóng (hiện nhãn "Chưa mở cửa", ẩn nút check-in; nếu chữ bắt đầu bằng "Tạm" thì nhãn là "Tạm đóng cửa" và vẫn cho check-in, vì có người đã đến trước đó), `ngay` ngày đăng hoặc sửa.
- `src/bai.txt`: bài viết, khối `@id`; `#` tiêu đề, `>` lời dẫn, `##` mục, `-` gạch đầu dòng, `!` "Nhớ tìm".
- `tools/build.mjs` dựng `public/`: trang từng bảo tàng, trang theo tỉnh (từ 2 nơi), theo chủ đề (từ 3 nơi), theo loại, sitemap, dữ liệu có cấu trúc.
- `src/chung.js` dùng chung cho bản dựng và trình duyệt; `src/app.js` là bản đồ, tìm kiếm, check-in.
- `g`: 1 là nơi mới có ghim (từ OpenStreetMap, chưa xác minh): có trên bản đồ và danh bạ, trang riêng để noindex, không vào sitemap. Có bài thì bỏ `g`, thêm khối trong bai.txt, giữ nguyên id. Nhập cả loạt: `tools/nhap.py`; 15 bảo tàng quân đội đang giữ lại vì có thể nằm trong khu quân sự.
## Thêm một bảo tàng
Một dòng trong bao-tang.json, một khối trong bai.txt, ảnh 800px ở `public/assets/img/`, ảnh chia sẻ 1200×630 ở `public/assets/og/{id}.jpg`, rồi `npm run check`. Cả đợt bài: `python3 tools/nhap-bai.py <dot-N> <ngày> [sửa.py]`. Thêm ảnh cho bài đã đăng: `python3 tools/them-anh.py <dot-N>` (đọc anh-bo-sung.json).
## Triển khai
`CLOUDFLARE_API_TOKEN=x CLOUDFLARE_ACCOUNT_ID=... npm run deploy:embed` (máy đám mây, proxy tự thay khóa). Worker `baotangvietnam`, tài khoản nddzungx@gmail.com. Xong thì gửi IndexNow.
## Cài lên điện thoại (PWA)
- `src/sw.js` (chạy khi mất mạng), `src/cai.js` (lời mời cài, báo có nội dung mới), `src/cai-dat.html` (hướng dẫn), `manifest.webmanifest` do bản dựng tạo. Mã phiên bản tự đổi theo nội dung, không cần sửa tay.
- Trang luôn lấy mạng trước, nên bài mới hiện ngay. Không đổi tên khóa `btvn.1` trong localStorage: đó là check-in của người xem.
- Muốn bỏ service worker: thay `src/sw.js` bằng bản tự gỡ (unregister), không xóa tệp `/sw.js`, vì máy đã cài sẽ giữ bản cũ.
## Theo dõi truy cập
- Số liệu xem ở https://myweb.nguyenducdung.com (kho my-webs-traffic), lấy từ Cloudflare Web Analytics. Cloudflare tự gắn mã đếm vào trang; CSP phải giữ `https://static.cloudflareinsights.com` trong `script-src`, và không thêm `no-transform` vào Cache-Control của trang, nếu không sẽ mất số liệu.
- Sau một ngày vẫn chưa có số: Cloudflare > Web Analytics > Add a site > baotangvietnam.com.
## Quy tắc
- Không ghi giờ mở cửa, giá vé. Mọi dữ kiện phải có nguồn. Ảnh phải có giấy phép cho dùng lại.
- Bản đồ luôn đủ Hoàng Sa, Trường Sa, ghi "(Việt Nam)". Nền: Natural Earth; vị trí: OpenStreetMap.
- Vị trí và check-in chỉ ở trên máy người xem. Nếu sau này làm đăng nhập: vị trí định vị là dữ liệu nhạy cảm (Nghị định 356/2025/NĐ-CP, Điều 4), lưu trên máy chủ nước ngoài phải lập hồ sơ đánh giá tác động (Luật 91/2025/QH15, Điều 20, 21). Xem lại luật trước khi làm.
- Không xóa `public/google96efb6551761e2cf.html` (xác minh Google Search Console). Khóa IndexNow: `src/indexnow.txt`.

## Logo
src/logo/logo.svg (góc bo) và logo-vuong.svg (kín nền, cho iPhone và biểu tượng maskable). Mái nhà Việt, hai cột và ghim bản đồ vàng. Đổi logo: sửa hai tệp này, chạy `node tools/logo.cjs` rồi build. Hai phương án dự phòng: /mnt/project-files/bao-tang-viet-nam/logo/.
- Khóa `dong`: bắt đầu bằng "Tạm" là "Tạm đóng cửa", có chữ "thử nghiệm" là "Đón khách thử nghiệm" (hai loại này vẫn check-in được); còn lại là "Chưa mở cửa", không check-in.
- Trang /thong-ke/ (`tools/thong-ke.mjs`): số đếm tính từ danh bạ lúc dựng, không sửa tay. Kỷ lục ở `src/ky-luc.json` (`l`: "xac-nhan" có tổ chức xác nhận, "bao-viet" theo báo; `s` là đầu tên nguồn có sẵn ở `src` của nơi đó, hoặc `u` là link riêng). Số hiện vật ở `src/so-lieu.json`, lấy từ bài. Biểu đồ năm không đếm di tích.
- Bảo tàng đã đóng hẳn: thêm khóa `dc` {tu, den, ng:[tên, link]}. Nơi đó rời bản đồ, "gần tôi" và mọi số đếm, sang /da-dong-cua/, bài và check-in cũ vẫn còn. Trang và tab này chỉ hiện khi có ít nhất một nơi.

## Bộ đếm: lượt xem, tim, chia sẻ, lượt truy cập
- Máy chủ: `src/dem.js`, Durable Object `Dem` (binding `DEM`, migration `v1`) của riêng Worker này, tách khỏi trang Kính màu. `tools/embed.mjs` chép vào `.embed/` và sinh cấu hình. Không xóa hay đổi tên lớp `Dem`, sẽ mất số đếm.
- `GET /api/dem?p={id}`: tổng lượt truy cập, hôm nay, và [xem, tim, chia sẻ] của một bài. `POST /api/dem` {id, p, a: vao|xem|tim|botim|chiase}. `GET /api/dem/ngay`: số theo ngày và theo bài, cho `/thong-ke/truy-cap/`.
- Khóa trong kho: `t` tổng, `p` theo bài, `n:{ngày}` theo ngày, `w:{ngày}:` mã đã tính trong ngày (xóa khi sang ngày), `l:` tim. Ngày theo giờ Việt Nam. Không lưu IP; bỏ qua máy tìm kiếm.
- Trên máy người xem: `btvn.ma` (mã ngẫu nhiên), `btvn.tim` (bài đã thả tim). Trình phục vụ ngoại tuyến không lưu `/api/`.
- Thử trên máy: sau `node tools/embed.mjs`, thêm `[vars] THU = "1"` vào `.embed/wrangler.toml` rồi `wrangler dev -c .embed/wrangler.toml`. Trình duyệt tự động bị coi là bot, phải đặt user agent thường. Không triển khai tệp cấu hình có `THU`.

## Tab Nghề bảo tàng
- `tools/nghe.mjs` dựng `/nghe/` và `/nghe/{id}/` từ `src/nghe.json` [{id, ten, nhom: don-khach|hien-vat|van-hanh|thi-truong, hoc, bao_tang:[id], nguon:[[tên, link]], ngay, ph}] và `src/nghe.txt` (dạng như `bai.txt`). Chưa có nghề nào thì trang và mục trình đơn không hiện. Mã bộ đếm là `nghe/{id}`: không đổi id.
- Mốc sửa bài nghề: 1/3/2027 (Luật 51/2026/QH16) sửa quan-ly-bao-tang, tu-bo-di-tich; 1/7/2027 (Luật 29/2026/QH16, hạn xếp lương theo Luật Viên chức) sửa dau-gia-vien, di-san-vien.

## Gộp hai nơi làm một
Xóa dòng của nơi cũ trong `src/bao-tang.json`, thêm địa chỉ cũ vào `CH` ở `tools/embed.mjs` (chuyển hướng 301) và id cũ vào `DOI` ở `src/app.js` (giữ check-in). Trang đã gộp: ho-chi-minh-can-tho vào bao-tang-quan-khu-9. Trong `src/bai.txt`, liên kết nội bộ viết `[chữ](/bao-tang/id/)`.
