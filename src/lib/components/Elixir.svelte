<script>
  import logo from "../../assets/stacks/elixir-logo.svg";
  import { scrollProgress } from "../scrollProgress.js";

  const code = `# What I like so far
["BEAM", "pipe operator", "OTP"]
|> Enum.join(", ")
|> IO.puts()`;

  // Every second part of a line gets a colour, chosen by its first character
  const colors = { "#": "comment", '"': "string", "|": "operator" };
  const colored = (line) =>
    line.split(/(#.*|"[^"]*"|\|>|[A-Z]\w+)/).map((text, i) => ({
      text,
      type: i % 2 ? (colors[text[0]] ?? "module") : undefined,
    }));

  // Scrolling types the code: a line starts after the characters before it
  let count = 0;
  const lines = code.split("\n").map((line) => {
    const start = count;
    count += line.length + 1;
    return { parts: colored(line), start, length: line.length };
  });
</script>

<div
  id="elixir"
  class="card relative"
  {@attach scrollProgress({ from: 0.95, to: 0.7 })}
>
  <div
    class="panel absolute inset-0 bg-signal rounded-md"
    aria-hidden="true"
  ></div>
  <div class="face relative rounded-md bg-butter text-marine">
    <h3 class="display font-extrabold leading-none">
      Also learning
      <a href="https://elixir-lang.org/">
        <img src={logo} width="583" height="245" alt="Elixir" />
      </a>
    </h3>
    <pre translate="no"><code
        style:--characters={code.length}
        {@attach scrollProgress({ from: 0.9, to: 0.45 })}>
        {#each lines as { parts, start, length }, i (start)}
          <span class="ln" style:--start={start} style:--length={length}>
            <span class="number" aria-hidden="true">{i + 1}</span>
            <span class="text"
              >{#each parts as { text, type }, n (n)}<span class={type}
                  >{text}</span
                >{/each}</span
            >
          </span>
        {/each}
      </code></pre>
  </div>
</div>

<style>
  .card {
    margin-top: 4.5rem;
  }
  .panel {
    transform: translate(0.75rem, 0.75rem);
  }
  .face {
    display: grid;
    overflow: clip;
  }
  h3 {
    display: grid;
    gap: 1rem;
    padding: 1.5rem;
    font-size: 1.75rem;
  }
  h3 a {
    justify-self: start;
    outline-color: #0a2f66;
  }
  h3 img {
    width: auto;
    height: 3.5rem;
  }

  pre {
    --gutter: 2.6em;
    align-content: center;
    /* Over the card's edges, or rounding lets a line of butter through */
    margin: -1px;
    padding-block: 1.1em;
    background: #072450;
    color: #dce6f5;
    font:
      400 min(3.7vw, 1rem) / 1.7 "JetBrains Mono",
      ui-monospace,
      monospace;
    /* Only .text keeps its spaces, not the markup around it */
    white-space: normal;
  }
  code {
    display: block;
    font: inherit;
  }
  .ln {
    position: relative;
    display: flex;
  }
  .number {
    width: var(--gutter);
    padding-right: 1em;
    color: #86a1d1;
    text-align: right;
    user-select: none;
  }
  .text {
    white-space: pre;
    /* The font would draw |> as a triangle */
    font-variant-ligatures: none;
  }
  .comment {
    color: #ffe694;
  }
  .operator {
    color: #ff8f9b;
  }
  .string {
    color: #ffbcc3;
  }
  .module {
    color: #8ab8ff;
  }

  @media (min-width: 768px) {
    .card {
      margin-top: 5.5rem;
    }
    .face {
      grid-template-columns: auto 1fr;
    }
    h3 {
      gap: 1.25rem;
      padding: clamp(1.75rem, 2.9vw, 2.5rem);
      font-size: clamp(1.5rem, 2.7vw, 2.25rem);
    }
    h3 img {
      height: clamp(3.5rem, 5.6vw, 4.75rem);
    }
    pre {
      --gutter: 3.4em;
      font-size: clamp(0.875rem, 1.4vw, 1.25rem);
    }
  }

  /* An integer, so that only whole characters are typed */
  @property --typed {
    syntax: "<integer>";
    inherits: true;
    initial-value: 0;
  }

  /* --s (0-1) is the scroll position of the card, and in it that of the code.
     --n is how many characters of a line are typed. */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    .card {
      opacity: var(--s, 1);
      transform: translateY(calc((1 - var(--s, 1)) * 3rem));
    }
    .panel {
      transform: translate(
        calc(var(--s, 1) * 0.75rem),
        calc(var(--s, 1) * 0.75rem)
      );
    }
    code {
      --typed: calc(var(--s, 1) * var(--characters));
    }
    .ln {
      --n: calc(var(--typed) - var(--start));
    }
    .text {
      clip-path: inset(0 calc(100% - max(0, var(--n)) * 1ch) 0 0);
    }
    /* The cursor, only in the line being typed, and in the last one to stay */
    .ln::after {
      content: "";
      position: absolute;
      inset-block: 0.15em;
      left: calc(var(--gutter) + min(var(--n), var(--length)) * 1ch);
      width: 1ch;
      background: #ffe694;
      opacity: min(var(--n) + 1, var(--length) + 1 - var(--n));
    }
    .ln:last-child::after {
      opacity: calc(var(--n) + 1);
    }
  }
</style>
