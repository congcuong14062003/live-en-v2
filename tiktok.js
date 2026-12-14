'use strict';
function normalizeTikTokChat(event) {
  const user = event?.user || {};
  return {
    id: String(user.id || user.userId || user.displayId || user.uniqueId || ''),
    username: user.displayId || user.uniqueId,
    name: user.nickname || user.displayId || user.uniqueId,
    avatar: user.avatarThumb?.urlList?.[0] || user.avatarMedium?.urlList?.[0],
    content: event?.content || event?.comment,
  };
}
function estimateDeliveryLag(createTime, receivedAt = Date.now()) {
  const raw = Number(createTime);
  if (!Number.isFinite(raw) || raw <= 0) return null;
  const sentAt = raw > 1e12 ? raw : raw > 1e9 ? raw * 1000 : 0;
  const lag = receivedAt - sentAt;
  return lag >= -1000 && lag <= 300000 ? Math.max(0, lag) : null;
}
function createTikTokChat({ receiveComment, onChange = () => {}, clock = Date.now,
  loadConnector = () => import('tiktok-live-connector'),
  setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
  const state = { status: 'disconnected', username: 'studytomaster.site', message: 'Chưa kết nối bình luận TikTok.',
    received: 0, lastCommentAt: null, deliveryLagMs: null, lastComment: null };
  let connection = null, reconnectTimer = null, wanted = false, generation = 0;
  const seenEvents = new Set();
  function publish(status, message) { Object.assign(state, { status, message }); onChange(); }
  function dispose(current) { if (current) void Promise.resolve().then(() => current.disconnect()).catch(() => {}); }
  function active(current, token) { return wanted && token === generation && connection === current; }
  function retry(token) {
    if (!wanted || token !== generation || reconnectTimer) return;
    reconnectTimer = setTimer(() => { reconnectTimer = null; void open(token); }, 15000);
    reconnectTimer?.unref?.();
  }
  async function open(token) {
    if (!wanted || token !== generation || connection) return;
    publish('connecting', `Đang kết nối @${state.username}…`);
    let current;
    try {
      const { TikTokLiveConnection, WebcastEvent, ControlEvent } = await loadConnector();
      if (!wanted || token !== generation || connection) return;
      current = new TikTokLiveConnection(state.username, { processInitialData: false });
      connection = current;
      current.on(WebcastEvent.CHAT, event => {
        if (!active(current, token)) return;
        const msgId = String(event.common?.msgId || event.msgId || '');
        if (msgId && seenEvents.has(msgId)) return;
        if (msgId) { seenEvents.add(msgId); if (seenEvents.size > 2000) seenEvents.delete(seenEvents.values().next().value); }
        const input = normalizeTikTokChat(event);
        state.received++; state.lastCommentAt = clock();
        state.deliveryLagMs = estimateDeliveryLag(event.common?.createTime, state.lastCommentAt);
        const result = receiveComment(input);
        state.lastComment = { name: result?.name || String(input.name || 'Người xem').slice(0, 28),
          content: result?.content || String(input.content || '').slice(0, 60), status: result?.status || 'invalid', points: result?.points || 0 };
        onChange(); // Publish score and receipt together, without waiting for the clock tick.
      });
      current.on(ControlEvent.ERROR, error => {
        if (!active(current, token)) return;
        connection = null; dispose(current);
        publish('error', `${String(error?.exception?.message || error?.info || error?.message || 'Lỗi kết nối TikTok').slice(0, 130)} · Thử lại sau 15 giây.`);
        retry(token);
      });
      current.on(ControlEvent.DISCONNECTED, () => {
        if (!active(current, token)) return;
        connection = null;
        publish('disconnected', 'Mất kết nối bình luận. Thử lại sau 15 giây.'); retry(token);
      });
      await current.connect();
      if (!active(current, token)) { dispose(current); return; }
      publish('connected', `Đã kết nối bình luận @${state.username}.`);
    } catch (error) {
      if (!wanted || token !== generation || (current && connection !== current)) return;
      connection = null; dispose(current);
      publish('error', `${String(error?.message || error).slice(0, 130)} · Thử lại sau 15 giây.`); retry(token);
    }
  }
  function disconnect(notify = true) {
    generation++; wanted = false;
    if (reconnectTimer) clearTimer(reconnectTimer);
    reconnectTimer = null;
    const old = connection; connection = null; dispose(old);
    Object.assign(state, { status: 'disconnected', message: 'Đã ngắt kết nối bình luận TikTok.' });
    if (notify) onChange();
  }
  function connect(value) {
    const username = String(value || '').trim().replace(/^@/, '');
    if (!/^[a-zA-Z0-9_.]{2,30}$/.test(username)) return 'Tên TikTok không hợp lệ. Chỉ nhập username, không nhập URL.';
    disconnect(false); seenEvents.clear(); wanted = true;
    Object.assign(state, { username, received: 0, lastCommentAt: null, deliveryLagMs: null, lastComment: null });
    void open(generation); return null;
  }
  return { connect, disconnect, snapshot: () => ({ ...state, lastComment: state.lastComment && { ...state.lastComment } }) };
}
module.exports = { createTikTokChat, normalizeTikTokChat, estimateDeliveryLag };
