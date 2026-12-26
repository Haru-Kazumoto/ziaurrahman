<script>
  let { project, flip = false } = $props();
</script>

<article class={["card", flip && "flip"]}>
  <div class="card-media">
    <img
      src={project.image}
      alt="Screenshot of {project.title}"
      width="1910"
      height="902"
      class="w-full aspect-[1910/902] object-cover object-top"
    />
    <p class="card-years md:text-xl font-bold">{project.years}</p>
  </div>
  <div class="card-text">
    <p class="card-kind md:text-xl font-semibold text-butter">
      {project.kind}
    </p>
    <h3 class="card-title display font-extrabold">
      {project.title}
    </h3>
    <div class="card-rule w-24 h-1.5 bg-signal mt-5" aria-hidden="true"></div>
    <p class="mt-3 md:mt-5 leading-relaxed text-pretty text-gray-300">
      {project.text}
    </p>
  </div>
</article>

<style>
  .card {
    position: relative;
    overflow: hidden;
    display: grid;
    align-content: center;
    gap: 1.5rem;
    height: var(--card-h);
    padding: 1.25rem;
    border-radius: 0.75rem;
    background:
      radial-gradient(90% 80% at 85% 0%, #1a55a8, transparent 70%), #12438a;
    color: #ffffff;
    transform: scale(calc(1 - var(--depth, 0) * 0.04));
    transform-origin: top;
  }
  .card.flip {
    background:
      radial-gradient(90% 80% at 15% 0%, #12438a, transparent 70%), #0a2f66;
  }
  .card::after {
    content: "";
    position: absolute;
    inset: 0;
    background: #072450;
    opacity: calc(var(--depth, 0) * 0.3);
    pointer-events: none;
  }
  .card-media,
  .card-text {
    --side: 1;
    opacity: var(--enter, 1);
    transform: translateX(calc((1 - var(--enter, 1)) * var(--side) * 35%));
  }
  .card-media {
    --side: -1;
    --panel-y: 0.5rem;
    position: relative;
  }
  /* Same red panel as behind the hero photo */
  .card-media::before {
    content: "";
    position: absolute;
    inset: 0;
    translate: var(--panel, var(--panel-y)) var(--panel-y);
    border-radius: 0.375rem;
    background: #e3172d;
  }
  .card-media img {
    position: relative;
    border-radius: 0.375rem;
  }
  /* A tab on the red panel, in the corner where the panel sticks out */
  .card-years {
    position: absolute;
    right: calc(var(--panel, var(--panel-y)) * -1);
    bottom: calc(var(--panel-y) * -1);
    padding: 0.375rem 0.875rem;
    border-radius: 0.375rem 0;
    background: #e3172d;
    line-height: 1.25;
  }
  .card-title {
    margin-top: 0.25rem;
    font-size: 1.5rem;
    line-height: 1.1;
  }
  /* As in the hero, phones have the red panel instead of the rule */
  .card-rule {
    display: none;
  }

  /* Short phones: keep everything inside the fixed card height */
  @media (max-width: 639.98px) and (max-height: 639.98px) {
    .card {
      gap: 1.25rem;
      padding-block: 1rem;
    }
    .card-kind {
      display: none;
    }
    .card-title {
      font-size: 1.25rem;
    }
  }

  @media (min-width: 640px) {
    .card {
      gap: 2.25rem;
      padding: 2rem;
    }
    /* The image gives way so the text always fits the card's height */
    .card-media {
      width: min(100%, (var(--card-h) - 18.5rem) * 2.117);
    }
    .card-media {
      --panel-y: 1rem;
    }
    .card-title {
      font-size: 2.25rem;
    }
    .card-rule {
      display: block;
    }
  }

  @media (min-width: 1024px) {
    .card {
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      align-items: center;
      gap: 3.5rem;
      padding: 2rem 3rem;
    }
    .card-media {
      width: 100%;
    }
    .card-title {
      font-size: clamp(1.625rem, 2.6vw, 2.25rem);
    }
    .card.flip {
      grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    }
    .flip .card-media {
      --side: 1;
      --panel: -1rem;
      order: 1;
    }
    .flip .card-years {
      right: auto;
      left: var(--panel);
      border-radius: 0 0.375rem;
    }
    .flip .card-text {
      --side: -1;
    }
  }

  /* Scroll choreography. --p is each part's own 0-1 share of the card's
     --enter, starting at --d, so it plays forwards and backwards. */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    .card-media,
    .card-media::before,
    .card-years,
    .card-text > * {
      --p: clamp(0, (var(--enter, 1) - var(--d, 0)) / 0.5, 1);
    }
    /* The image swings in like a door */
    .card-media {
      --d: 0.1;
      opacity: var(--p);
      transform: perspective(70rem)
        translateX(calc((1 - var(--p)) * var(--side) * 40%))
        rotateY(calc((1 - var(--p)) * var(--side) * -35deg));
    }
    /* The red panel slides out from behind it, with the years */
    .card-years {
      opacity: var(--p);
    }
    .card-media::before,
    .card-years {
      --d: 0.5;
      transform: translate(
        calc((var(--p) - 1) * var(--panel, var(--panel-y))),
        calc((var(--p) - 1) * var(--panel-y))
      );
    }
    /* The text arrives line by line */
    .card-text {
      opacity: 1;
      transform: none;
    }
    .card-text > * {
      opacity: var(--p);
      transform: translateX(calc((1 - var(--p)) * var(--side) * 6rem));
    }
    .card-text > :nth-child(1) {
      --d: 0.1;
    }
    .card-text > :nth-child(2) {
      --d: 0.2;
    }
    .card-text > :nth-child(3) {
      --d: 0.3;
    }
    .card-text > :nth-child(4) {
      --d: 0.5;
    }
    .card-text > .card-rule {
      transform: scaleX(var(--p));
      transform-origin: left;
    }
  }
  .card-media img {
    transition: translate 0.3s ease;
  }

  @media (hover: hover) {
    .card:hover .card-media img {
      translate: 0 -0.375rem;
    }
  }

  /* Plain list when motion is off or the screen is too short to pin a card */
  @media (prefers-reduced-motion: reduce), (max-height: 520px) {
    .card {
      height: auto;
      transform: none;
    }
    .card::after {
      display: none;
    }
    .card-media,
    .card-text {
      opacity: 1;
      transform: none;
    }
    .card-media {
      width: 100%;
    }
  }

  @media (max-height: 520px) and (min-width: 640px) {
    .card {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: center;
    }
  }
</style>
