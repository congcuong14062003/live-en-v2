'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { createTikTokChat, normalizeTikTokChat, estimateDeliveryLag } = require('./tiktok');
const { createQuiz } = require('./quiz');
const settle = async () => { for (let i = 0; i < 15; i++) await Promise.resolve(); };
function harness({ slow = false, failImport = false } = {}) {
  const connections = [], comments = [], timers = [], resolves = [];
  let broadcasts = 0;
  class Connection extends EventEmitter {
    constructor(username, options) { super(); this.username = username; this.options = options; connections.push(this); }
    connect() { return slow ? new Promise(resolve => resolves.push(resolve)) : Promise.resolve(); }
    disconnect() { this.closed = true; this.emit('disconnected'); return Promise.resolve(); }
  }
  const chat = createTikTokChat({
    clock: () => 1700000002300,
    receiveComment: input => { comments.push(input); return { name: input.name, content: input.content, status: 'correct', points: 13 }; },
    onChange: () => { broadcasts++; },
    loadConnector: () => failImport ? Promise.reject(new Error('Không tải được connector')) : Promise.resolve({ TikTokLiveConnection: Connection, WebcastEvent: { CHAT: 'chat' }, ControlEvent: { ERROR: 'error', DISCONNECTED: 'disconnected' } }),
    setTimer: (fn, delay) => { const timer = { fn, delay, unref() {} }; timers.push(timer); return timer; },
    clearTimer: timer => { timer.cancelled = true; },
  });
  return { chat, connections, comments, timers, resolves, broadcasts: () => broadcasts };
}
const event = (id = '1') => ({ user: { id: '9999999999999999999', displayId: 'minh.tips', nickname: 'Minh' }, content: 'a!', common: { msgId: id, createTime: '1700000000' } });
test('real connector is installed with the same API used by the reference project', async () => {
  const api = await import('tiktok-live-connector');
  assert.equal(typeof api.TikTokLiveConnection, 'function'); assert.ok(api.WebcastEvent.CHAT); assert.ok(api.ControlEvent.DISCONNECTED);
});
test('normalization preserves large string user IDs and supports current and legacy chat fields', () => {
  assert.deepEqual(normalizeTikTokChat(event()), { id: '9999999999999999999', username: 'minh.tips', name: 'Minh', avatar: undefined, content: 'a!' });
  assert.equal(normalizeTikTokChat({ user: { userId: '42', uniqueId: 'lan' }, comment: 'B' }).id, '42');
  assert.equal(normalizeTikTokChat(null).id, '');
  assert.equal(estimateDeliveryLag('1700000000', 1700000002300), 2300);
  assert.equal(estimateDeliveryLag('1700000000000', 1700000002300), 2300);
  assert.equal(estimateDeliveryLag('not-a-date'), null);
});
test('real chat is counted, scored and published immediately; initial history and duplicate message IDs are excluded', async () => {
  const h = harness(); assert.equal(h.chat.connect('@studytomaster.site'), null); await settle();
  assert.equal(h.chat.snapshot().status, 'connected'); assert.equal(h.connections[0].options.processInitialData, false);
  const before = h.broadcasts(); h.connections[0].emit('chat', event());
  assert.equal(h.comments.length, 1); assert.equal(h.chat.snapshot().received, 1);
  assert.equal(h.chat.snapshot().lastComment.points, 13); assert.equal(h.chat.snapshot().deliveryLagMs, 2300);
  assert.equal(h.broadcasts(), before + 1);
  h.connections[0].emit('chat', event()); assert.equal(h.comments.length, 1); assert.equal(h.chat.snapshot().received, 1);
  h.chat.disconnect(); h.connections[0].emit('chat', event('2')); assert.equal(h.chat.snapshot().received, 1);
});
test('disconnect and errors schedule one 15-second reconnect; old connections cannot score', async () => {
  const h = harness(); h.chat.connect('studytomaster.site'); await settle(); const old = h.connections[0];
  old.emit('error', { exception: new Error('Mất kết nối') }); await settle();
  assert.equal(h.chat.snapshot().status, 'error'); assert.equal(h.timers.length, 1); assert.equal(h.timers[0].delay, 15000);
  h.timers[0].fn(); await settle(); assert.equal(h.connections.length, 2); assert.equal(h.chat.snapshot().status, 'connected');
  old.emit('chat', event()); assert.equal(h.comments.length, 0);
  h.connections[1].emit('chat', event()); assert.equal(h.comments.length, 1);
  h.connections[1].emit('disconnected'); h.chat.disconnect(); assert.equal(h.timers[1].cancelled, true);
  h.timers[1].fn(); await settle(); assert.equal(h.connections.length, 2);
});
test('switching username during an unfinished connect cannot restore the old connection', async () => {
  const h = harness({ slow: true }); h.chat.connect('old.account'); await settle();
  h.chat.connect('new.account'); await settle();
  h.resolves[0](); await settle(); assert.equal(h.chat.snapshot().status, 'connecting');
  assert.equal(h.chat.snapshot().username, 'new.account');
  h.resolves[1](); await settle(); assert.equal(h.chat.snapshot().status, 'connected');
  h.connections[0].emit('chat', event()); assert.equal(h.comments.length, 0);
  h.connections[1].emit('chat', event()); assert.equal(h.comments.length, 1); h.chat.disconnect();
});
test('bad usernames do not connect, and missing connector errors can be stopped without retry loops', async () => {
  const h = harness({ failImport: true }); assert.ok(h.chat.connect('https://tiktok.com/@name')); assert.equal(h.timers.length, 0);
  h.chat.connect('studytomaster.site'); await settle(); assert.equal(h.chat.snapshot().status, 'error');
  assert.equal(h.timers.length, 1); h.chat.disconnect(); assert.equal(h.timers[0].cancelled, true);
});
test('a TikTok event received during reveal reaches the real quiz scorer and publishes both points and receipt', async () => {
  let now = 1700000000000;
  const quiz = createQuiz(() => now); quiz.control({ action: 'start', think: 15, reveal: 6 });
  let connection, pushed;
  class Connection extends EventEmitter {
    constructor() { super(); connection = this; }
    async connect() {}
    async disconnect() {}
  }
  const chat = createTikTokChat({ clock: () => now, receiveComment: quiz.receiveComment,
    onChange: () => { pushed = { ...quiz.snapshot(), chat: chat.snapshot() }; },
    loadConnector: async () => ({ TikTokLiveConnection: Connection, WebcastEvent: { CHAT: 'chat' }, ControlEvent: { ERROR: 'error', DISCONNECTED: 'disconnected' } }) });
  chat.connect('studytomaster.site'); await settle();
  now += 15000; const letter = quiz.snapshot().question.correctOption;
  connection.emit('chat', { user: { id: '42', nickname: 'Minh', displayId: 'minh.tips' }, content: letter, common: { msgId: 'live-1', createTime: String(now / 1000) } });
  assert.equal(pushed.phase, 'answer'); assert.equal(pushed.remaining, 6); assert.equal(pushed.chat.received, 1);
  assert.equal(pushed.leaderboard[0].points, 13); assert.equal(pushed.chat.lastComment.status, 'correct');
  now += 5999;
  connection.emit('chat', { user: { id: '43', nickname: 'Lan' }, content: letter, common: { msgId: 'live-2' } });
  assert.equal(pushed.chat.received, 2); assert.equal(pushed.leaderboard.find(row => row.id === '43').points, 10);
  connection.emit('chat', { user: { id: '42', nickname: 'Minh' }, content: letter, common: { msgId: 'live-3' } });
  assert.equal(pushed.chat.lastComment.status, 'duplicate'); assert.equal(pushed.leaderboard[0].points, 13);
  chat.disconnect(false);
});
