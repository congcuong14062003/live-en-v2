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
function playerAvatar(player, className) {
  const initial = player ? Array.from(player.name)[0] || '?' : '?';
  const avatar = box(className, initial);
  if (player?.avatar) {
    const image = document.createElement('img'); image.alt = ''; image.referrerPolicy = 'no-referrer'; image.src = player.avatar;
    image.onerror = () => { avatar.textContent = initial; };
    avatar.replaceChildren(image);
  }
  return avatar;
}
function renderPodium(leaders) {
  $('podium').replaceChildren(...[1, 0, 2].map(index => {
    const player = leaders[index], rank = index + 1;
    const item = document.createElement('div'); item.className = `podium-item${rank === 1 ? ' first' : ''}`;
    item.dataset.rank = rank;
    item.setAttribute('aria-label', `Hạng ${rank}: ${player ? `${player.name}, ${player.points} điểm` : 'chưa có điểm'}`);
    const name = box('podium-name', player?.name || `Hạng ${rank}`);
    name.title = player ? `${player.name}${player.username ? ` · @${player.username}` : ''}` : '';
    item.append(box('podium-medal', ['👑', '🥈', '🥉'][index]), playerAvatar(player, 'podium-avatar'),
      name, box('podium-score', player ? `${player.points} điểm` : 'Chưa có điểm'));
    return item;
  }));
}
let lastLeaders = '', lastAnswers = '';
function renderScores(s) {
  const chatStatus = s.chat?.status || 'disconnected';
  $('chat-indicator').textContent = ({ connected: 'CHAT LIVE', connecting: 'ĐANG KẾT NỐI', error: 'LỖI KẾT NỐI' })[chatStatus] || 'CHƯA KẾT NỐI';
  $('chat-indicator').classList.toggle('offline', chatStatus !== 'connected');
  $('chat-indicator').title = s.chat?.message || '';
  const leadersView = JSON.stringify(s.leaderboard);
  if (leadersView !== lastLeaders) {
  lastLeaders = leadersView;
  renderPodium(s.leaderboard);
  $('leaderboard').replaceChildren(...(s.leaderboard.length ? s.leaderboard.slice(0, 3).map((player, index) => {
    const row = document.createElement('div'); row.className = 'rank-row';
    const avatar = playerAvatar(player, 'score-avatar');
    const identity = box('rank-identity', ''); identity.title = player.username ? `${player.name} · @${player.username}` : player.name;
    identity.append(box('rank-name', player.name), box('rank-correct', `${player.correct} câu đúng`));
    row.append(box('rank-place', index + 1), avatar, identity, box('rank-points', player.points));
    return row;
  }) : [box('community-empty', 'Chưa có người chơi')]));
  }
  const answersView = JSON.stringify(s.answers);
  if (answersView !== lastAnswers) {
  lastAnswers = answersView;
  $('answers').replaceChildren(...(s.answers.length ? s.answers.slice(0, 3).map(answer => {
    const row = document.createElement('div'); row.className = 'guess-row';
    const main = box('guess-main', ''); main.append(box('guess-name', answer.name), box('guess-content', answer.content));
    const label = answer.points ? `+${answer.points}` : ({ wrong: 'sai', duplicate: 'đã tính', paused: 'tạm dừng', waiting: 'chờ', chat: 'chat' }[answer.status] || '—');
    row.append(main, box(`guess-points${answer.points ? '' : ' neutral'}`, label)); return row;
  }) : [box('community-empty', 'Bình luận A, B, C hoặc D')]));
  }
}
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
  renderScores(s);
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
    $('answer-line').replaceChildren(revealed ? Object.assign(document.createElement('strong'), { textContent: `Đáp án: ${q.correctOption} · ${q.answer}` }) : box('', 'Bình luận A, B, C hoặc D để ghi điểm'));
    $('explanation').classList.toggle('learn', revealed);
    $('explanation-label').textContent = revealed ? `GHI NHỚ · ${q.topic}` : 'MẸO NHỎ MỖI NGÀY';
    $('explanation-text').textContent = revealed ? q.explanation : 'Đúng đầu tiên +13 điểm · Đúng tiếp theo +10 điểm. Mỗi người được điểm một lần/câu.';
    $('previous').replaceChildren(...(s.previous ? [box('', `CÂU TRƯỚC · ${s.previous.correctOption} · ${s.previous.answer}`), Object.assign(document.createElement('strong'), { textContent: s.previous.completed, lang: 'en' })] : [box('', 'CÙNG HỌC MỖI NGÀY'), Object.assign(document.createElement('strong'), { textContent: 'Nhớ ngữ pháp qua từng câu hỏi' })]));
  }
  $('footer-state').textContent = s.status === 'paused' ? 'Tạm dừng · Không chấm điểm' : revealed ? 'Vẫn chấm điểm đến khi chuyển câu' : 'Bình luận để ghi điểm';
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
    $('timer-label').textContent = state.status === 'paused' ? 'ĐÃ TẠM DỪNG' : state.phase === 'think' ? 'THỜI GIAN SUY NGHĨ' : 'VẪN NHẬN ĐÁP ÁN · CHUYỂN CÂU SAU';
    const tick = Math.ceil(remain);
    if (state.phase === 'think' && state.status === 'running' && tick !== lastTick) { if (tick > 0 && tick <= 5 && lastTick !== -1) audio.tick(tick); lastTick = tick; }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
renderPodium([]);
const events = new EventSource('/events');
events.onmessage = event => render(JSON.parse(event.data));
events.onerror = () => { $('disconnect').hidden = false; audio.setRunning(false); };
