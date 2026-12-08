(function () {
  'use strict';
  function createQuizAudio({ muted = false, volume = .65, scope = globalThis,
    onUnlockNeeded = () => {}, onError = () => {}, onState = () => {} } = {}) {
    let context, master, musicGain, effectsGain, voiceGain;
    let running = false, musicSource, voiceSource;
    let musicRevision = 0, voiceRevision = 0, effectsRevision = 0;
    const buffers = new Map(), effects = new Set();
    const sources = { music: '/assets/chill-loop.m4a', reveal: '/assets/answer-chime.m4a', next: '/next.mp3' };
    function reportVoice(value) { onState({ voice: value }); }
    function checkContext() {
      if (muted) return false;
      const needsGesture = context?.state === 'suspended' || context?.state === 'interrupted';
      onUnlockNeeded(needsGesture);
      onState({ context: context?.state || 'unavailable' });
      return context?.state === 'running';
    }
    function ensureContext() {
      if (muted) return false;
      if (!context) {
        try {
          const AudioContext = scope.AudioContext || scope.webkitAudioContext;
          context = new AudioContext();
          master = context.createGain(); master.gain.value = volume; master.connect(context.destination);
          musicGain = context.createGain(); musicGain.gain.value = .26; musicGain.connect(master);
          effectsGain = context.createGain(); effectsGain.gain.value = .4; effectsGain.connect(master);
          voiceGain = context.createGain(); voiceGain.gain.value = 1; voiceGain.connect(master);
          context.onstatechange = () => { if (checkContext() && running && !musicSource) void startMusic(); };
        } catch {
          onUnlockNeeded(false);
          onError('Trình duyệt chưa hỗ trợ âm thanh. Hãy mở quiz bằng Chrome hoặc Edge.');
          return false;
        }
      }
      return checkContext();
    }
    function load(url) {
      if (!buffers.has(url)) {
        const pending = scope.fetch(url).then(response => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.arrayBuffer();
        }).then(bytes => context.decodeAudioData(bytes));
        buffers.set(url, pending);
        pending.catch(() => { if (buffers.get(url) === pending) buffers.delete(url); });
        // Keep only a few decoded sentences in memory on phones and OBS.
        const voices = [...buffers.keys()].filter(key => key.startsWith('/voice/'));
        if (voices.length > 8) buffers.delete(voices[0]);
      }
      return buffers.get(url);
    }
    function source(buffer, gain, loop = false) {
      const node = context.createBufferSource(); node.buffer = buffer; node.loop = loop; node.connect(gain); return node;
    }
    function stopNode(node) {
      if (!node) return;
      node.onended = null;
      try { node.stop(); } catch { }
      node.disconnect();
    }
    function stopVoice() {
      voiceRevision++; stopNode(voiceSource); voiceSource = null;
      if (musicGain) musicGain.gain.value = .26;
      reportVoice('idle');
    }
    function stopEffects() {
      effectsRevision++;
      for (const node of effects) stopNode(node);
      effects.clear();
    }
    async function startMusic() {
      if (!ensureContext() || !running || musicSource) return;
      const revision = ++musicRevision;
      try {
        const buffer = await load(sources.music);
        if (revision !== musicRevision || !running || !checkContext()) return;
        musicSource = source(buffer, musicGain, true); musicSource.start();
      } catch {
        if (revision === musicRevision) onError('Chưa tải được nhạc nền. Hãy tải lại màn quiz.');
      }
    }
    function setRunning(value) {
      if (muted || running === value) return;
      running = value;
      if (running) { void startMusic(); return; }
      musicRevision++; stopNode(musicSource); musicSource = null;
      stopVoice(); stopEffects();
    }
    async function unlock() {
      if (muted) return;
      ensureContext();
      if (!context) return;
      // Call resume directly inside the click, before any fetch or other await.
      try { await context.resume(); }
      catch { checkContext(); return; }
      if (checkContext() && running) void startMusic();
    }
    async function playEffect(name) {
      if (!sources[name] || name === 'music' || !ensureContext()) return;
      const revision = effectsRevision;
      try {
        const buffer = await load(sources[name]);
        if (revision !== effectsRevision || !checkContext()) return;
        const node = source(buffer, effectsGain); effects.add(node);
        node.onended = () => { effects.delete(node); node.disconnect(); };
        node.start();
      } catch {
        // A missing sound effect is not an autoplay permission failure.
      }
    }
    async function speak(id) {
      if (muted || !/^(?:grammar-\d{3,}|preview)$/.test(id)) return;
      stopVoice();
      if (!ensureContext()) return;
      const revision = voiceRevision;
      reportVoice('loading');
      try {
        const buffer = await load(`/voice/${id}.wav`);
        if (revision !== voiceRevision || !checkContext()) return;
        const node = voiceSource = source(buffer, voiceGain);
        musicGain.gain.value = .035;
        node.onended = () => {
          node.disconnect();
          if (voiceSource !== node) return;
          voiceSource = null; musicGain.gain.value = .26; reportVoice('ended');
        };
        node.start(); reportVoice('playing');
      } catch {
        if (revision !== voiceRevision) return;
        reportVoice('error');
        onError('Chưa tải được giọng đọc. Hãy tải lại màn quiz để thử lại.');
      }
    }
    function next() { stopVoice(); stopEffects(); void playEffect('next'); }
    function reveal(id) { void playEffect('reveal'); void speak(id); }
    function tick(left) {
      if (!ensureContext()) return;
      const tone = context.createOscillator(), gain = context.createGain(), start = context.currentTime;
      tone.type = 'sine'; tone.frequency.setValueAtTime(left === 1 ? 880 : 720, start);
      gain.gain.setValueAtTime(.0001, start); gain.gain.exponentialRampToValueAtTime(.12, start + .012); gain.gain.exponentialRampToValueAtTime(.0001, start + .22);
      tone.connect(gain); gain.connect(master); effects.add(tone);
      tone.onended = () => { effects.delete(tone); tone.disconnect(); gain.disconnect(); };
      tone.start(start); tone.stop(start + .23);
    }
    return { setRunning, unlock, speak, next, reveal, tick };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createQuizAudio };
  else window.createQuizAudio = createQuizAudio;
})();
