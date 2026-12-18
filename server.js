const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const HOST = '127.0.0.1';
const PREFERRED_PORT = Number(process.env.PORT) || 5500;
const FALLBACK_PORT = 5501;

const ALECA_PATH = process.env.ALECA_DATA_PATH
    || path.join(process.env.LOCALAPPDATA || '', 'AlecaFrame', 'lastData.dat');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.ico': 'image/x-icon'
};

function sendCorsHeaders(res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Expose-Headers', 'X-Aleca-Last-Modified, X-Aleca-File-Size');
    res.setHeader('Cache-Control', 'no-store');
}

function handleAlecaApi(req, res, urlObj) {
    sendCorsHeaders(res);
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    fs.stat(ALECA_PATH, (statErr, stats) => {
        if (statErr || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({
                ok: false,
                error: `AlecaFrame file not found at ${ALECA_PATH}`
            }));
            return;
        }

        if (urlObj.searchParams.get('check') === '1') {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({
                ok: true,
                name: path.basename(ALECA_PATH),
                lastModified: Math.floor(stats.mtimeMs),
                size: stats.size
            }));
            return;
        }

        fs.readFile(ALECA_PATH, (readErr, data) => {
            if (readErr) {
                res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ ok: false, error: readErr.message }));
                return;
            }
            res.writeHead(200, {
                'Content-Type': 'application/octet-stream',
                'X-Aleca-Last-Modified': String(Math.floor(stats.mtimeMs)),
                'X-Aleca-File-Size': String(stats.size)
            });
            res.end(data);
        });
    });
}

function handleStatic(req, res, urlObj) {
    let reqPath = decodeURIComponent(urlObj.pathname);
    if (reqPath === '/') reqPath = '/index.html';

    const filePath = path.resolve(ROOT, '.' + reqPath);
    if (!filePath.startsWith(ROOT)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not Found');
            return;
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
            'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
            'Cache-Control': 'no-cache'
        });
        res.end(data);
    });
}

function createServer() {
    return http.createServer((req, res) => {
        const urlObj = new URL(req.url, `http://${HOST}`);
        if (urlObj.pathname === '/api/alecaframe') {
            handleAlecaApi(req, res, urlObj);
            return;
        }
        handleStatic(req, res, urlObj);
    });
}

function listenOn(port, allowFallback) {
    const server = createServer();
    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE' && allowFallback) {
            console.log(`Port ${port} is already in use; starting AlecaFrame sync helper on http://${HOST}:${FALLBACK_PORT}`);
            listenOn(FALLBACK_PORT, false);
        } else {
            console.error(err);
            process.exit(1);
        }
    });
    server.listen(port, HOST, () => {
        console.log(`WarframeManager running at http://${HOST}:${port}`);
        console.log(`AlecaFrame direct sync endpoint: http://${HOST}:${port}/api/alecaframe`);
        console.log(`Reading: ${ALECA_PATH}`);
    });
}

listenOn(PREFERRED_PORT, true);
