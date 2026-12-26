<script>
  import { scrollProgress } from "../scrollProgress.js";

  const focus = ["Architecture", "Data flow", "Reliability"];
</script>

{#snippet mark(side)}
  <svg class={["mark", side]} viewBox="0 0 106 100" aria-hidden="true">
    <path
      d="M0 0H48V46C48 74 34 92 9 100L0 81C15 75 23 64 24 48H0ZM58 0H106V46C106 74 92 92 67 100L58 81C73 75 81 64 82 48H58Z"
    />
  </svg>
{/snippet}

<section
  id="statement"
  style:--count={focus.length}
  {@attach scrollProgress({ pin: true })}
>
  <div class="stage">
    <div class="frame">
      <h2 class="display font-extrabold">
        <span class="sr-only">Not only CRUD</span>
        <span class="lead" aria-hidden="true">
          {@render mark("open")}
          <span class="not-only"><span>Not only</span></span>
        </span>
        <span class="crud" aria-hidden="true">
          {#each "CRUD" as letter, i (letter)}
            <span class="letter" style:--i={i}>{letter}</span>
          {/each}
        </span>
      </h2>
      <div class="rule bg-signal" aria-hidden="true"></div>
      <div class="below">
        <p class="question display font-extrabold">
          <span class="so"><span>So?</span></span>
          <span class="what"><span>What do I build?</span></span>
        </p>
        <div class="answer">
          <p class="intro display font-semibold">
            <span>Focused on</span>
          </p>
          <ul class="focus display font-extrabold">
            {#each focus as word, i (word)}
              <li style:--i={i}><span>{word}</span></li>
            {/each}
          </ul>
          {@render mark("close")}
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  /* One block of type, as wide as CRUD. Everything is sized from --c, the font
     size of CRUD, which is as large as the screen's width and height allow.
     This is the finished state; the scroll choreography is added at the end. */
  #statement {
    --room: calc(93svh - 4rem);
    /* Height of the block, and of the question in it, as multiples of --c */
    --tall: 2.02;
    --asked: 0.38;
    --c: min(25vw, max(9rem, var(--room) / (var(--tall) + var(--asked))));
    /* Height left over on squarish screens goes to the marks and last words */
    --more: clamp(
      0rem,
      var(--room) - var(--c) * (var(--tall) + var(--asked)),
      var(--c) * 0.9
    );
    --mark: calc(var(--c) * 0.45 + var(--more) * 0.4);
    --words: calc((var(--c) * 0.555 + var(--more) * 0.45) / var(--count));
    --intro: max(1rem, var(--c) * 0.105);
    --gap: calc(var(--c) * 0.085);
    /* "Not only" and the question each fill their line */
    --lead: calc(var(--c) * 0.714 - var(--mark) * 0.219);
    --question: calc(var(--c) * 0.306);
    /* Half of the height that the answer needs and the question does not */
    --spare: calc(var(--c) * 0.143 + var(--more) * 0.2);
    /* The closing mark comes in from the right */
    overflow-x: clip;
  }
  .stage {
    display: grid;
    place-content: center;
    padding-block: 5rem;
  }
  .frame {
    width: calc(var(--c) * 3.594);
  }
  h2 {
    font-size: var(--c);
  }
  .mark {
    flex: none;
    height: var(--mark);
    fill: var(--accent);
  }
  .question,
  .intro {
    color: var(--accent);
  }
  .mark,
  .question,
  .intro {
    transition:
      fill 0.5s ease,
      color 0.5s ease;
  }
  .open path {
    transform: rotate(180deg);
    transform-origin: 53px 50px;
  }

  .lead {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: calc(var(--c) * 0.17);
  }
  /* A line height of 0.7 is exactly the height of a capital letter. Negative
     margins put the letters themselves, not their boxes, on the edges. */
  .not-only {
    margin-inline: -0.078em -0.023em;
    padding-right: 0.05em;
    font-size: var(--lead);
    line-height: 0.7;
    letter-spacing: -0.03em;
    white-space: nowrap;
  }
  .not-only > span,
  .question > span > span,
  .intro > span,
  .focus span {
    display: inline-block;
  }

  .crud {
    display: flex;
    margin-inline: -0.047em -0.012em;
    line-height: 0.7;
    letter-spacing: -0.03em;
  }

  .rule {
    height: max(0.375rem, var(--c) * 0.028);
    margin-block: var(--gap);
  }
  .below {
    position: relative;
    white-space: nowrap;
  }
  .question {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: calc(var(--c) * 0.166);
    font-size: var(--question);
    line-height: 0.7;
  }

  /* "Focused on Architecture" is one line, and the next words step down from
     there towards the closing mark */
  .answer {
    display: flex;
    align-items: baseline;
  }
  .intro {
    font-size: var(--intro);
    line-height: 1;
  }
  .focus {
    flex: 1;
    margin-inline: calc(var(--c) * 0.13) calc(var(--c) * 0.15);
    font-size: var(--words);
    line-height: 0.9;
  }
  /* From the left edge for the first word to the right edge for the last */
  .focus li {
    --across: calc(var(--i) / (var(--count) - 1) * 100%);
    position: relative;
    left: var(--across);
    width: max-content;
    translate: calc(var(--across) * -1);
  }
  .close {
    align-self: center;
    margin-left: auto;
  }

  /* Squarish screens have the height for a line of its own */
  @media (max-aspect-ratio: 3/2) {
    #statement {
      --tall: 2.21;
      --intro: calc(var(--c) * 0.13);
      --spare: calc(var(--c) * 0.238 + var(--more) * 0.2);
    }
    .answer {
      flex-wrap: wrap;
    }
    .intro {
      flex-basis: 100%;
    }
    .focus {
      margin-top: calc(var(--c) * 0.06);
      margin-left: 0;
    }
  }

  /* Upright screens: the marks get rows of their own, and "So?" its own line */
  @media (max-aspect-ratio: 5/6) {
    #statement {
      --tall: calc(2.6 + var(--count) * 0.436);
      --asked: 1.13;
      --c: min(25vw, var(--room) / (var(--tall) + 1.4));
      --mark: clamp(
        var(--c) * 0.68,
        (var(--room) - var(--c) * (var(--tall) + var(--asked))) / 2,
        42vw
      );
      --words: calc(var(--c) * 0.484);
      --intro: calc(var(--c) * 0.24);
      --gap: calc(var(--c) * 0.19);
      --lead: calc(var(--c) * 0.7425);
      --question: calc(var(--c) * 0.39);
      --spare: calc(
        var(--c) * (var(--count) * 0.218 - 0.185) + var(--mark) * 0.75
      );
    }
    .lead,
    .question {
      flex-direction: column;
      align-items: flex-start;
      gap: calc(var(--c) * 0.24);
    }
    .question {
      gap: calc(var(--c) * 0.17);
      margin-bottom: calc(var(--c) * 0.2);
    }
    .so {
      font-size: 1.8em;
    }
    .focus {
      flex-basis: 100%;
      margin-block: calc(var(--c) * 0.1) calc(var(--c) * 0.22);
      margin-right: 0;
    }
    .focus li {
      --across: 0%;
    }
  }

  /* Scroll choreography. --t counts the screens scrolled since the section came
     into view: 4.75 in total, with the stage pinned from 0.95. --p is each
     part's own 0-1 share of it, starting at --at and lasting --for; --r is
     what remains, eased. */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    #statement {
      --asked: 0;
      --t: calc(var(--s, 0) * 4.75);
      height: 480svh;
    }
    .stage {
      position: sticky;
      top: 0;
      height: 100svh;
      padding-block: 4rem 0;
    }
    .frame,
    .mark,
    .not-only > span,
    .letter,
    .rule,
    .question,
    .question > span > span,
    .intro > span,
    .focus span {
      --p: clamp(0, (var(--t) - var(--at)) / var(--for), 1);
      --r: calc((1 - var(--p)) * (1 - var(--p)));
    }

    /* Centred around the question at first, then moves up for the answer */
    .frame {
      --at: 3.55;
      --for: 0.65;
      --wait: calc(1 - var(--p));
      translate: 0 calc(var(--wait) * var(--spare));
    }

    /* The opening mark arrives giant and shrinks into its corner */
    .open {
      --at: 0.46;
      --for: 0.57;
      --size: calc(1 + var(--r) * 2.4);
      transform-origin: 0 0;
      transform: scale(var(--size));
    }

    /* Words rise out of a mask, which leaves room for descenders */
    .not-only,
    .question > span,
    .intro,
    .focus li {
      overflow: hidden;
      padding: 0.1em 0.05em 0.25em 0;
      margin-block: -0.1em -0.25em;
    }
    .not-only > span,
    .intro > span,
    .focus span {
      transform: translateY(calc(var(--r) * 1.4em));
    }
    .not-only > span {
      --at: 0.89;
      --for: 0.39;
    }

    /* The letters fly up from below the screen, one after another */
    .letter {
      --at: calc(0.96 + var(--i) * 0.195);
      --for: 0.43;
      --turn: -24deg;
      transform: translateY(calc(var(--r) * 100svh))
        rotate(calc(var(--r) * var(--turn)));
    }
    .letter:nth-child(even) {
      --turn: 24deg;
    }

    .rule {
      --at: 1.85;
      --for: 0.46;
      transform: scaleX(var(--p));
      transform-origin: left;
    }

    /* "So?" has a moment to itself before the rest of the question joins it.
       Both leave through the top before the answer rises in their place. */
    .question {
      --at: 3.6;
      --for: 0.2;
      --gone: var(--p);
      position: absolute;
      inset: 0 0 auto;
    }
    .question > span > span {
      --for: 0.32;
      transform: translateY(calc((var(--r) - var(--gone)) * 1.4em));
    }
    .so > span {
      --at: 2.07;
    }
    .what > span {
      --at: 2.7;
    }

    .intro > span {
      --at: 3.78;
      --for: 0.26;
    }
    .focus span {
      --at: calc(3.86 + var(--i) * 0.11);
      --for: 0.3;
    }
    .close {
      --at: 3.88;
      --for: 0.5;
      transform: translate(calc(var(--r) * 40vw), calc(var(--r) * 60svh))
        rotate(calc(var(--r) * 60deg));
    }
  }

  /* On upright screens the opening mark also fills the space above it until
     the answer needs the height */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) and (max-aspect-ratio: 5/6) {
    .open {
      --size: calc(1 + var(--wait) * 0.5 + var(--r) * 0.55);
      transform: translateY(calc(var(--wait) * -50%)) scale(var(--size));
    }
  }
</style>
