'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { stats } = require('./bank');
const { createQuiz } = require('./quiz');
const { createTikTokChat } = require('./tiktok');
const PORT = Number(process.env.PORT || 8096);
const HOST = process.env.QUIZ_HOST === '0.0.0.0' ? '0.0.0.0' : '127.0.0.1';
const quiz = createQuiz();
const voices = new Map(require('./data/voice-manifest.json').entries.map(entry => [entry.id, entry]));
quiz.control({ action: 'start' });
const clients = new Set();
const chat = createTikTokChat({ receiveComment: quiz.receiveComment, onChange: broadcast });
function snapshot() { return { ...quiz.snapshot(), chat: chat.snapshot() }; }
const assets = new Map([
  ['/admin.html', 'text/html; charset=utf-8'], ['/live.html', 'text/html; charset=utf-8'],
  ['/admin.js', 'text/javascript; charset=utf-8'], ['/live.js', 'text/javascript; charset=utf-8'],
  ['/audio.js', 'text/javascript; charset=utf-8'],
  ['/live.css', 'text/css; charset=utf-8'], ['/admin.css', 'text/css; charset=utf-8'],
  ['/sources.html', 'text/html; charset=utf-8'], ['/data/SOURCES.md', 'text/plain; charset=utf-8'],
  ['/assets/chill-loop.m4a', 'audio/mp4'], ['/assets/answer-chime.m4a', 'audio/mp4'],
  ['/assets/rose-satin.jpg', 'image/jpeg'], ['/next.mp3', 'audio/mpeg'],
  ...['latin', 'latin-ext', 'vietnamese'].map(name => [`/fonts/nunito-${name}-wght-normal.woff2`, 'font/woff2']),
]);
function json(res, code, value) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}
function broadcast() {
  const data = `data: ${JSON.stringify(snapshot())}\n\n`;
  for (const res of clients) {
    try { if (!res.destroyed) res.write(data); else clients.delete(res); } catch { clients.delete(res); }
  }
}
function isLoopback(address) {
  return ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(address);
}
const localPaths = new Set(['/admin.html', '/admin.js', '/admin.css', '/control', '/state', '/bank-stats']);
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  if (localPaths.has(url.pathname) && !isLoopback(req.socket.remoteAddress)) return json(res, 403, { error: 'Trang điều khiển chỉ mở trên máy tính qua 127.0.0.1.' });
  const voiceMatch = url.pathname.match(/^\/voice\/(grammar-\d{3,}|preview)\.wav$/);
  if (req.method === 'GET' && voiceMatch) {
    const id = voiceMatch[1], entry = voices.get(id), current = quiz.snapshot();
    if (!entry) return json(res, 404, { error: 'Chưa có giọng đọc cho câu này.' });
    if (id !== 'preview' && (current.phase !== 'answer' || current.question?.id !== id)) return json(res, 403, { error: 'Giọng đọc chỉ mở khi hiện đáp án.' });
    if (id !== 'preview' && entry.text !== current.question.completed) return json(res, 409, { error: 'Hãy chạy BUILD_VOICES.bat sau khi sửa câu hỏi.' });
    fs.readFile(path.join(__dirname, 'assets', 'voices', `${id}.wav`), (error, bytes) => {
      if (error) return json(res, 404, { error: 'Không đọc được file giọng đọc.' });
      res.writeHead(200, { 'Content-Type': 'audio/wav', 'Content-Length': bytes.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); res.end(bytes);
    }); return;
  }
  if (req.method === 'GET' && url.pathname === '/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    clients.add(res); res.write(`data: ${JSON.stringify(snapshot())}\n\n`);
    res.on('close', () => clients.delete(res)); return;
  }
  if (req.method === 'GET' && url.pathname === '/state') return json(res, 200, snapshot());
  if (req.method === 'GET' && url.pathname === '/bank-stats') return json(res, 200, stats);
  if (req.method === 'POST' && url.pathname === '/control') {
    if (req.headers.origin && req.headers.origin !== `http://${req.headers.host}`) return json(res, 403, { error: 'Origin không hợp lệ.' });
    let body = '', oversized = false;
    req.on('data', chunk => { body += chunk; if (body.length > 4096) { oversized = true; req.destroy(); } });
    req.on('end', () => {
      if (oversized) return;
      let input; try { input = JSON.parse(body); } catch { return json(res, 400, { error: 'JSON không hợp lệ.' }); }
      const error = input?.action === 'connect-chat' ? chat.connect(input.username)
        : input?.action === 'disconnect-chat' ? (chat.disconnect(), null) : quiz.control(input);
      if (error) return json(res, 400, { error });
      broadcast(); json(res, 200, snapshot());
    }); return;
  }
  if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' });
  const file = url.pathname === '/' ? '/live.html' : url.pathname;
  if (!assets.has(file)) return json(res, 404, { error: 'Not found' });
  fs.readFile(path.join(__dirname, file.slice(1)), (error, bytes) => {
    if (error) return json(res, 500, { error: 'Không đọc được file.' });
    res.writeHead(200, { 'Content-Type': assets.get(file), 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); res.end(bytes);
  });
});
server.on('close', () => chat.disconnect(false));
if (require.main === module) {
  const timer = setInterval(broadcast, 200);
  server.on('close', () => clearInterval(timer));
  server.on('error', error => { console.error(error.code === 'EADDRINUSE' ? `Cong ${PORT} dang duoc su dung. Hay dong ban quiz cu truoc.` : error); process.exitCode = 1; clearInterval(timer); });
  server.listen(PORT, HOST, () => {
    console.log(`QUIZ DIEN TU - ${stats.total} cau ngu phap - tu dong chay`);
    console.log(`MAN HINH: http://127.0.0.1:${PORT}/live.html`);
    console.log(`DIEU KHIEN: http://127.0.0.1:${PORT}/admin.html`);
    if (HOST === '0.0.0.0') {
      for (const [name, entries] of Object.entries(os.networkInterfaces())) {
        for (const item of entries) if (item.family === 'IPv4' && !item.internal) console.log(`DIEN THOAI (${name}): http://${item.address}:${PORT}/live.html`);
      }
      console.log('Dien thoai va may tinh can cung Wi-Fi. Giu cua so nay mo.');
    }
  });
}
module.exports = { server, quiz, chat, snapshot };
