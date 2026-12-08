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
  try {
    const response = await fetch('/control', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const result = await response.json(); if (!response.ok) throw new Error(result.error);
    $('feedback').textContent = 'Đã cập nhật quiz.';
  } catch (e) { $('feedback').textContent = `Lỗi: ${e.message}`; }
}
for (const action of ['start', 'pause', 'resume', 'next', 'reset', 'preview-voice']) $(action).onclick = () => control(action);
$('reveal-now').onclick = () => control('reveal');
let initialized = false;
const events = new EventSource('/events');
events.onmessage = event => {
  const s = JSON.parse(event.data);
  if (!initialized) { $('think').value = s.think; $('reveal').value = s.reveal; initialized = true; }
  $('total').textContent = s.total.toLocaleString('vi-VN');
  $('running').textContent = s.status === 'running' ? 'Đang chạy' : s.status === 'paused' ? 'Tạm dừng' : 'Đã dừng';
  $('status').textContent = s.question ? `${s.question.level} · ${s.phase === 'think' ? 'Đang suy nghĩ' : 'Đang hiện đáp án'} · Còn ${Math.ceil(s.remaining)} giây` : 'Đã dừng quiz. Bấm Bắt đầu để chạy lại.';
  $('pause').disabled = s.status !== 'running'; $('resume').disabled = s.status !== 'paused'; $('next').disabled = !s.question; $('reveal-now').disabled = !s.question || s.phase !== 'think';
};
events.onerror = () => { $('status').textContent = 'Mất kết nối. Kiểm tra cửa sổ START_QUIZ.bat.'; };
