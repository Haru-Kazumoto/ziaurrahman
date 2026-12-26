const clamp = (n) => Math.min(1, Math.max(0, n));

/**
 * Attachment that sets --s (0-1) on an element from its scroll position, so
 * effects built on it also run backwards.
 *
 * from, to: where the element's top is on screen (1 = bottom, 0 = top) when
 *   --s is 0 and 1.
 * pin: for a tall section with a sticky child. --s then reaches 1 when the
 *   section's bottom meets the bottom of the screen, and `to` is ignored.
 * along: --s is how much of the element has passed the height `from` on screen,
 *   for a line drawn down its side. `to` is ignored.
 */
export function scrollProgress({
  from = 0.95,
  to = 0.6,
  pin = false,
  along = false,
} = {}) {
  return (node) => {
    function update() {
      const vh = innerHeight;
      // Where the layout puts the element, not where an effect has moved it to:
      // otherwise the effect would change its own input
      const height = node.offsetHeight;
      let top = -scrollY;
      for (let el = node; el; el = el.offsetParent) top += el.offsetTop;
      let end = to * vh;
      if (pin) end = vh - height;
      if (along) end = from * vh - height;
      if (!pin) {
        // Near the end of the page the element may never get as high as that
        const page = document.documentElement.scrollHeight;
        end = Math.max(end, top + scrollY - (page - vh));
      }
      const start = Math.max(from * vh, end + 1);
      node.style.setProperty("--s", clamp((start - top) / (start - end)));
    }

    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    // Fonts and images change the layout after mounting
    const observer = new ResizeObserver(update);
    observer.observe(document.body);

    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      observer.disconnect();
    };
  };
}
