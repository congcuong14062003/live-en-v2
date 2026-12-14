'use strict';
const { stats, createDeck } = require('./bank');
function answerKey(text) {
  return String(text ?? '').normalize('NFKC').trim().match(/^([A-D])[.!?]?$/i)?.[1]?.toUpperCase() || '';
}
function safeAvatarUrl(value) {
  if (typeof value !== 'string' || value.length > 1024) return '';
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; }
}

function createQuiz(clock = Date.now) {
  const deck = createDeck();
  const state = { status: 'idle', phase: 'idle', think: 15, reveal: 6,
    question: null, previous: null, sequence: 0,
    phaseStart: clock(), phaseDuration: 0, pausedAt: 0, voicePreviewRevision: 0,
    answers: [], firstCorrect: null };
  const scores = new Map();
  let correctThisQuestion = new Set();
  function startQuestion(now) {
    const old = state.question;
    state.previous = old ? { answer: old.answer, completed: old.completed, correctOption: old.correctOption } : null;
    state.question = deck.draw(old?.id);
    state.sequence++;
    state.firstCorrect = null; correctThisQuestion = new Set();
    state.phase = 'think'; state.phaseStart = now; state.phaseDuration = state.think;
  }
  function showAnswer(now) {
    state.phase = 'answer'; state.phaseStart = now; state.phaseDuration = state.reveal;
  }
  function advance(now = clock()) {
    if (state.status !== 'running') return;
    while (now - state.phaseStart >= state.phaseDuration * 1000) {
      const end = state.phaseStart + state.phaseDuration * 1000;
      if (state.phase === 'think') showAnswer(end);
      else startQuestion(end);
    }
  }
  function seconds(value, fallback, min, max) {
    const parsed = Number(value ?? fallback);
    return Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback;
  }
  function receiveComment(input) {
    const now = clock();
    // Advance before scoring, including the exact end of the reveal countdown.
    advance(now);
    const username = String(input?.username || '').replace(/^@/, '').replace(/[\r\n\t]/g, '').trim().slice(0, 30);
    const id = String(input?.id || username.toLowerCase()).trim().slice(0, 100);
    const name = String(input?.name || username || 'Người xem').replace(/[\r\n\t]/g, ' ').trim().slice(0, 28) || 'Người xem';
    const content = String(input?.content || '').replace(/[\r\n\t]/g, ' ').trim().slice(0, 60);
    if (!id || !content) return null;
    const selected = answerKey(content);
    const open = Boolean(state.question && state.status === 'running' && ['think', 'answer'].includes(state.phase));
    const correct = open && selected === state.question.correctOption;
    let points = 0;
    if (correct && !correctThisQuestion.has(id)) {
      points = state.firstCorrect ? 10 : 13;
      if (!state.firstCorrect) state.firstCorrect = name;
      correctThisQuestion.add(id);
      const old = scores.get(id) || { points: 0, correct: 0, username: '', avatar: '' };
      scores.set(id, { name, username: username || old.username, avatar: safeAvatarUrl(input.avatar) || old.avatar,
        points: old.points + points, correct: old.correct + 1 });
    }
    const status = !open ? state.status === 'paused' ? 'paused' : 'waiting'
      : correct ? points ? 'correct' : 'duplicate' : selected ? 'wrong' : 'chat';
    const result = { id, name, username, content, selected, correct, points, status, sequence: state.sequence, at: now };
    state.answers.unshift(result); state.answers = state.answers.slice(0, 8);
    return { ...result };
  }
  function leaderboard() {
    return [...scores].map(([id, value]) => ({ id, ...value }))
      .sort((a, b) => b.points - a.points || b.correct - a.correct || a.name.localeCompare(b.name, 'vi')).slice(0, 10);
  }
  function control(input) {
    const now = clock();
    advance(now);
    switch (input?.action) {
      case 'start':
        state.think = seconds(input.think, 15, 3, 60);
        state.reveal = seconds(input.reveal, 6, 1, 20);
        Object.assign(state, { status: 'running', question: null, previous: null });
        scores.clear(); state.answers = []; state.firstCorrect = null;
        deck.reset(); startQuestion(now); break;
      case 'pause':
        if (state.status !== 'running') return 'Quiz chưa chạy.';
        state.status = 'paused'; state.pausedAt = now; break;
      case 'resume':
        if (state.status !== 'paused') return 'Quiz chưa tạm dừng.';
        state.phaseStart += now - state.pausedAt; state.status = 'running'; break;
      case 'reveal':
        if (!state.question || state.phase !== 'think') return 'Không có câu hỏi chờ hiện đáp án.';
        showAnswer(now); if (state.status === 'paused') state.pausedAt = now; break;
      case 'next':
        if (!state.question) return 'Hãy bắt đầu quiz trước.';
        startQuestion(now); if (state.status === 'paused') state.pausedAt = now; break;
      case 'reset':
        Object.assign(state, { status: 'idle', phase: 'idle', question: null, previous: null, phaseDuration: 0 }); break;
      case 'preview-voice': state.voicePreviewRevision++; break;
      case 'clear-scores':
        scores.clear(); state.answers = []; break;
      case 'test-comment': {
        const name = String(input.name || '').trim();
        if (!name || !String(input.content || '').trim()) return 'Nhập tên người chơi và bình luận thử.';
        receiveComment({ id: `test:${name.normalize('NFKC').toLowerCase()}`, name, content: input.content }); break;
      }
      default: return 'Thao tác không hợp lệ.';
    }
    return null;
  }
  function snapshot() {
    const now = clock(); advance(now);
    const elapsed = ((state.status === 'paused' ? state.pausedAt : now) - state.phaseStart) / 1000;
    const question = state.question && { id: state.question.id, level: state.question.level, sentence: state.question.sentence, options: state.question.options.slice(),
      ...(state.phase === 'answer' ? { answer: state.question.answer, correctOption: state.question.correctOption,
        completed: state.question.completed, topic: state.question.topic, explanation: state.question.explanation } : {}) };
    return { ...state, question, answers: state.answers.map(answer => ({ ...answer })), leaderboard: leaderboard(),
      acceptingAnswers: Boolean(question && state.status === 'running' && ['think', 'answer'].includes(state.phase)),
      remaining: state.phase === 'idle' ? 0 : Math.max(0, state.phaseDuration - elapsed), duration: state.phaseDuration, total: stats.total };
  }
  return { control, snapshot, advance, receiveComment };
}
module.exports = { createQuiz, answerKey, safeAvatarUrl };
