# Website Thiết Kế Nội Thất ABC

Một website thiết kế nội thất hiện đại, responsive với giao diện tiếng Việt, thiết kế theo phong cách chuyên nghiệp.

## ✨ Tính năng chính

- **Responsive Design** - Tương thích với mọi thiết bị
- **Dark/Light Mode** - Thay đổi giao diện theo sở thích
- **Giao diện tiếng Việt** - Hoàn chỉnh bằng tiếng Việt
- **Smooth Scrolling** - Trượt mượt mà giữa các phần
- **Form liên hệ** - Thu thập thông tin khách hàng
- **Portfolio Filter** - Lọc dự án theo danh mục
- **Floating Contact Circles** - Liên hệ nhanh Facebook & Zalo
- **Animated Properties** - Hiệu ứng thú vị khi cuộn trang

## 🚀 Cách chạy

```bash
# Clone hoặc chuyển đến thư mục dự án
cd D:\Website

# Cài đặt dependencies (nếu cần)
npm install

# Chạy server phát triển
npm run dev
# hoặc
node server.js

# Truy cập http://localhost:3000
```

## 📁 Cấu trúc thư mục

```
D:\Website/
├── index.html              # Trang HTML chính
├── styles.css              # Các style CSS với dark/light mode
├── script.js               # JavaScript cho theme toggle, language, portfolio filter
├── server.js               # Server Node.js
├── build.js                # Script build
├── i18n.js                 # File dịch thuật (EN/VI)
├── package.json            # Cấu hình dự án npm
├── robots.txt              # Robot exclusion
├── sitemap.xml             # Sitemap cho SEO
├── README.md               # Hướng dẫn dự án
├── assets/
│   └── favicon.svg         # Icon trang web
├── images/                 # Ảnh dự án portfolio
│   ├── about.jpg
│   ├── bedroom-1.jpg
│   ├── bedroom-2.jpg
│   ├── kitchen-1.jpg
│   ├── living-room-1.jpg
│   ├── living-room-2.jpg
│   └── office-1.jpg
├── dist/                   # Thư mục build output
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
└── .git/                   # Thư mục git
```

## 🎨 Giao diện chính

Trang web gồm các phần chính:
- **Header** - Thanh điều hướng cố định với logo "Kiến Trúc Sư Nội Thất"
- **Hero Section** - Banner chính "Thiết kế nội thất từ tâm" với thống kê dự án
- **Portfolio Section** - Dự án thiết kế với filter (Phòng khách, Phòng ngủ, Bếp, Văn phòng)
- **About Section** - Thông tin về kiến trúc sư và quy trình thiết kế
- **Contact Section** - Form liên hệ với thông tin công ty
- **Footer** - Thông tin công ty, danh mục nhanh, liên hệ xã hội

## 🛠️ Công nghệ sử dụng

- HTML5 - Cấu trúc trang web
- CSS3 - Giao diện và responsive với CSS Variables
- JavaScript (ES6+) - Tương tác, theme toggle, portfolio filter
- Google Fonts - Font chữ Roboto và Playfair Display
- Node.js - Server phát triển
- GitHub Pages - Triển khai website

## 📱 Responsive breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Tùy chỉnh

Để thay đổi màu sắc, chỉnh sửa các biến CSS trong `:root`:
- `--primary-color` - Màu chính (#fbbf24 vàng)
- `--secondary-color` - Màu phụ
- `--accent-color` - Màu nhấn mạnh xanh lục
- `--dark-color` - Màu chuyển đổi cho dark mode

## 🌗 Dark/Light Mode

- Nhấn biểu tượng 🌙/☀️ ở góc phải để chuyển đổi chế độ
- Tự động lưu trạng thái vào localStorage

## 📞 Bối cảnh xã hội

- Liên hệ nhanh Facebook (vòng tròn xanh) với chữ "f" trắng
- Liên hệ nhanh Zalo (vuông xanh) với chữ "ZALO" trắng
- Vị trí góc dưới bên phải màn hình