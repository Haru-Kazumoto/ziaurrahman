<script>
  import { stack } from "../data/stack.js";
  import { scrollProgress } from "../scrollProgress.js";

  // Slow enough to follow, done while the group is still well on screen
  const range = { from: 0.98, to: 0.55 };
</script>

<section id="stack" class="py-20 md:py-28">
  <!-- Makes the near-white checkerboard in the MySQL file transparent -->
  <svg width="0" height="0" class="absolute" aria-hidden="true">
    <filter id="drop-checkerboard" color-interpolation-filters="sRGB">
      <feColorMatrix
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 -2.5 -2.5 4.6 0"
      />
    </filter>
  </svg>

  <div class="stack-grid max-w-[1280px] mx-auto px-5 md:px-8">
    <div class="stack-intro" {@attach scrollProgress(range)}>
      <h2
        class="slide display md:max-w-min text-4xl md:text-[2.5rem] lg:text-6xl font-extrabold leading-none"
      >
        Tech stack
      </h2>
      <div
        class="slide w-24 h-1.5 bg-signal mt-5 lg:mt-7"
        style:--i={1}
        aria-hidden="true"
      ></div>
    </div>

    {#each stack as { group, items }, g (group)}
      <div
        class="stack-group"
        style:--side={g % 2 ? -1 : 1}
        {@attach scrollProgress(range)}
      >
        <h3 class="slide group-name font-semibold leading-tight text-butter">
          {group}
        </h3>
        <ul class="group-items">
          {#each items as { name, logo, scale, cutout }, i (name)}
            <li class="slide" style:--i={i + 1}>
              <div class="tile">
                <img
                  loading="lazy"
                  src={logo}
                  alt=""
                  class={cutout}
                  style:scale
                />
              </div>
              <p class="mt-2 text-sm lg:text-base font-semibold leading-snug">
                {name}
              </p>
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>
</section>

<style>
  #stack {
    position: relative;
    /* The slide-ins start outside the screen on phones */
    overflow-x: clip;
  }

  /* Phones: three columns. The group name takes the first cell, so 5 and 2
     items both fill their rows. */
  .stack-grid {
    --gap: 0.75rem;
    display: grid;
    gap: 2.25rem;
    max-width: 30rem;
  }
  .stack-group {
    position: relative;
  }
  .group-items {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem var(--gap);
    text-align: center;
  }
  .group-items > :first-child {
    grid-column-start: 2;
  }
  .group-name {
    position: absolute;
    top: 0;
    left: 0;
    width: calc((100% - 2 * var(--gap)) / 3);
    /* "Frameworks" has to fit the cell on the narrowest phones */
    font-size: min(1rem, 4.4vw);
  }

  /* White tiles, because some of the logo files have a white background */
  .tile {
    position: relative;
    display: grid;
    grid-template: 58% / 58%;
    place-content: center;
    justify-items: center;
    aspect-ratio: 4 / 3;
    border-radius: 0.375rem;
    background: #ffffff;
  }
  .tile img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .tile .shield {
    width: auto;
    aspect-ratio: 348 / 367;
    clip-path: polygon(50% 0, 98% 17%, 91% 77%, 50% 99%, 9% 77%, 1% 17%);
  }
  .tile .wordmark {
    filter: url(#drop-checkerboard);
  }

  /* Tablet and up: seven columns, filled as 2 + 5 and then 5 + 2 */
  @media (min-width: 768px) {
    .stack-grid {
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 3.5rem var(--gap);
      max-width: 1280px;
    }
    .stack-intro,
    .stack-group:last-child {
      grid-column: span 2;
    }
    .stack-group {
      grid-column: span 5;
    }
    .group-name {
      position: static;
      width: auto;
      margin-bottom: 0.875rem;
      font-size: 1.125rem;
      white-space: nowrap;
    }
    .group-items {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
    .stack-group:last-child .group-items {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .group-items > :first-child {
      grid-column-start: auto;
    }
    .tile {
      aspect-ratio: 1;
    }
  }

  @media (min-width: 1024px) {
    .stack-grid {
      --gap: 1.5rem;
      row-gap: 4rem;
    }
    .group-name {
      font-size: 1.25rem;
    }
  }

  /* Each part plays its own share of the group's --s, one after another.
     The last one is done just before --s reaches 1. --side is the side it
     comes from. The distance depends on the gap, so neighbours never touch. */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    .slide {
      --p: clamp(0, (var(--s, 1) - var(--i, 0) * 0.11) / 0.4, 1);
      opacity: var(--p);
      transform: translateX(
        calc((1 - var(--p)) * var(--side, -1) * 2.5 * var(--gap))
      );
    }
  }

  /* The red panel of the hero photo slides out from behind the tile */
  @media (hover: hover) {
    .slide {
      isolation: isolate;
    }
    .tile::before {
      content: "";
      position: absolute;
      /* Slightly smaller, or its edge shines through around the tile */
      inset: 1px;
      z-index: -1;
      border-radius: inherit;
      background: #e3172d;
      transition: translate 0.25s ease;
    }
    li:hover .tile::before {
      translate: 0.375rem 0.375rem;
    }
  }
</style>
