<script>
  import { languages, tools } from "../data/stack.js";
  import { scrollProgress } from "../scrollProgress.js";
  import Claude from "./Claude.svelte";
  import Elixir from "./Elixir.svelte";

  const rows = [
    ...languages.map(({ name, frameworks }) => ({
      title: name,
      items: frameworks,
    })),
    { title: "Tools", items: tools, small: true },
  ];
</script>

<section id="stack" class="overflow-x-clip pt-20 md:pt-28 pb-24 md:pb-32">
  <div class="max-w-[1280px] mx-auto px-5 md:px-8">
    <div class="intro" {@attach scrollProgress({ from: 0.95, to: 0.5 })}>
      <h2 class="display text-4xl md:text-6xl font-extrabold leading-none">
        Tech stack
      </h2>
      <p class="claim mt-5 md:mt-6 font-semibold">
        I specialize in
        <span class="inline-block text-butter">JavaScript and PHP.</span>
      </p>
    </div>

    {#each rows as { title, items, small } (title)}
      <div
        class={["row", small && "small"]}
        {@attach scrollProgress({ from: 0.95, to: 0.42 })}
      >
        <h3 class="name display font-extrabold">{title}</h3>
        <div class="run">
          <div class="line bg-signal" aria-hidden="true"></div>
          <ul class="tiles">
            {#each items as { name, logo, scale }, i (name)}
              <li style:--i={i}>
                <div class="tile">
                  <img loading="lazy" src={logo} alt="" style:scale />
                  {name}
                </div>
              </li>
            {/each}
          </ul>
        </div>
      </div>
    {/each}

    <Elixir />
    <Claude />
  </div>
</section>

<style>
  .claim {
    font-size: clamp(1.5rem, 2.4vw, 2.125rem);
    line-height: 1.35;
  }

  /* A language, a line, and what it is used with. On phones the line and the
     tiles wrap below a long name. */
  .row {
    --tile: clamp(4.75rem, 22vw, 5.75rem);
    --gap: 0.625rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.25rem 1rem;
    margin-top: 2.5rem;
  }
  .intro + .row {
    margin-top: 3.5rem;
  }
  /* "TypeScript" is 6.5em wide and fills the line */
  .name {
    font-size: calc((100vw - 2.5rem) / 6.55);
    line-height: 1;
  }
  .small .name {
    color: #ffe694;
    font-size: 2.25rem;
  }
  .run {
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--gap);
  }
  .line {
    flex: 1;
    min-width: 1rem;
    height: 0.375rem;
  }
  .tiles {
    display: flex;
    gap: var(--gap);
  }
  /* White tiles, because the logos are made for a light background */
  .tile {
    position: relative;
    display: grid;
    justify-items: center;
    align-content: center;
    gap: 0.4rem;
    width: var(--tile);
    aspect-ratio: 1;
    border-radius: 0.375rem;
    background: #ffffff;
    color: #0a2f66;
    font-size: 0.8125rem;
    font-weight: 600;
    line-height: 1.2;
  }
  .tile img {
    width: 100%;
    height: calc(var(--tile) * 0.42);
    object-fit: contain;
  }

  @media (min-width: 768px) {
    .row {
      --tile: clamp(5.75rem, 10.5vw, 9rem);
      --gap: clamp(0.75rem, 1.6vw, 1.5rem);
      flex-wrap: nowrap;
      gap: var(--gap);
      margin-top: 3rem;
    }
    .intro + .row {
      margin-top: 4.5rem;
    }
    .row.small {
      --tile: clamp(5.25rem, 8.4vw, 7rem);
    }
    .name {
      font-size: min(8.7vw, 7.75rem);
    }
    .small .name {
      font-size: min(4.8vw, 3.75rem);
    }
    .tile {
      font-size: clamp(0.875rem, 1.2vw, 1.0625rem);
    }
  }

  /* --s (0-1) is the row's scroll position, --p a part's own share of it. The
     name comes from the left, the line reaches out from it, and the tiles
     land at its end one after another. */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    .intro > * {
      --p: clamp(0, var(--s, 1) * 1.3 - var(--late, 0), 1);
      opacity: var(--p);
      transform: translateY(calc((1 - var(--p)) * 2.5rem));
    }
    .claim {
      --late: 0.3;
    }
    .name {
      --p: clamp(0, var(--s, 1) / 0.5, 1);
      opacity: var(--p);
      transform: translateX(calc((1 - var(--p)) * (1 - var(--p)) * -40vw));
    }
    .line {
      transform: scaleX(clamp(0, (var(--s, 1) - 0.35) / 0.35, 1));
      transform-origin: left;
    }
    .tiles li {
      --p: clamp(0, (var(--s, 1) - 0.55 - var(--i) * 0.1) / 0.25, 1);
      opacity: var(--p);
      transform: translateX(calc((1 - var(--p)) * 5rem))
        rotate(calc((1 - var(--p)) * 14deg));
    }
  }

  /* The red panel of the hero photo slides out from behind the tile */
  @media (hover: hover) {
    .tiles li {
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
    .tile:hover::before {
      translate: 0.375rem 0.375rem;
    }
  }
</style>
