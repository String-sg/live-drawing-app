// Regression test for GET /health (used by Render health checks).
// Starts server.js on a random free port and checks the response.
const { test } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const http = require('node:http');
const net = require('node:net');
const path = require('node:path');

function freePort() {
    return new Promise((resolve, reject) => {
        const srv = net.createServer();
        srv.unref();
        srv.on('error', reject);
        srv.listen(0, () => {
            const { port } = srv.address();
            srv.close(() => resolve(port));
        });
    });
}

function get(url) {
    return new Promise((resolve, reject) => {
        http.get(url, (res) => {
            let body = '';
            res.on('data', (chunk) => (body += chunk));
            res.on('end', () => resolve({ status: res.statusCode, body }));
        }).on('error', reject);
    });
}

test('GET /health returns 200 OK', async () => {
    const port = await freePort();
    const server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
        env: { ...process.env, PORT: String(port) },
        stdio: ['ignore', 'pipe', 'inherit'],
    });
    try {
        await new Promise((resolve, reject) => {
            server.stdout.on('data', (d) => {
                if (d.toString().includes('Server running')) resolve();
            });
            server.on('exit', (code) => reject(new Error(`server exited with ${code}`)));
        });
        const res = await get(`http://localhost:${port}/health`);
        assert.strictEqual(res.status, 200);
        assert.strictEqual(res.body, 'OK');
    } finally {
        server.kill();
    }
});
