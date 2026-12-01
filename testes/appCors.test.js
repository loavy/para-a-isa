const http = require('http');

const originalFrontendUrl = process.env.FRONTEND_URL;
process.env.FRONTEND_URL = 'https://banco-de-portugues.vercel.app';
const app = require('../BackEnd/app');

if (originalFrontendUrl === undefined) {
    delete process.env.FRONTEND_URL;
} else {
    process.env.FRONTEND_URL = originalFrontendUrl;
}

let server;

function getAllowedOrigin(origin) {
    return new Promise((resolve, reject) => {
        const request = http.request({
            hostname: '127.0.0.1',
            port: server.address().port,
            path: '/api/auth/login',
            method: 'OPTIONS',
            headers: {
                Origin: origin,
                'Access-Control-Request-Method': 'POST',
                'Access-Control-Request-Headers': 'content-type'
            }
        }, response => {
            response.resume();
            response.on('end', () => {
                resolve(response.headers['access-control-allow-origin'] || null);
            });
        });

        request.on('error', reject);
        request.end();
    });
}

beforeAll(async () => {
    await new Promise(resolve => {
        server = app.listen(0, resolve);
    });
});

afterAll(async () => {
    await new Promise((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
    });
});

test.each([
    'http://localhost:8081',
    'http://127.0.0.1:8081',
    'https://banco-de-portugues.vercel.app'
])('allows the configured frontend origin %s', async origin => {
    await expect(getAllowedOrigin(origin)).resolves.toBe(origin);
});

test('does not allow an unconfigured origin', async () => {
    await expect(getAllowedOrigin('https://not-allowed.example')).resolves.toBeNull();
});
