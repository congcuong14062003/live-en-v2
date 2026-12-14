'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createQuiz } = require('./quiz');
const { bank, stats, withChoices, createDeck } = require('./bank');
const rows = Object.values(bank).flat();

test('grammar bank covers six levels with unique sentences, one gap and four reviewed choices', () => {
  assert.equal(stats.total, rows.length);
  assert.equal(stats.total, 2000);
  assert.deepEqual(stats.byLevel, { A1: 334, A2: 334, B1: 333, B2: 333, C1: 333, C2: 333 });
  assert.equal(new Set(rows.map(q => q.id)).size, rows.length);
  assert.equal(new Set(rows.map(q => q.sentence)).size, rows.length);
  for (const level of Object.keys(bank)) assert.ok(new Set(bank[level].map(q => q.topic)).size >= 25, level);
  const fs = require('node:fs');
  const core = fs.readFileSync('data/questions-core.tsv', 'utf8').trim().split(/\r?\n/);
  const complete = fs.readFileSync('data/questions.tsv', 'utf8').trim().split(/\r?\n/);
  assert.equal(core.length, 121); assert.deepEqual(complete.slice(0, core.length), core);
  const manifest = require('./data/question-bank-manifest.json');
  assert.equal(manifest.total, 2000); assert.equal(manifest.additions, 1880);
  assert.ok(manifest.families.length >= 150);
  for (const family of manifest.families) assert.ok(family.added >= 10, `${family.level}/${family.topic}`);
  for (const row of rows) {
    assert.equal(row.sentence.split('____').length, 2, row.id);
    assert.equal(new Set(row.choices).size, 4, row.id);
    for (const field of [row.sentence, row.topic, row.explanation, ...row.choices]) {
      assert.equal(field, field.trim(), row.id);
      assert.equal(field, field.normalize('NFC'), row.id);
      assert.doesNotMatch(field, /undefined|\bTODO\b|\ufffd|<[^>]+>/i, row.id);
    }
    // These bounds protect readability on the portrait stream.
    assert.ok(row.sentence.length <= 120, row.id);
    assert.ok(row.explanation.length <= 150, row.id);
    assert.ok(row.choices.every(choice => choice.length <= 18), row.id);
    for (let attempt = 0; attempt < 4; attempt++) {
      const q = withChoices(row);
      assert.equal(q.options['ABCD'.indexOf(q.correctOption)], row.answer);
      assert.equal(q.completed, row.sentence.replace('____', row.answer));
      assert.equal(q.choices, undefined);
      assert.equal(q.completed.includes('____'), false);
    }
  }
});

test('think phase hides the solution; reveal fills the sentence and includes the explanation', () => {
  let now = 1000;
  const quiz = createQuiz(() => now);
  quiz.control({ action: 'start' });
  let s = quiz.snapshot();
  assert.equal(s.status, 'running'); assert.equal(s.phase, 'think'); assert.equal(s.remaining, 15);
  assert.ok(s.question.sentence.includes('____'));
  for (const key of ['answer', 'completed', 'correctOption', 'explanation', 'topic', 'choices']) assert.equal(s.question[key], undefined, key);
  now += 14999; assert.equal(quiz.snapshot().phase, 'think');
  now++; s = quiz.snapshot();
  assert.equal(s.phase, 'answer'); assert.equal(s.remaining, 6);
  assert.equal(s.question.options['ABCD'.indexOf(s.question.correctOption)], s.question.answer);
  assert.ok(s.question.explanation); assert.ok(s.question.topic);
  const previous = s.question;
  now += 6000; s = quiz.snapshot();
  assert.equal(s.phase, 'think'); assert.equal(s.sequence, 2);
  assert.equal(s.previous.completed, previous.completed);
  assert.equal(s.previous.answer, previous.answer);
  assert.notEqual(s.question.id, previous.id);
  now += 21 * 21000;
  assert.equal(quiz.snapshot().sequence, 23);
});

test('pause freezes both phases; next and reveal while paused remain paused', () => {
  let now = 0;
  const quiz = createQuiz(() => now); quiz.control({ action: 'start' });
  now = 4500; quiz.control({ action: 'pause' });
  now += 60000; assert.equal(quiz.snapshot().remaining, 10.5);
  quiz.control({ action: 'resume' }); now += 10500; assert.equal(quiz.snapshot().phase, 'answer');
  now += 1000; quiz.control({ action: 'pause' }); now += 10000; assert.equal(quiz.snapshot().remaining, 5);
  quiz.control({ action: 'next' }); assert.equal(quiz.snapshot().status, 'paused'); assert.equal(quiz.snapshot().remaining, 15);
  quiz.control({ action: 'reveal' }); assert.equal(quiz.snapshot().remaining, 6); assert.equal(quiz.snapshot().status, 'paused');
  quiz.control({ action: 'resume' }); now += 6000; assert.equal(quiz.snapshot().phase, 'think');
  quiz.control({ action: 'reset' }); assert.equal(quiz.snapshot().question, null); assert.equal(quiz.snapshot().remaining, 0);
  assert.ok(quiz.control({ action: 'next' })); assert.ok(quiz.control({ action: 'pause' }));
  assert.ok(quiz.control({ action: 'resume' })); assert.ok(quiz.control({ action: 'reveal' })); assert.ok(quiz.control(null));
  assert.equal(quiz.control({ action: 'preview-voice' }), null); assert.equal(quiz.snapshot().voicePreviewRevision, 1);
});

test('settings stay finite and within supported ranges; restart clears previous question', () => {
  const quiz = createQuiz(() => 0);
  quiz.control({ action: 'start', think: 'Infinity', reveal: 'bad' });
  assert.equal(quiz.snapshot().think, 15); assert.equal(quiz.snapshot().reveal, 6);
  quiz.control({ action: 'start', think: 0, reveal: 100 });
  assert.equal(quiz.snapshot().think, 3); assert.equal(quiz.snapshot().reveal, 20);
  quiz.control({ action: 'next' }); assert.ok(quiz.snapshot().previous);
  quiz.control({ action: 'start', think: 20, reveal: 8 });
  assert.equal(quiz.snapshot().previous, null); assert.equal(quiz.snapshot().remaining, 20);
});

test('automatic play covers the entire bank twice without skipping or repeating at the boundary', () => {
  let now = 0, previousId;
  const quiz = createQuiz(() => now);
  quiz.control({ action: 'start', think: 3, reveal: 1 });
  const expected = rows.map(q => q.id).sort();
  for (let cycle = 0; cycle < 2; cycle++) {
    const seen = new Set();
    for (let i = 0; i < stats.total; i++) {
      now += 3000;
      const s = quiz.snapshot(); assert.equal(s.phase, 'answer');
      assert.notEqual(s.question.id, previousId); assert.ok(!seen.has(s.question.id));
      seen.add(s.question.id); previousId = s.question.id;
      now += 1000; assert.equal(quiz.snapshot().phase, 'think');
    }
    assert.deepEqual([...seen].sort(), expected);
  }
});

test('boundary repeat prevention swaps instead of dropping a question, even with identical answer words', () => {
  const deck = createDeck(() => .999999);
  const first = deck.draw(rows[0].id); assert.notEqual(first.id, rows[0].id);
  assert.equal(deck.draw(first.id).id, rows[0].id);
  const seen = new Set([first.id, rows[0].id]);
  for (let i = 2; i < stats.total; i++) { const q = deck.draw(); assert.ok(!seen.has(q.id)); seen.add(q.id); }
  assert.equal(seen.size, stats.total); assert.notEqual(deck.draw(rows[0].id).id, rows[0].id);
});

test('HTTP assets, controls and SSE work; raw answers stay private and LAN clients are view-only', async () => {
  const { server } = require('./server');
  await new Promise(resolve => server.listen(0, '0.0.0.0', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const control = (action, extra = {}) => fetch(base + '/control', { method: 'POST', body: JSON.stringify({ action, ...extra }) });
  try {
    for (const path of ['/', '/live.html', '/admin.html', '/sources.html', '/data/SOURCES.md', '/live.js', '/audio.js', '/live.css', '/admin.js', '/admin.css', '/assets/rose-satin.jpg', '/assets/chill-loop.m4a', '/assets/answer-chime.m4a', '/next.mp3', '/fonts/nunito-latin-wght-normal.woff2', '/fonts/nunito-vietnamese-wght-normal.woff2', '/fonts/nunito-latin-ext-wght-normal.woff2', '/voice/preview.wav']) {
      const res = await fetch(base + path); assert.equal(res.status, 200, path); assert.ok((await res.arrayBuffer()).byteLength > 0);
    }
    assert.equal((await (await fetch(base + '/state')).json()).status, 'running');
    assert.equal((await (await fetch(base + '/bank-stats')).json()).total, stats.total);
    for (const path of ['/data/questions.tsv', '/bank.js', '/quiz.js', '/server.js']) assert.equal((await fetch(base + path)).status, 404, path);
    assert.equal((await control('start', { think: 60 })).status, 200);
    const beforeReveal = await (await fetch(base + '/state')).json();
    assert.equal((await fetch(`${base}/voice/${beforeReveal.question.id}.wav`)).status, 403);
    await control('reveal');
    const voice = await fetch(`${base}/voice/${beforeReveal.question.id}.wav`);
    assert.equal(voice.status, 200); assert.equal(voice.headers.get('content-type'), 'audio/wav');
    assert.equal(Buffer.from(await voice.arrayBuffer()).toString('ascii', 0, 4), 'RIFF');
    assert.equal((await fetch(base + '/voice/grammar-99999.wav')).status, 404);
    await control('start', { think: 60 });
    const stream = await fetch(base + '/events'); assert.match(stream.headers.get('content-type'), /text\/event-stream/);
    const reader = stream.body.getReader();
    const data = new TextDecoder().decode((await reader.read()).value);
    assert.match(data, /^data: /);
    const snapshot = JSON.parse(data.slice(6).trim()); assert.equal(snapshot.question.answer, undefined); assert.ok(snapshot.question.sentence.includes('____'));
    assert.equal(snapshot.acceptingAnswers, true); assert.equal(snapshot.chat.received, 0);
    const letter = 'ABCD'[snapshot.question.options.indexOf(rows.find(row => row.id === snapshot.question.id).answer)];
    const firstScore = await control('test-comment', { name: 'Người thử sớm', content: letter });
    assert.equal((await firstScore.json()).leaderboard[0].points, 13);
    const scorePush = new TextDecoder().decode((await reader.read()).value);
    assert.equal(JSON.parse(scorePush.slice(6).trim()).leaderboard[0].points, 13); await reader.cancel();
    await control('reveal');
    const graceScore = await (await control('test-comment', { name: 'Người thử bù trễ', content: letter })).json();
    assert.equal(graceScore.phase, 'answer'); assert.equal(graceScore.acceptingAnswers, true);
    assert.equal(graceScore.leaderboard.find(row => row.name === 'Người thử bù trễ').points, 10);
    assert.equal(graceScore.chat.received, 0);
    const repeated = await (await control('test-comment', { name: 'Người thử sớm', content: letter })).json();
    assert.equal(repeated.answers[0].status, 'duplicate');
    assert.equal((await control('connect-chat', { username: 'https://tiktok.com/@invalid' })).status, 400);
    assert.equal((await control('disconnect-chat')).status, 200);
    await control('start');
    for (const action of ['pause', 'reveal', 'next', 'resume', 'preview-voice', 'reset', 'start']) assert.equal((await control(action)).status, 200, action);
    assert.equal((await control('invalid-action')).status, 400);
    for (const body of ['null', '{bad']) assert.equal((await fetch(base + '/control', { method: 'POST', body })).status, 400);
    assert.equal((await fetch(base + '/control', { method: 'POST', headers: { Origin: 'https://example.com' }, body: '{"action":"reset"}' })).status, 403);
    const addresses = Object.values(require('node:os').networkInterfaces()).flat().filter(n => n.family === 'IPv4' && !n.internal);
    for (const { address } of addresses) {
      const lan = `http://${address}:${server.address().port}`;
      for (const path of ['/', '/live.js', '/live.css', '/assets/rose-satin.jpg']) assert.equal((await fetch(lan + path)).status, 200, path);
      for (const path of ['/admin.html', '/admin.js', '/admin.css', '/state', '/bank-stats']) assert.equal((await fetch(lan + path)).status, 403, path);
      assert.equal((await fetch(lan + '/control', { method: 'POST', body: '{"action":"reset"}' })).status, 403);
      const events = await fetch(lan + '/events');
      assert.equal(events.status, 200); const r = events.body.getReader();
      assert.match(new TextDecoder().decode((await r.read()).value), /^data: /); await r.cancel();
    }
  } finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
});
