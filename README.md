# NovaGear — Website phụ kiện gaming

Website mẫu phục vụ bài tập thiết kế UX/UI và lập trình giao diện bằng HTML, CSS, JavaScript và Tailwind CSS.

## 1. Ý tưởng và nội dung thiết kế

- **Chủ đề:** Cửa hàng trực tuyến phụ kiện gaming và thiết bị công nghệ.
- **Tên website:** NovaGear.
- **Mục đích:** Giới thiệu, tìm kiếm và trưng bày các sản phẩm gaming; mô phỏng thao tác thêm sản phẩm vào giỏ.
- **Logo:** Hình lục giác cách điệu chữ N, biểu trưng cho công nghệ và tốc độ. Tệp: `assets/logo.svg`.
- **Màu chủ đạo:** Nền xanh đen `#0B1020`; tím công nghệ `#8B5CF6`; xanh cyan `#22D3EE`; nền thẻ `#121A2E`; chữ trắng `#F8FAFC`.
- **Phong cách:** Hiện đại, gaming, tối giản, tương phản cao; bố cục responsive cho máy tính và điện thoại.

## 2. Danh mục trang

Bản demo hiện triển khai một trang landing page có các khu vực điều hướng:
1. Trang chủ / Hero banner.
2. Danh mục sản phẩm.
3. Sản phẩm nổi bật.
4. Sản phẩm bán chạy / giới thiệu.
5. Về chúng tôi và lợi ích.
6. Footer: liên hệ, hỗ trợ và mạng xã hội.

Có thể tách các khu vực này thành các trang HTML riêng nếu giảng viên yêu cầu website nhiều trang.

## 3. Cấu trúc trang chủ

- **Header:** Logo, menu, ô tìm kiếm, đăng nhập và giỏ hàng.
- **Main:** Banner chính, danh mục, danh sách sản phẩm nổi bật, khu vực giới thiệu sản phẩm bán chạy, lợi ích dịch vụ.
- **Footer:** Thông tin thương hiệu, liên kết khám phá, hỗ trợ, hotline, email và mạng xã hội.

## 4. Công nghệ sử dụng

- HTML5
- CSS3
- Tailwind CSS qua CDN
- JavaScript thuần cho tìm kiếm, lọc danh mục, menu mobile và giỏ hàng mô phỏng.

## 5. Cách chạy

Mở `index.html` bằng trình duyệt. Để thuận tiện, có thể mở thư mục bằng VS Code và chạy với tiện ích Live Server.

Lưu ý: Tailwind CSS được tải qua CDN nên cần kết nối Internet. Ảnh minh họa đang sử dụng ảnh từ Unsplash nên cũng cần Internet.

## 6. Thiết kế trên Stitch / Figma

Tạo bản thiết kế bằng Stitch hoặc Figma theo mô tả dưới đây, sau đó dán URL chia sẻ thực tế vào dòng liên kết thiết kế ở cuối README này.

### Prompt dùng với Google Stitch

> Thiết kế website thương mại điện tử tên NovaGear chuyên phụ kiện gaming. Phong cách dark gaming hiện đại, cao cấp, responsive desktop và mobile. Logo hình lục giác cách điệu chữ N. Màu nền #0B1020, tím #8B5CF6, cyan #22D3EE, card #121A2E, chữ trắng. Trang chủ gồm header có logo, menu Trang chủ/Sản phẩm/Danh mục/Về chúng tôi, thanh tìm kiếm, đăng nhập, giỏ hàng; hero banner với tiêu đề “Nâng cấp góc máy. Chinh phục cuộc chơi.”, nút khám phá; bốn thẻ danh mục Bàn phím, Chuột gaming, Tai nghe, Phụ kiện; lưới bốn sản phẩm có ảnh, tên, đánh giá, giá và nút thêm giỏ; banner sản phẩm bán chạy; ba lợi ích; footer có liên hệ và liên kết hỗ trợ. Dùng typography sans-serif đậm, bo góc vừa phải, ánh sáng gradient tím-cyan, khoảng trắng thoáng, giao diện dễ đọc và dễ sử dụng. Tạo cả phiên bản desktop và mobile.

### Link thiết kế (cập nhật sau khi tạo và chia sẻ)

- Google Stitch: **DÁN LINK CHIA SẺ STITCH TẠI ĐÂY**
- Figma (nếu sử dụng): **DÁN LINK CHIA SẺ FIGMA TẠI ĐÂY**

## 7. Deploy miễn phí bằng GitHub Pages

1. Đăng nhập GitHub và tạo repository mới, ví dụ `novagear-website`.
2. Tải toàn bộ nội dung thư mục dự án lên repository.
3. Vào **Settings → Pages**.
4. Ở mục **Build and deployment**, chọn **Deploy from a branch**.
5. Chọn nhánh `main`, thư mục `/ (root)`, nhấn **Save**.
6. Chờ GitHub tạo website. Đường dẫn thường có dạng `https://TEN-GITHUB.github.io/novagear-website/`.

Sau khi deploy, dán URL website vào đây: https://stitch.google.com/projects/3848810476461664201 .

---
Bài tập thực hành giao diện — NovaGear.
