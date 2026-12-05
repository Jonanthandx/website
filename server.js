const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url);
    const safePath = decodeURIComponent(parsedUrl.pathname || '/').replace(/\\/g, '/');
    let pathname = path.join(ROOT, safePath);

    // Keep requests inside the project root
    if (!pathname.startsWith(ROOT)) {
        res.statusCode = 403;
        res.end('Forbidden');
        return;
    }

    if (!fs.existsSync(pathname)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(`<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404 — Không tìm thấy trang</title>
    <style>
        body { font-family: Georgia, serif; background: #362000; color: #f3ecdf; text-align: center; padding: 12vh 24px; }
        h1 { font-size: clamp(3rem, 12vw, 8rem); margin: 0 0 12px; letter-spacing: -0.03em; }
        p { font-size: 1.1rem; color: #d8cdbb; }
        a { color: #ffe9c8; text-decoration: underline; text-underline-offset: 4px; }
    </style>
</head>
<body>
    <h1>404</h1>
    <p>Trang bạn đang tìm không tồn tại.</p>
    <p><a href="/">Quay về trang chủ</a></p>
</body>
</html>`);
        return;
    }

    if (fs.statSync(pathname).isDirectory()) {
        pathname = path.join(pathname, 'index.html');
    }

    fs.readFile(pathname, (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.end(`Error loading the page: ${err.message}`);
            return;
        }

        const ext = path.extname(pathname).toLowerCase();
        res.statusCode = 200;
        res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    console.log(`📁 Thư mục gốc: ${ROOT}`);
    console.log(`\n📝 Để dừng server, nhấn Ctrl+C`);
});
