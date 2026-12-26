<script>
  import { contacts } from "../data/contacts.js";
  import { scrollProgress } from "../scrollProgress.js";
</script>

<section
  id="contact"
  class="relative flex text-white"
  {@attach scrollProgress({ from: 0.95, to: 0.2 })}
>
  <div class="red absolute inset-0 bg-signal" aria-hidden="true"></div>
  <div
    class="relative w-full max-w-[1280px] mx-auto px-5 md:px-8 flex flex-col justify-between gap-10"
  >
    <h2 class="display font-extrabold">Let's talk</h2>
    <address>
      {#each contacts as { name, text, href, icon }, i (name)}
        <a {href} aria-label="{name}: {text}" style:--i={i}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
          <!-- Upright screens break an email address before the @ -->
          <span>
            {#each text.split(/(?=@)/) as part (part)}<wbr />{part}{/each}
          </span>
        </a>
      {/each}
    </address>
  </div>
</section>

<style>
  /* The title is as wide as the page. --wide and --tall are its width and
     height in em: two lines on upright screens, one line on wide ones. */
  #contact {
    --wide: 2.9;
    --tall: 1.9;
    --side: 1.25rem;
    --top: 5rem;
    --size: min((100vw - 2 * var(--side)) / var(--wide), 22svh);
    min-height: calc(100svh - 4rem);
    padding-block: var(--top) 3.5rem;
  }
  h2 {
    width: min-content;
    font-size: var(--size);
    line-height: 0.95;
  }
  address {
    display: grid;
    justify-items: start;
    gap: 0.5rem;
    font-size: min((100vw - 2.5rem) / 12, 4rem);
    font-style: normal;
    font-weight: 600;
    line-height: 1.2;
  }
  a {
    display: flex;
    gap: 0.5em;
    padding-block: 0.35em;
  }
  svg {
    flex: none;
    width: 1em;
    height: 1em;
    margin-top: 0.1em;
    fill: currentColor;
  }
  a span {
    text-decoration: underline #ffe694 0.08em;
    text-underline-offset: 0.18em;
  }
  a:hover {
    color: #ffe694;
  }

  @media (min-width: 768px) {
    #contact {
      --side: max(2rem, (100vw - 1280px) / 2 + 2rem);
      --top: clamp(3rem, 11svh, 6rem);
      padding-bottom: clamp(2.5rem, 8svh, 4.5rem);
    }
  }
  @media (min-width: 768px) and (orientation: landscape) {
    #contact {
      --wide: 5.4;
      --tall: 1;
      --size: min((100vw - 2 * var(--side)) / var(--wide), 28svh);
    }
    h2 {
      width: max-content;
      line-height: 1;
    }
    address {
      gap: 0;
      font-size: min(5vw, 4rem);
    }
  }

  /* --s (0-1) is the scroll position. The red starts as the hero's button, with
     the title as its label (--small times its size), and both grow until they
     fill the section. --grow is 0 for the button and 1 for the section. */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    #contact {
      --small: 0.17;
      --p: clamp(0, (var(--s, 1) - 0.3) / 0.55, 1);
      --grow: calc(var(--p) * var(--p) * (3 - 2 * var(--p)));
      --rest: calc(1 - var(--grow));
    }
    .red {
      --label: calc(var(--size) * var(--small));
      --width: calc(var(--label) * var(--wide) + 3.5rem);
      --height: calc(var(--label) * var(--tall) + 1.75rem);
      clip-path: inset(
        calc(var(--rest) * var(--top))
          calc(var(--rest) * (100% - var(--side) - var(--width)))
          calc(var(--rest) * (100% - var(--top) - var(--height)))
          calc(var(--rest) * var(--side)) round calc(var(--rest) * 0.375rem)
      );
    }
    h2 {
      transform: translate(
          calc(var(--rest) * 1.75rem),
          calc(var(--rest) * 0.875rem)
        )
        scale(calc(var(--small) + (1 - var(--small)) * var(--grow)));
      transform-origin: 0 0;
    }
    a {
      --p: clamp(0, (var(--s, 1) - 0.76 - var(--i) * 0.06) / 0.18, 1);
      opacity: var(--p);
      transform: translateY(calc((1 - var(--p)) * 2.5rem));
    }
  }
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) and (min-width: 768px) {
    #contact {
      --small: 0.1;
    }
  }
</style>
