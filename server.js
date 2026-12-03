const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject'
};

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url);
    let pathname = `.${parsedUrl.pathname}`;
    
    if (pathname === './') {
        pathname = './index.html';
    }
    
    const ext = path.parse(pathname).ext;
    const map = MIME_TYPES;
    
    fs.exists(pathname, (exist) => {
        if (!exist) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html');
            res.end(`<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>404 - Không tìm thấy trang</title>
    <style>
        body { 
            font-family: 'Roboto', sans-serif; 
            text-align: center; 
            padding: 50px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        h1 { font-size: 4rem; margin-bottom: 1rem; }
        p { font-size: 1.2rem; }
        a { 
            color: #fff; 
            text-decoration: underline;
            font-size: 1.1rem;
        }
    </style>
</head>
<body>
    <h1>404</h1>
    <p>Trang bạn đang tìm không tồn tại</p>
    <a href="/">Quay về trang chủ</a>
</body>
</html>`);
            return;
        }
        
        if (fs.statSync(pathname).isDirectory()) {
            pathname += '/index.html';
        }
        
        fs.readFile(pathname, (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end(`Error loading the page: ${err.message}`);
                return;
            }
            
            const contentType = map[ext] || 'application/octet-stream';
            res.statusCode = 200;
            res.setHeader('Content-Type', contentType);
            res.setHeader('Cache-Control', 'no-cache');
            res.end(data);
        });
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    console.log(`📁 Thư mục gốc: ${__dirname}`);
    console.log(`\n📝 Để dừng server, nhấn Ctrl+C`);
});