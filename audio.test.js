'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createQuizAudio } = require('./audio');
const settle = async () => { for (let i = 0; i < 15; i++) await Promise.resolve(); };
function harness({ muted = false, fetchOverride } = {}) {
  const contexts = [], unlock = [], errors = [], states = [], requests = [];
  class Node {
    constructor(ctx) { this.context = ctx; this.gain = { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {} }; this.frequency = { setValueAtTime() {} }; }
    connect(destination) { this.destination = destination; }
    disconnect() { this.disconnected = true; }
    start() { this.started = true; }
    stop() { this.stopped = true; }
    end() { this.onended?.(); }
  }
  class Context {
    constructor() { this.state = 'suspended'; this.destination = {}; this.nodes = []; this.currentTime = 0; contexts.push(this); }
    createGain() { return new Node(this); }
    createBufferSource() { const node = new Node(this); this.nodes.push(node); return node; }
    createOscillator() { const node = new Node(this); this.nodes.push(node); return node; }
    decodeAudioData(bytes) { return Promise.resolve({ url: bytes.url, duration: 3 }); }
    resume() { this.state = 'running'; this.onstatechange?.(); return Promise.resolve(); }
  }
  const response = url => ({ ok: true, arrayBuffer: async () => Object.assign(new ArrayBuffer(2), { url }) });
  const scope = { AudioContext: Context, fetch: url => { requests.push(url); return fetchOverride ? fetchOverride(url, response) : Promise.resolve(response(url)); } };
  const audio = createQuizAudio({ muted, volume: .65, scope, onUnlockNeeded: value => unlock.push(value), onError: message => errors.push(message), onState: value => states.push(value) });
  return { audio, contexts, unlock, errors, states, requests };
}

test('one user gesture unlocks music, chime, ticking and recorded speech through the same output', async () => {
  const h = harness(); h.audio.setRunning(true);
  assert.equal(h.unlock.at(-1), true);
  await h.audio.unlock(); await settle();
  h.audio.reveal('grammar-001'); h.audio.tick(3); await settle();
  assert.equal(h.contexts.length, 1);
  const ctx = h.contexts[0], voice = ctx.nodes.find(n => n.buffer?.url === '/voice/grammar-001.wav');
  assert.equal(voice.started, true);
  assert.ok(ctx.nodes.some(n => n.buffer?.url === '/assets/chill-loop.m4a' && n.started));
  assert.ok(ctx.nodes.some(n => n.buffer?.url === '/assets/answer-chime.m4a' && n.started));
  for (const node of ctx.nodes) {
    let output = node;
    while (output.destination) output = output.destination;
    assert.equal(output, ctx.destination);
  }
  assert.equal(h.unlock.at(-1), false); assert.equal(h.errors.length, 0);
  const music = ctx.nodes.find(n => n.loop);
  assert.equal(music.destination.gain.value, .035);
  voice.end(); assert.equal(music.destination.gain.value, .26);
  h.audio.next(); await settle();
  assert.equal(h.unlock.at(-1), false); assert.equal(music.stopped, undefined);
  assert.equal(ctx.nodes.filter(n => n.loop && n.started).length, 1);
});

test('failed or interrupted effect playback never asks for autoplay permission again', async () => {
  const h = harness({ fetchOverride: (url, response) => url.includes('answer-chime') ? Promise.reject(Object.assign(new Error('interrupted'), { name: 'AbortError' })) : Promise.resolve(response(url)) });
  h.audio.setRunning(true); await h.audio.unlock(); await settle();
  h.audio.reveal('grammar-001'); await settle();
  assert.equal(h.unlock.at(-1), false);
  assert.equal(h.states.at(-1).voice, 'playing'); assert.equal(h.errors.length, 0);
});

test('a missing voice reports a voice error and keeps the unlocked state', async () => {
  const h = harness({ fetchOverride: (url, response) => Promise.resolve(url.startsWith('/voice/') ? { ok: false, status: 404 } : response(url)) });
  await h.audio.unlock(); await h.audio.speak('grammar-001');
  assert.equal(h.states.at(-1).voice, 'error'); assert.equal(h.unlock.at(-1), false);
  assert.match(h.errors[0], /giọng đọc/);
});

test('changing question or pausing discards a voice that finishes loading late', async () => {
  let complete;
  const h = harness({ fetchOverride: (url, response) => url === '/voice/grammar-001.wav' ? new Promise(resolve => { complete = () => resolve(response(url)); }) : Promise.resolve(response(url)) });
  h.audio.setRunning(true); await h.audio.unlock(); await settle();
  const pending = h.audio.speak('grammar-001'); await settle();
  h.audio.next(); complete(); await pending; await settle();
  assert.ok(!h.contexts[0].nodes.some(n => n.buffer?.url === '/voice/grammar-001.wav' && n.started));
  await h.audio.speak('grammar-002'); const voice = h.contexts[0].nodes.find(n => n.buffer?.url === '/voice/grammar-002.wav');
  h.audio.setRunning(false); assert.equal(voice.stopped, true);
});

test('idle-state updates do not cut off the voice preview every 200ms', async () => {
  const h = harness(); await h.audio.unlock(); await h.audio.speak('preview');
  const voice = h.contexts[0].nodes.find(n => n.buffer?.url === '/voice/preview.wav');
  for (let i = 0; i < 20; i++) h.audio.setRunning(false);
  assert.equal(voice.started, true); assert.equal(voice.stopped, undefined);
});

test('mute previews create no audio context or network requests', async () => {
  const h = harness({ muted: true });
  h.audio.setRunning(true); await h.audio.unlock(); h.audio.reveal('grammar-001'); h.audio.tick(1); h.audio.next(); await h.audio.speak('preview');
  assert.equal(h.contexts.length, 0); assert.equal(h.requests.length, 0); assert.equal(h.unlock.length, 0);
});

test('a genuine context suspension asks for a gesture and resumes on the next click', async () => {
  const h = harness(); await h.audio.unlock();
  h.contexts[0].state = 'suspended'; h.contexts[0].onstatechange(); assert.equal(h.unlock.at(-1), true);
  await h.audio.unlock(); assert.equal(h.unlock.at(-1), false);
});
test('recorded speech supports four-digit IDs through question 2000', async () => {
  const h = harness(); await h.audio.unlock(); await h.audio.speak('grammar-2000');
  assert.ok(h.contexts[0].nodes.some(node => node.buffer?.url === '/voice/grammar-2000.wav' && node.started));
  assert.equal(h.errors.length, 0);
});

test('all recorded answers match the bank and contain audible PCM within the default reveal time', () => {
  const fs = require('node:fs');
  const { bank } = require('./bank');
  const manifest = require('./data/voice-manifest.json');
  const entries = new Map(manifest.entries.map(e => [e.id, e]));
  const rows = Object.values(bank).flat();
  assert.equal(entries.size, rows.length + 1);
  for (const row of [...rows, { id: 'preview', sentence: 'She goes to school every day.', answer: '' }]) {
    const entry = entries.get(row.id); assert.ok(entry, row.id);
    assert.equal(entry.text, row.sentence.replace('____', row.answer), row.id);
    const wav = fs.readFileSync(`assets/voices/${entry.id}.wav`);
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF'); assert.equal(wav.toString('ascii', 8, 12), 'WAVE');
    let rate, bytesPerSecond, pcm;
    for (let at = 12; at + 8 <= wav.length;) {
      const name = wav.toString('ascii', at, at + 4), length = wav.readUInt32LE(at + 4), start = at + 8;
      if (name === 'fmt ') { assert.equal(wav.readUInt16LE(start), 1); rate = wav.readUInt32LE(start + 4); bytesPerSecond = wav.readUInt32LE(start + 8); assert.equal(wav.readUInt16LE(start + 14), 16); }
      if (name === 'data') pcm = wav.subarray(start, start + length);
      at = start + length + length % 2;
    }
    assert.equal(rate, 22050); assert.ok(pcm?.length > bytesPerSecond * .5, row.id);
    assert.ok(pcm.length / bytesPerSecond < 5.7, row.id);
    let peak = 0;
    for (let at = 0; at + 2 <= pcm.length; at += 2) peak = Math.max(peak, Math.abs(pcm.readInt16LE(at)));
    assert.ok(peak > 1000, `${row.id}: silent recording`);
  }
});
