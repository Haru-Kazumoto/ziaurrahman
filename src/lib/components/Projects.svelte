<script>
  import { projects } from "../data/projects.js";
  import { followScroll } from "../followScroll.js";
  import ProjectCard from "./ProjectCard.svelte";
</script>

<section
  id="projects"
  style:--count={projects.length}
  {@attach followScroll}
  class="max-w-[1280px] mx-auto px-5 md:px-8 pt-16 md:pt-24"
>
  <h2 class="display text-4xl md:text-6xl font-extrabold leading-none">
    <span class="sr-only">My Handcrafts</span>
    <span aria-hidden="true">
      {#each ["My", "Handcrafts"] as word, w (word)}
        <span class="rise">
          {#each word as letter, n (n)}<span style:--n={n + w * 2}>
              {letter}
            </span>{/each}
        </span>{" "}
      {/each}
    </span>
  </h2>
  <p class="mt-5 mb-12 max-w-md text-lg leading-relaxed">
    Freelancing since 2023, mostly as a
    <span class="whitespace-nowrap">full-stack</span> developer.
  </p>

  <ul class="stack">
    {#each projects as project, i (project.title)}
      <li class="stack-item" style:--i={i}>
        <ProjectCard {project} flip={i % 2 === 1} />
      </li>
    {/each}
  </ul>
</section>

<style>
  /* Projects: each card pins under the navbar and the next one covers it.
     --enter (0-1) and --depth (cards on top) are set from the scroll position. */
  #projects {
    --step: 0.75rem;
    --card-h: min(100svh - 9rem, 26rem);
    /* Centred in the space below the navbar, never closer than 5.25rem */
    --pin: max(5.25rem, (100svh + 1.75rem - var(--card-h)) / 2);
    /* Ends the page exactly when the last card reaches its pin */
    padding-bottom: calc(
      100svh - var(--pin) - (var(--count) - 1) * var(--step) - var(--card-h)
    );
  }
  .stack {
    display: flex;
    flex-direction: column;
    /* Scroll distance per card: contents finish appearing 45svh after the pin */
    gap: 90svh;
  }
  /* Holds the last card in place while its contents appear */
  .stack::after {
    content: "";
    margin-top: -35svh;
  }
  .stack-item {
    position: sticky;
    top: calc(var(--pin) + var(--i) * var(--step));
  }

  @media (min-width: 640px) {
    #projects {
      --card-h: min(100svh - 9rem, 42rem);
    }
  }

  @media (min-width: 1024px) {
    #projects {
      --card-h: min(100svh - 9rem, 30rem);
    }
  }

  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    /* The section title rises letter by letter */
    .rise {
      display: inline-block;
      overflow: hidden;
      padding-block: 0.1em 0.25em;
      margin-block: -0.1em -0.25em;
    }
    .rise > span {
      display: inline-block;
      transform: translateY(
        calc((1 - clamp(0, var(--title, 1) * 2 - var(--n) / 12, 1)) * 130%)
      );
    }
  }

  @media (prefers-reduced-motion: reduce), (max-height: 520px) {
    #projects {
      padding-bottom: 6rem;
    }
    .stack {
      gap: 1.5rem;
    }
    .stack::after {
      display: none;
    }
    .stack-item {
      position: static;
    }
  }
</style>
