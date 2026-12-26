const clamp = (n) => Math.min(1, Math.max(0, n));

/**
 * Attach to the Projects section. Drives the hero fade, the page theme and the
 * card stack through CSS variables. Everything is derived from the scroll
 * position, so it also runs backwards.
 */
export function followScroll(section) {
  function update() {
    const root = document.documentElement;
    const vh = innerHeight;

    // Hero fades out while Projects rises, then the page turns butter.
    // On tablets Projects already peeks in at the top, so start later there.
    const rect = section.getBoundingClientRect();
    const top = rect.top / vh;
    const rest = (rect.top + scrollY) / vh;
    const start = Math.min(0.55, rest - 0.05);
    const end = start - 0.2;
    // Butter lasts until the next section is halfway up the screen
    const next = section.nextElementSibling;
    const nextTop = next ? next.getBoundingClientRect().top / vh : 1;
    const butter = top < end && nextTop > 0.5;
    root.style.setProperty("--hero-fade", clamp((top - end) / 0.2));
    root.classList.toggle("on-butter", butter);
    if (butter) root.classList.add("was-butter");
    root.style.setProperty("--scrolled", clamp(scrollY / vh));
    // Where the title is on screen from the start, it is simply there
    root.style.setProperty(
      "--title",
      rest < 0.95 ? 1 : clamp((0.95 - top) / 0.5),
    );

    // Where each card would be without pinning, so progress continues after it
    const stack = section.querySelector(".stack");
    const cards = [...stack.children];
    const stackTop = stack.getBoundingClientRect().top;
    const step =
      cards[0].offsetHeight + parseFloat(getComputedStyle(stack).rowGap);
    const entered = [];
    const shown = [];
    cards.forEach((card, i) => {
      const pin = parseFloat(getComputedStyle(card).top) || 0;
      const free = stackTop + i * step;
      const rise = vh - pin;
      // 0-1 from the screen's bottom edge to the pin
      entered.push(clamp((vh - free) / rise));
      // 0-1 from halfway up until 45% of a screen past the pin
      const from = pin + rise / 2;
      shown.push(clamp((from - free) / (rise / 2 + vh * 0.45)));
    });
    cards.forEach((card, i) => {
      const depth = entered.slice(i + 1).reduce((a, b) => a + b, 0);
      card.style.setProperty("--enter", shown[i]);
      card.style.setProperty("--depth", depth);
    });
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
}
