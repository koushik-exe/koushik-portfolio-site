/**
 * Shared "is the page actively scrolling?" signal.
 *
 * Decorative WebGL loops (site background, lanyard) subscribe and sleep while
 * the viewport is moving, then wake shortly after the last scroll event. That
 * keeps the compositor and scroll thread free during the gesture, where frame
 * pacing matters, without permanently losing the ambient animation.
 */
type ScrollListener = (scrolling: boolean) => void;

const IDLE_DELAY_MS = 140;

let scrolling = false;
let idleTimer: number | null = null;
const listeners = new Set<ScrollListener>();

const scheduleIdle = () => {
  if (idleTimer !== null) window.clearTimeout(idleTimer);
  idleTimer = window.setTimeout(() => {
    idleTimer = null;
    if (!scrolling) return;
    scrolling = false;
    for (const listener of listeners) listener(false);
  }, IDLE_DELAY_MS);
};

const onScroll = () => {
  if (!scrolling) {
    scrolling = true;
    for (const listener of listeners) listener(true);
  }
  scheduleIdle();
};

export function subscribeScrollActivity(listener: ScrollListener): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  if (scrolling) listener(true);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", onScroll);
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }
      scrolling = false;
    }
  };
}
