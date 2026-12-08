'use strict';
const { stats, createDeck } = require('./bank');

function createQuiz(clock = Date.now) {
  const deck = createDeck();
  const state = { status: 'idle', phase: 'idle', think: 15, reveal: 6,
    question: null, previous: null, sequence: 0,
    phaseStart: clock(), phaseDuration: 0, pausedAt: 0, voicePreviewRevision: 0 };
  function startQuestion(now) {
    const old = state.question;
    state.previous = old ? { answer: old.answer, completed: old.completed, correctOption: old.correctOption } : null;
    state.question = deck.draw(old?.id);
    state.sequence++;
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
  function control(input) {
    const now = clock();
    advance(now);
    switch (input?.action) {
      case 'start':
        state.think = seconds(input.think, 15, 3, 60);
        state.reveal = seconds(input.reveal, 6, 1, 20);
        Object.assign(state, { status: 'running', question: null, previous: null });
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
    return { ...state, question, remaining: state.phase === 'idle' ? 0 : Math.max(0, state.phaseDuration - elapsed), duration: state.phaseDuration, total: stats.total };
  }
  return { control, snapshot, advance };
}
module.exports = { createQuiz };
