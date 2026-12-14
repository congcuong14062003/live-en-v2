'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createQuiz, answerKey, safeAvatarUrl } = require('./quiz');
const rows = Object.values(require('./bank').bank).flat();
function harness() {
  let now = 0;
  const quiz = createQuiz(() => now);
  quiz.control({ action: 'start', think: 15, reveal: 6 });
  const letter = () => {
    const q = quiz.snapshot().question;
    return 'ABCD'[q.options.indexOf(rows.find(row => row.id === q.id).answer)];
  };
  return { quiz, letter, at: value => { now = value; }, send: (id, content = letter(), extra = {}) => quiz.receiveComment({ id, name: id, content, ...extra }) };
}
test('A–D parsing matches the reference: case, full-width letters and one punctuation mark', () => {
  for (const [input, expected] of [[' a! ', 'A'], ['b.', 'B'], ['C?', 'C'], ['Ｄ', 'D'], ['A', 'A']]) assert.equal(answerKey(input), expected);
  for (const input of ['', null, 'AB', 'a!!', 'goes', '1', '<b>A</b>']) assert.equal(answerKey(input), '');
});
test('first correct wins 13; later correct wins 10; wrong guesses do not consume the scoring chance', () => {
  const h = harness(); const wrong = [...'ABCD'].find(x => x !== h.letter());
  assert.equal(h.send('Minh', wrong).status, 'wrong');
  assert.equal(h.send('Minh').points, 13); assert.equal(h.send('Lan').points, 10);
  assert.equal(h.send('Minh').status, 'duplicate');
  assert.deepEqual(h.quiz.snapshot().leaderboard.map(x => [x.id, x.points, x.correct]), [['Minh', 13, 1], ['Lan', 10, 1]]);
});
test('the complete reveal countdown remains open; correct users from the think phase cannot score twice', () => {
  const h = harness(); const questionId = h.quiz.snapshot().question.id; h.at(14999); assert.equal(h.send('Sớm').points, 13);
  h.at(15000); assert.equal(h.send('Sau khi mở đáp án').points, 10);
  assert.equal(h.quiz.snapshot().phase, 'answer'); assert.equal(h.quiz.snapshot().remaining, 6);
  assert.equal(h.quiz.snapshot().acceptingAnswers, true); assert.equal(h.send('Sớm').status, 'duplicate');
  h.at(20999); assert.equal(h.send('Cuối khoảng bù trễ').points, 10);
  assert.equal(h.quiz.snapshot().question.id, questionId); assert.ok(h.quiz.snapshot().remaining > 0);
});
test('a first correct comment during reveal still earns 13 points', () => {
  const h = harness(); h.at(17000);
  assert.equal(h.send('Người đến trễ').points, 13); assert.equal(h.send('Tiếp theo').points, 10);
});
test('at the exact reveal cutoff a comment is judged against the new question, never the old one', () => {
  const h = harness(); const previousId = h.quiz.snapshot().question.id, oldLetter = h.letter();
  h.at(20999); h.send('Minh');
  h.at(21000); const currentLetter = h.letter();
  const result = h.send('Minh', oldLetter);
  assert.notEqual(h.quiz.snapshot().question.id, previousId); assert.equal(result.sequence, 2);
  assert.equal(result.points, currentLetter === oldLetter ? 13 : 0);
  assert.equal(h.quiz.snapshot().phase, 'think');
});
test('pause rejects scoring in both phases and resume preserves the same question and awarded users', () => {
  const h = harness(); h.send('Minh'); h.at(5000); h.quiz.control({ action: 'pause' });
  h.at(60000); assert.equal(h.send('Lan').status, 'paused'); assert.equal(h.quiz.snapshot().remaining, 10);
  h.quiz.control({ action: 'resume' }); assert.equal(h.send('Minh').status, 'duplicate'); assert.equal(h.send('Lan').points, 10);
  h.quiz.control({ action: 'reveal' }); h.quiz.control({ action: 'pause' });
  assert.equal(h.send('Nam').status, 'paused'); assert.equal(h.quiz.snapshot().acceptingAnswers, false);
  h.quiz.control({ action: 'resume' }); assert.equal(h.send('Nam').points, 10);
});
test('score clearing blocks farming the same question; a new question and a new start reset per-question eligibility', () => {
  const h = harness(); h.send('Minh'); h.quiz.control({ action: 'clear-scores' });
  assert.equal(h.quiz.snapshot().leaderboard.length, 0); assert.equal(h.send('Minh').status, 'duplicate');
  h.quiz.control({ action: 'next' }); assert.equal(h.send('Minh').points, 13);
  h.quiz.control({ action: 'start' }); assert.equal(h.quiz.snapshot().leaderboard.length, 0);
  assert.equal(h.quiz.snapshot().answers.length, 0); assert.equal(h.send('Minh').points, 13);
  h.quiz.control({ action: 'reset' }); assert.equal(h.send('Lan', 'A').status, 'waiting');
  assert.equal(h.quiz.snapshot().leaderboard[0].points, 13);
});
test('stable account IDs control duplicates; avatars are safe; score snapshots cannot mutate stored points', () => {
  const h = harness();
  h.send('__proto__', h.letter(), { name: '  ', username: 'nguoixem', avatar: 'javascript:alert(1)' });
  assert.equal(h.quiz.snapshot().leaderboard[0].points, 13);
  assert.equal(h.send('other', h.letter(), { name: '  ' }).points, 10);
  assert.equal(h.send('__proto__', h.letter(), { name: 'Tên đã đổi' }).status, 'duplicate');
  assert.equal(safeAvatarUrl('http://example.com/a.jpg'), ''); assert.equal(safeAvatarUrl('https://example.com/a.jpg'), 'https://example.com/a.jpg');
  const snapshot = h.quiz.snapshot(); snapshot.leaderboard[0].points = 999; snapshot.answers[0].points = 999;
  assert.equal(h.quiz.snapshot().leaderboard[0].points, 13); assert.notEqual(h.quiz.snapshot().answers[0].points, 999);
});
test('top 10 and recent comments are bounded; local test comments use the same scoring rules', () => {
  const h = harness();
  for (let i = 0; i < 30; i++) h.send(`Người ${i}`);
  assert.equal(h.quiz.snapshot().leaderboard.length, 10); assert.equal(h.quiz.snapshot().answers.length, 8);
  assert.equal(h.quiz.control({ action: 'test-comment', name: 'Thử', content: h.letter() }), null);
  assert.equal(h.quiz.snapshot().answers[0].points, 10);
  h.quiz.control({ action: 'test-comment', name: 'THỬ', content: h.letter() });
  assert.equal(h.quiz.snapshot().answers[0].status, 'duplicate');
  assert.ok(h.quiz.control({ action: 'test-comment', name: '', content: 'A' }));
});
