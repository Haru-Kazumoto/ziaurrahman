<script>
  import photo from "../../assets/hero_second.jpeg";
  import { scrollProgress } from "../scrollProgress.js";

  const lead =
    "I care about what sits beneath the interface: how an application is structured, how data moves through it, and whether it holds up when people depend on it.";
  const words = lead.split(" ");
  // Words of the lead that end in butter
  const keywords = ["structured,", "data", "moves", "holds", "up"];

  const points = [
    {
      title: "Architecture",
      text: "Clear boundaries between layers, so each part is easier to test and safer to change.",
    },
    {
      title: "Data flow",
      text: "Every piece of data has a clear path, from the request to the database and back, and only the right people can reach it.",
    },
    {
      title: "Reliability",
      text: "Failures are expected and handled, so the app stays dependable in daily use.",
    },
  ];
</script>

<section id="about" {@attach scrollProgress({ from: 1, to: -1 })}>
  <!-- The photo is a backdrop that dissolves into the page -->
  <div class="photo">
    <img
      loading="lazy"
      src={photo}
      width="876"
      height="1164"
      alt="Ziaurrahman outdoors in a black T-shirt with a strap across the chest"
      class="w-full h-full object-cover"
    />
  </div>

  <div class="relative max-w-[1280px] mx-auto px-5 md:px-8">
    <h2
      class="display font-extrabold leading-none"
      {@attach scrollProgress({ from: 1, to: 0.55 })}
    >
      <span class="sr-only">About me</span>
      <span class="title" aria-hidden="true">
        {#each ["About", "me"] as word, i (word)}
          <span class="rise"><span style:--i={i}>{word}</span></span>
        {/each}
      </span>
    </h2>

    <p
      class="lead mt-5 md:mt-6 font-semibold text-pretty"
      {@attach scrollProgress({ from: 0.9, to: 0.42 })}
    >
      <span class="sr-only">{lead}</span>
      <span aria-hidden="true" style:--count={words.length}>
        {#each words as word, n (n)}<span
            class={["word", keywords.includes(word) && "key"]}
            style:--n={n}>{word}</span
          >{" "}{/each}
      </span>
    </p>

    <ul class="points" {@attach scrollProgress({ from: 0.98, to: 0.62 })}>
      {#each points as { title, text }, i (title)}
        <li
          class="point"
          style:--i={i}
          {@attach scrollProgress({ from: 0.85, along: true })}
        >
          <h3 class="display text-2xl font-bold text-butter">{title}</h3>
          <p class="mt-2 xl:text-lg leading-relaxed text-pretty text-gray-300">
            {text}
          </p>
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  #about {
    --photo-w: min(100vw, 26rem);
    position: relative;
    overflow-x: clip;
    /* The title overlaps the bottom of the photo */
    padding: calc(var(--photo-w) * 1.05 - 2.5rem) 0 5rem;
  }

  /* The face keeps its own colours. The sky beside it turns blue, and the edges
     fade out in an oval, so there is no frame around the photo. */
  .photo {
    --oval: radial-gradient(
      80% 50% at 80% 50%,
      #000 58%,
      rgb(0 0 0 / 0.8) 73%,
      rgb(0 0 0 / 0.3) 89%,
      transparent
    );
    /* From the chin down it makes room for the text */
    --fade: linear-gradient(#000 76%, transparent 98%);
    position: absolute;
    top: 1.5rem;
    right: 0;
    width: var(--photo-w);
    aspect-ratio: 20 / 21;
    isolation: isolate;
    background: #0a2f66;
    mask-image: var(--oval), var(--fade);
    mask-composite: intersect;
  }
  .photo img {
    object-position: 100% 25%;
  }
  .photo::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, #3560bd 22%, #9ab3ed 48%, #fff 63%);
    mix-blend-mode: multiply;
  }

  h2 {
    font-size: min(15vw, 8.5rem);
  }
  .title {
    display: flex;
    gap: 0.22em;
  }
  .rise > span {
    display: inline-block;
  }
  .lead {
    max-width: 21em;
    font-size: 1.5rem;
    line-height: 1.4;
  }
  .word.key {
    color: #ffe694;
  }

  /* The points go down like stairs, joined by one red line. On phones it runs
     down the side of a point and then across to the next one. */
  .points {
    --line: 4px;
    --indent: 1.25rem;
    margin-top: 2.5rem;
  }
  .point {
    position: relative;
    margin-left: calc(var(--i) * var(--indent));
    padding: 0 0 2rem var(--indent);
  }
  .point:last-child {
    padding-bottom: 0;
  }
  .point::before,
  .point::after {
    content: "";
    position: absolute;
    left: 0;
    background: #e3172d;
  }
  .point::before {
    top: 0;
    width: var(--line);
    height: 100%;
    transform-origin: top;
  }
  .point::after {
    bottom: 0;
    width: calc(var(--indent) + var(--line));
    height: var(--line);
    transform-origin: left;
  }
  .point:last-child::after {
    display: none;
  }

  /* Tablet and up: photo on the right, the points side by side. The line runs
     across the top of a point and then down to the next one. */
  @media (min-width: 768px) {
    #about {
      /* Beyond 100rem the photo stays near the text and fades on both sides */
      --outside: max(0px, (100vw - 100rem) / 2);
      padding: 7rem 0;
      /* The navbar link lands with all three points on screen */
      scroll-margin-top: -5.25rem;
    }
    .photo {
      --fade: linear-gradient(#000 66%, transparent 84%);
      top: 2.5rem;
      right: var(--outside);
      width: auto;
      /* Small enough to keep the face above the last point */
      height: clamp(36rem, 52vw, 45rem);
      aspect-ratio: 876 / 1164;
      mask-image:
        var(--oval), var(--fade),
        linear-gradient(to left, transparent, #000 min(var(--outside), 10rem));
    }
    h2 {
      font-size: min(10vw, 8.5rem);
    }
    .lead {
      /* Stays clear of the bright sky on tablets */
      max-width: min(21em, 57vw);
      font-size: clamp(1.625rem, 2.2vw, 2rem);
      line-height: 1.35;
    }
    .points {
      --gap: clamp(1.5rem, 3.5vw, 3rem);
      --step: 3rem;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      column-gap: var(--gap);
      margin-top: 3rem;
    }
    .point,
    .point:last-child {
      margin: calc(var(--i) * var(--step)) 0 0;
      padding: 1.5rem 0 0;
    }
    .point::before {
      width: calc(100% + var(--gap) + var(--line));
      height: var(--line);
      transform-origin: left;
    }
    .point:last-child::before {
      width: 100%;
    }
    .point::after {
      top: 0;
      bottom: auto;
      left: calc(100% + var(--gap));
      width: var(--line);
      height: calc(var(--step) + var(--line));
      transform-origin: top;
    }
  }

  /* Scroll effects. --s (0-1) is each part's own scroll position, so
     everything also plays backwards. */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    /* Fades in, and moves a little slower than the text in front of it. It
       follows the section, because its own position changes as it moves. */
    .photo {
      opacity: clamp(0, (var(--s, 1) - 0.02) / 0.33, 1);
      transform: translateY(calc((var(--s, 0.5) - 0.5) * 8rem));
      will-change: transform, opacity;
    }

    .rise {
      overflow: hidden;
      padding: 0.1em 0.05em 0.25em 0;
      margin: -0.1em -0.05em -0.25em 0;
    }
    .rise > span {
      --p: clamp(0, var(--s, 1) * 1.4 - var(--i) * 0.4, 1);
      transform: translateY(calc((1 - var(--p)) * 1.4em));
    }

    /* The lead lights up word by word */
    .word {
      --p: clamp(0, (var(--s, 1) * 1.2 - var(--n) / var(--count)) / 0.2, 1);
      opacity: calc(0.3 + var(--p) * 0.7);
    }
    .word.key {
      color: color-mix(in srgb, #ffe694 calc(var(--p) * 100%), currentColor);
    }

    /* --p is a point's own progress: the line gets there, the text follows */
    .points {
      --all: var(--s, 1);
    }
    .point {
      --p: var(--s, 1);
    }
    .point > * {
      --q: clamp(0, var(--p) * 1.25 - 0.25, 1);
      opacity: var(--q);
      transform: translateY(calc((1 - var(--q)) * 2rem));
    }
    .point::before {
      transform: scaleY(min(var(--p) / 0.9, 1));
    }
    .point::after {
      transform: scaleX(max(0, (var(--p) - 0.9) / 0.1));
    }
  }

  /* Side by side they share one scroll position and take turns */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) and (min-width: 768px) {
    .point {
      --p: clamp(0, (var(--all) - var(--i) * 0.33) / 0.34, 1);
    }
    .point::before {
      transform: scaleX(min(var(--p) / 0.8, 1));
    }
    .point::after {
      transform: scaleY(max(0, (var(--p) - 0.8) / 0.2));
    }
  }
</style>
