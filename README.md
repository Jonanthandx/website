# Nội Thất ABC — Website Studio Thiết Kế Nội Thất

Website nhiều trang cho studio thiết kế nội thất **Nội Thất ABC**, xây dựng bằng HTML/CSS/JavaScript thuần và một server Node.js nhỏ để chạy thử. Giao diện theo tinh thần biên tập (editorial): nền nâu ô-liu ấm, chữ kem, wordmark sans đậm kết hợp serif mảnh.

## ✨ Tính năng

- **Bốn trang hoàn chỉnh**: trang chủ, danh sách dự án, chi tiết dự án, giới thiệu.
- **Dự án nổi bật Shanghai KTV** với trang chi tiết riêng và thư viện 7 ảnh.
- **Lọc & tìm kiếm dự án** theo danh mục (`?cat=`) và từ khoá (`?q=`).
- **Lightbox ảnh** trên trang chi tiết: điều hướng bằng phím ← →, đóng bằng Esc.
- **Header trong suốt** trên hero, chuyển nền đặc khi cuộn, tự ẩn khi cuộn xuống và hiện lại khi cuộn lên; menu mobile toàn màn hình.
- **Mega menu Dự án** khi rê chuột ở header: ảnh danh mục, tên nhóm và danh sách dự án (Nhà ở, Văn phòng, Khách sạn & giải trí), có chuyển ngôn ngữ Việt / Anh.
- **Chuyển ngôn ngữ Việt / Anh** ở header, ghi nhớ lựa chọn bằng `localStorage`.
- **Bong bóng liên hệ nổi** Facebook & Zalo ở góc phải màn hình.
- **Overlay tìm kiếm** dùng chung trên mọi trang.
- **Hiệu ứng reveal khi cuộn** và tôn trọng `prefers-reduced-motion`.
- **Scroll scene ở trang Giới thiệu**: 3 ảnh phóng to, ảnh giữa phủ kín màn hình, chữ NỘI THẤT / ABC tách ra rồi thu gọn ngược lại khi cuộn lên.
- **Form liên hệ & newsletter** phản hồi ngay trên trang, không dùng `alert`.
- **Responsive** từ mobile đến màn hình rộng, không phụ thuộc framework.

## 🚀 Cách chạy

```bash
cd D:\Website
npm run dev
# mở http://localhost:3000
```

Không cần `npm install` — dự án không có dependency runtime.

## 🏗️ Build

```bash
npm run build
```

`build.js` xoá và tạo lại thư mục `dist/`, sau đó sao chép đệ quy:

```
index.html, styles.css, script.js, i18n.js, robots.txt, sitemap.xml, assets/, images/, pages/
```

## 📁 Cấu trúc

```
D:\Website/
├── index.html                          # Trang chủ
├── styles.css                          # Design system dùng chung
├── script.js                           # Tương tác dùng chung
├── server.js                           # Static server cho phát triển
├── build.js                            # Build sang dist/
├── package.json
├── robots.txt
├── sitemap.xml
├── README.md
├── assets/                             # Logo, favicon dùng chung
│   ├── favicon.svg
│   ├── facebook.png
│   └── zalo.png
├── images/
│   └── about.png                       # Chân dung nhà sáng lập
├── pages/
│   ├── projects/index.html             # Danh sách dự án
│   ├── about/index.html                # Giới thiệu studio
│   └── project/                        # Mỗi dự án một thư mục ảnh riêng
│       ├── ShanghaiKTV/
│       │   ├── index.html              # Chi tiết dự án
│       │   └── 1.jpg … 7.jpg
│       ├── ModernLivingRoom/1.jpg
│       ├── LuxuryBedroom/1.jpg
│       ├── StudioApartment/1.jpg
│       ├── ParentsBedroom/1.jpg
│       ├── OpenKitchen/1.jpg
│       └── FinancialOffice/1.jpg
└── dist/                               # Kết quả build
```

## 🎨 Design system

Các token chính nằm trong `:root` của `styles.css`:

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--bg` | `#362000` | Nền chính |
| `--bg-black` | `#0b0c0d` | Footer & section tối |
| `--cream` | `#ffe9c8` | Wordmark, nhãn, link nhấn |
| `--ink` | `#f3ecdf` | Chữ chính |
| `--ink-soft` | `#d8cdbb` | Chữ phụ |
| `--muted` | `#b5a894` | Metadata |
| `--font-sans` | Archivo | Wordmark, tiêu đề, nhãn |
| `--font-serif` | EB Garamond | Nội dung, điều hướng, link italic |

Muốn đổi tông màu, chỉ cần sửa các biến này — toàn bộ site sẽ theo.

## 📱 Breakpoints

- `≤ 1100px` — thu gọn khoảng cách, ẩn email trên header
- `≤ 900px` — chuyển sang menu mobile, xếp dọc các khối lớn
- `≤ 600px` — tinh chỉnh typography và lưới ảnh

## 🧩 Ghi chú kỹ thuật

- Mọi trang dùng chung `styles.css`, `script.js` và `i18n.js`; đường dẫn được viết tương đối theo độ sâu thư mục.
- `i18n.js` chứa từ điển Việt → Anh, khoá là chính chuỗi tiếng Việt trong trang; `script.js` duyệt text node và thuộc tính để dịch, không cần gắn `data-i18n` thủ công.
- `server.js` tự phục vụ `index.html` khi truy cập một thư mục, nên `/pages/project/ShanghaiKTV/` hoạt động trực tiếp.
- Trang chi tiết đánh dấu ảnh bằng `data-lightbox`; thư viện tự sinh số thứ tự và hỗ trợ bàn phím.
- Bộ lọc dự án hoạt động cả khi mở file trực tiếp (`file://`) nhờ xử lý lỗi `history.replaceState`.

## 📞 Liên hệ

- Email: contact@abcinterior.vn
- Hotline: 0912 345 678
- Địa chỉ: 123 Trần Hưng Đạo, Quận 1, TP. Hồ Chí Minh
