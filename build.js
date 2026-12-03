const fs = require('fs');
const path = require('path');

console.log('🔨 Đang xây dựng dự án SBS House...\n');

// Create dist directory if not exists
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
    console.log('✅ Đã tạo thư mục dist');
}

// Read all files and copy to dist
const filesToCopy = ['index.html', 'styles.css', 'script.js'];

filesToCopy.forEach(file => {
    const srcPath = path.join(__dirname, file);
    const destPath = path.join(distDir, file);
    
    if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`✅ Đã sao chép: ${file}`);
    }
});

// Create a simple README
const readmeContent = `# SBS House Website

## Mô tả
Trang web bất động sản cho SBS House - chuyên môi giới bất động sản uy tín tại Việt Nam.

## Cách chạy
\`\`\`bash
# Cài đặt dependencies (nếu cần)
npm install

# Chạy server phát triển
npm run dev
# hoặc
node server.js

# Truy cập http://localhost:3000
\`\`\`

## Cấu trúc thư mục
- \`index.html\` - Trang chủ
- \`styles.css\` - Các style CSS
- \`script.js\` - JavaScript interactivity
- \`server.js\` - Server đơn giản cho phát triển
- \`package.json\` - Cấu hình dự án

## Tính năng
- Responsive design
- Chế độ Dark/Light mode
- Tìm kiếm và lọc bất động sản
- Form liên hệ
- Giao diện tiếng Việt

## License
© 2024 SBS House
`;

fs.writeFileSync(path.join(distDir, 'README.md'), readmeContent);
console.log('✅ Đã tạo README.md');

console.log('\n🎉 Build hoàn tất! Giao diện sẵn sàng tại:');
console.log(`   http://localhost:3000 (chạy bằng: npm run dev)`);