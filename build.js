const fs = require('fs');
const path = require('path');

const root = __dirname;
const dist = path.join(root, 'dist');

console.log('🔨 Đang build website Nội Thất ABC...\n');

// Clean output
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

// Copy the public site
const items = [
    'index.html',
    'styles.css',
    'script.js',
    'i18n.js',
    'robots.txt',
    'sitemap.xml',
    'assets',
    'images',
    'pages'
];

items.forEach((item) => {
    const src = path.join(root, item);
    if (!fs.existsSync(src)) {
        console.warn(`⚠️  Bỏ qua (không tìm thấy): ${item}`);
        return;
    }
    fs.cpSync(src, path.join(dist, item), { recursive: true });
    console.log(`✅ Đã sao chép: ${item}`);
});

console.log('\n🎉 Build hoàn tất! Nội dung sẵn sàng trong thư mục dist/.');
console.log('   Chạy: npm run dev  →  http://localhost:3000');
