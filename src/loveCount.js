export function elapsedLove(startAt, now = Date.now()) {
  const start = Date.parse(startAt);
  return Number.isFinite(start) ? Math.max(0, Math.floor((now - start) / 1000)) : 0;
}
export function totalLove(startAt, now, taps = 0) {
  return elapsedLove(startAt, now) + Math.max(0, Math.floor(Number(taps) || 0));
}
