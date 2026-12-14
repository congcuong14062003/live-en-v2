'use strict';
const $ = id => document.getElementById(id);
const url = `${location.origin}/live.html`;
$('live-url').textContent = url;
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(url); $('feedback').textContent = 'Đã sao chép đường dẫn.'; } catch { $('feedback').textContent = 'Hãy chọn và sao chép đường dẫn phía trên.'; } };
async function control(action) {
  const body = { action };
  if (action === 'start') {
    for (const id of ['think', 'reveal']) if (!$(id).reportValidity()) return;
    Object.assign(body, { think: Number($('think').value), reveal: Number($('reveal').value) });
  }
  if (action === 'connect-chat') {
    if (!$('tiktok-username').reportValidity()) return;
    body.username = $('tiktok-username').value;
  }
  if (action === 'test-comment') {
    for (const id of ['test-name', 'test-content']) if (!$(id).reportValidity()) return;
    body.name = $('test-name').value; body.content = $('test-content').value;
  }
  try {
    const response = await fetch('/control', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const result = await response.json(); if (!response.ok) throw new Error(result.error);
    $('feedback').textContent = 'Đã cập nhật quiz.';
  } catch (e) { $('feedback').textContent = `Lỗi: ${e.message}`; }
}
for (const action of ['start', 'pause', 'resume', 'next', 'reset', 'preview-voice', 'connect-chat', 'disconnect-chat', 'test-comment', 'clear-scores']) $(action).onclick = () => control(action);
$('reveal-now').onclick = () => control('reveal');
let initialized = false, lastLeaders = '';
const commentLabels = { correct: 'đúng', wrong: 'sai', duplicate: 'đã tính điểm ở câu này', paused: 'đang tạm dừng', waiting: 'quiz chưa chạy', chat: 'không phải đáp án A–D', invalid: 'bình luận không hợp lệ' };
const events = new EventSource('/events');
events.onmessage = event => {
  const s = JSON.parse(event.data);
  if (!initialized) { $('think').value = s.think; $('reveal').value = s.reveal; $('tiktok-username').value = s.chat.username; initialized = true; }
  $('total').textContent = s.total.toLocaleString('vi-VN');
  $('running').textContent = s.status === 'running' ? 'Đang chạy' : s.status === 'paused' ? 'Tạm dừng' : 'Đã dừng';
  $('status').textContent = s.question ? `${s.question.level} · ${s.status === 'paused' ? 'Tạm dừng, không chấm điểm' : s.phase === 'think' ? 'Đang suy nghĩ, nhận đáp án' : 'Đang hiện đáp án, VẪN CHẤM ĐIỂM'} · Còn ${Math.ceil(s.remaining)} giây` : 'Đã dừng quiz. Bấm Bắt đầu để chạy lại.';
  $('pause').disabled = s.status !== 'running'; $('resume').disabled = s.status !== 'paused'; $('next').disabled = !s.question; $('reveal-now').disabled = !s.question || s.phase !== 'think';
  $('chat-status').textContent = s.chat.message; $('chat-status').className = `chat-status ${s.chat.status}`;
  $('chat-count').textContent = `Đã nhận ${s.chat.received.toLocaleString('vi-VN')} bình luận thật.`;
  $('chat-lag').textContent = `Độ trễ TikTok → app: ${s.chat.deliveryLagMs === null ? 'chưa đo được' : `${(s.chat.deliveryLagMs / 1000).toFixed(1)} giây (ước tính)`}.`;
  const last = s.chat.lastComment;
  $('last-comment').textContent = last ? `${last.name}: ${last.content} · ${commentLabels[last.status] || last.status}${last.points ? ` (+${last.points} điểm)` : ''}` : 'Chưa có bình luận thật.';
  $('connect-chat').disabled = s.chat.status === 'connecting';
  $('disconnect-chat').disabled = s.chat.status === 'disconnected';
  const leadersView = JSON.stringify(s.leaderboard);
  if (lastLeaders !== leadersView) {
    lastLeaders = leadersView;
    $('score-board').replaceChildren(...(s.leaderboard.length ? s.leaderboard.map((entry, index) => {
      const row = document.createElement('div'); row.className = 'score-row';
      const identity = document.createElement('span'); identity.textContent = `${index + 1}. ${entry.name}`;
      if (entry.username) { const username = document.createElement('small'); username.textContent = `@${entry.username}`; identity.append(username); }
      row.append(identity, Object.assign(document.createElement('span'), { textContent: entry.correct }), Object.assign(document.createElement('span'), { textContent: entry.points }));
      return row;
    }) : [Object.assign(document.createElement('p'), { className: 'hint', textContent: 'Chưa có người chơi.' })]));
  }
};
events.onerror = () => { $('status').textContent = 'Mất kết nối. Kiểm tra cửa sổ START_QUIZ.bat.'; };
