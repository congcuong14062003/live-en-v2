'use strict';
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const muted = params.get('mute') === '1';
const requestedVolume = Number(params.get('volume') ?? '0.65');
const volume = Number.isFinite(requestedVolume) ? Math.max(0, Math.min(1, requestedVolume)) : 0.65;
const audio = createQuizAudio({ muted, volume,
  onUnlockNeeded: needed => { $('sound-unlock').hidden = !needed; },
  onError: message => { $('audio-status').textContent = message; $('audio-status').hidden = false; },
  onState: status => {
    if (status.context) $('stage').dataset.audioState = status.context;
    if (status.voice) {
      $('stage').dataset.voiceState = status.voice;
      if (status.voice === 'playing') $('audio-status').hidden = true;
    }
  },
});
$('sound-unlock').onclick = async () => {
  await audio.unlock();
  if (state?.status === 'running' && state.phase === 'answer') void audio.speak(state.question.id);
};
function box(cls, text) { const el = document.createElement('span'); el.className = cls; el.textContent = text; return el; }
function renderSentence(q, revealed) {
  const [before, after] = q.sentence.split('____');
  const text = document.createElement('p');
  text.append(document.createTextNode(before), box(revealed ? 'gap solved' : 'gap', revealed ? q.answer : '____'), document.createTextNode(after));
  $('sentence').replaceChildren(text);
  const length = revealed ? q.completed.length : q.sentence.length;
  $('sentence').className = 'sentence' + (length > 96 ? ' very-long' : length > 72 ? ' long' : '');
}
let state, received = 0, lastView = '', lastPhase = '', lastTick = -1, lastVoiceRevision;
function render(s) {
  const preview = lastVoiceRevision !== undefined && lastVoiceRevision !== s.voicePreviewRevision;
  lastVoiceRevision = s.voicePreviewRevision;
  state = s; received = performance.now(); $('disconnect').hidden = true;
  const q = s.question, revealed = s.phase === 'answer';
  $('card').classList.toggle('revealed', revealed);
  if (!q) {
    $('sentence').textContent = 'Sẵn sàng luyện ngữ pháp?'; $('sentence').className = 'sentence long';
    $('choices').replaceChildren(); $('level').textContent = 'A1–C2';
    $('answer-line').textContent = 'Bấm Bắt đầu trong trang điều khiển'; $('prompt').textContent = 'Mỗi câu một chút tiến bộ';
    $('explanation').classList.remove('learn'); $('explanation-label').textContent = 'CÙNG HỌC MỖI NGÀY'; $('explanation-text').textContent = 'Bắt đầu quiz từ trang điều khiển để luyện điền từ vào chỗ trống.';
    $('previous').replaceChildren(box('', 'Nhớ ngữ pháp qua từng câu hỏi'));
    $('footer-state').textContent = 'Đã dừng'; $('seconds').textContent = '—'; $('timer-label').textContent = 'CHỜ BẮT ĐẦU'; $('fill').style.transform = 'scaleX(0)';
    lastView = ''; lastPhase = ''; audio.setRunning(false); if (preview) void audio.speak('preview'); return;
  }
  $('level').textContent = q.level;
  const view = `${s.sequence}|${s.phase}`;
  if (view !== lastView) {
    lastView = view;
    renderSentence(q, revealed);
    $('prompt').textContent = revealed ? 'Câu hoàn chỉnh · Cùng đọc và ghi nhớ' : 'Từ nào phù hợp với chỗ trống?';
    $('choices').replaceChildren(...q.options.map((word, i) => {
      const el = document.createElement('div'); el.className = 'choice' + (revealed ? word === q.answer ? ' correct' : ' dim' : '');
      el.append(box('choice-label', 'ABCD'[i]), box('choice-word', word)); return el;
    }));
    $('answer-line').replaceChildren(revealed ? Object.assign(document.createElement('strong'), { textContent: `Đáp án: ${q.correctOption} · ${q.answer}` }) : box('', 'Hãy chọn đáp án của bạn'));
    $('explanation').classList.toggle('learn', revealed);
    $('explanation-label').textContent = revealed ? `GHI NHỚ · ${q.topic}` : 'MẸO NHỎ MỖI NGÀY';
    $('explanation-text').textContent = revealed ? q.explanation : 'Đọc cả câu rồi chọn từ phù hợp với chỗ trống. Đáp án và giải thích sẽ xuất hiện khi hết giờ.';
    $('previous').replaceChildren(...(s.previous ? [box('', `CÂU TRƯỚC · ${s.previous.correctOption} · ${s.previous.answer}`), Object.assign(document.createElement('strong'), { textContent: s.previous.completed, lang: 'en' })] : [box('', 'CÙNG HỌC MỖI NGÀY'), Object.assign(document.createElement('strong'), { textContent: 'Nhớ ngữ pháp qua từng câu hỏi' })]));
  }
  $('footer-state').textContent = s.status === 'paused' ? 'Tạm dừng' : revealed ? 'Đang hiện đáp án' : 'Tự động chuyển câu';
  const phaseKey = `${s.sequence}|${s.phase}|${s.status}`;
  audio.setRunning(s.status === 'running');
  if (phaseKey !== lastPhase) {
    if (s.status === 'running' && revealed) audio.reveal(q.id);
    else if (s.status === 'running' && lastPhase && s.phase === 'think') audio.next();
    lastPhase = phaseKey; lastTick = -1;
  }
  if (preview) void audio.speak('preview');
}
function frame() {
  if (state?.question) {
    let remain = state.remaining;
    if (state.status === 'running') remain -= Math.max(0, performance.now() - received) / 1000;
    remain = Math.max(0, remain);
    $('fill').style.transform = `scaleX(${Math.min(1, remain / state.duration)})`;
    $('seconds').textContent = `${Math.ceil(remain)}s`;
    $('timer-label').textContent = state.status === 'paused' ? 'ĐÃ TẠM DỪNG' : state.phase === 'think' ? 'THỜI GIAN SUY NGHĨ' : 'CHUYỂN CÂU SAU';
    const tick = Math.ceil(remain);
    if (state.phase === 'think' && state.status === 'running' && tick !== lastTick) { if (tick > 0 && tick <= 5 && lastTick !== -1) audio.tick(tick); lastTick = tick; }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const events = new EventSource('/events');
events.onmessage = event => render(JSON.parse(event.data));
events.onerror = () => { $('disconnect').hidden = false; audio.setRunning(false); };
