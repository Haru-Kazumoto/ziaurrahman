<script>
  import { onMount } from "svelte";
  import photo from "../../assets/hero_main.jpeg";
  import { stats as totals } from "../data/stats.js";

  let stats = $state(totals.map((stat) => ({ ...stat })));

  // Stats count up from zero as they slide in
  onMount(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const begin = performance.now() + 500;
    let frame;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - begin) / 1200));
      const eased = 1 - (1 - t) ** 3;
      totals.forEach(({ value }, i) => {
        stats[i].value = value.replace(/\d+/, (n) => Math.round(n * eased));
      });
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    tick(performance.now());
    return () => cancelAnimationFrame(frame);
  });
</script>

<section
  id="home"
  class="hero lg:min-h-[100svh] flex items-center pt-24 md:pt-28 pb-16 lg:pt-24 lg:pb-12 overflow-hidden"
>
  <div
    class="hero-grid w-full max-w-[1280px] mx-auto px-5 md:px-8 grid gap-12 items-center"
  >
    <!-- Text -->
    <div class="hero-text relative z-10">
      <p
        class="hero-role from-left text-xl md:text-2xl font-semibold text-butter"
      >
        Software Engineer
      </p>
      <h1
        class="from-left hero-name display font-extrabold leading-none mt-3"
        style="--delay: 0.1s"
      >
        Ziaurrahman
      </h1>
      <div
        class="hero-rule from-left w-24 h-1.5 bg-signal mt-7"
        style="--delay: 0.2s"
        aria-hidden="true"
      ></div>
      <p
        class="from-left mt-7 lg:max-w-[20rem] xl:max-w-none text-xl font-bold leading-snug"
        style="--delay: 0.3s"
      >
        <span class="inline-block">Building Software.</span>
        <span class="inline-block">Engineering Solutions.</span>
      </p>
      <p
        class="from-left mt-3 max-w-md lg:max-w-[20rem] xl:max-w-md text-lg text-pretty leading-relaxed text-gray-300"
        style="--delay: 0.35s"
      >
        A Software Engineer passionate about designing and building reliable,
        scalable, and impactful digital solutions.
      </p>
      <div
        class="from-left mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"
        style="--delay: 0.4s"
      >
        <a
          href="#contact"
          class="bg-signal hover:bg-signal-dark px-7 py-3.5 rounded-md font-semibold transition-colors"
        >
          Let's talk
        </a>
        <a
          href="#projects"
          class="py-3 font-semibold text-butter underline decoration-2 underline-offset-8 hover:text-white transition-colors"
        >
          See my projects
        </a>
      </div>
    </div>

    <!-- Photo -->
    <div class="from-right hero-photo relative mx-auto" style="--delay: 0.2s">
      <div
        class="absolute inset-0 translate-x-4 translate-y-4 bg-signal rounded-md"
        aria-hidden="true"
      ></div>
      <div class="relative aspect-[5/7] rounded-md overflow-hidden">
        <img
          src={photo}
          width="668"
          height="1002"
          alt="Portrait of Ziaurrahman in a black suit with a medal, looking up"
          class="w-full h-full object-cover"
        />
        <div class="hero-shade absolute inset-0" aria-hidden="true"></div>
      </div>
    </div>

    <!-- Stats -->
    <dl
      class="hero-stats grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-12 lg:text-right"
    >
      {#each stats as stat, i (stat.label)}
        <div
          style:--delay="{0.4 + i * 0.1}s"
          class="from-right flex flex-col-reverse justify-end lg:flex-col"
        >
          <dt class="text-sm md:text-base text-gray-300">
            {stat.label}
          </dt>
          <dd class="display text-4xl md:text-5xl font-bold text-butter">
            {stat.value}
          </dd>
        </div>
      {/each}
    </dl>
  </div>
</section>

<style>
  /* The hero's own background fades away with the theme change */
  .hero {
    position: relative;
  }
  .hero::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(90% 80% at 85% 0%, #12438a, transparent 70%);
    transition: opacity 0.5s ease;
  }
  :global(.on-butter) .hero::before {
    opacity: 0;
  }
  .hero-grid {
    position: relative;
    opacity: var(--hero-fade, 1);
  }
  /* Coming back from butter, wait for the background before showing the hero */
  @keyframes hero-back {
    0%,
    50% {
      opacity: 0;
    }
  }
  :global(.was-butter:not(.on-butter)) .hero-grid {
    animation: hero-back 0.5s ease;
  }

  .hero-photo {
    width: min(100%, 24rem);
  }

  /* Mobile: photo card on top, with the name over its lower edge */
  @media (max-width: 767.98px) {
    .hero-photo {
      order: -1;
    }
    .hero-text,
    .hero-stats {
      width: min(100%, 24rem);
      margin-inline: auto;
    }
    .hero-text {
      margin-top: -9.25rem;
    }
    .hero-role,
    .hero-name {
      padding-left: 1rem;
    }
    .hero-name {
      font-size: min(10.2vw, 2.9rem);
    }
    /* The photo's red panel sits here, so the short red rule is not needed */
    .hero-rule {
      display: none;
    }
    .hero-text .hero-rule + p {
      margin-top: 4.5rem;
    }
    .hero-shade {
      background: linear-gradient(
        0deg,
        rgb(7 36 80 / 0.9),
        rgb(7 36 80 / 0.65) 22%,
        transparent 45%
      );
    }
  }

  /* Tablet: text and photo side by side, stats in a row underneath */
  @media (min-width: 768px) {
    .hero-grid {
      grid-template-columns: minmax(0, 1fr) minmax(0, 40%);
    }
    .hero-stats {
      grid-column: 1 / -1;
    }
    .hero-name {
      font-size: 5.6vw;
    }
  }

  /* Desktop: three columns, with the name running onto the photo */
  @media (min-width: 1024px) {
    .hero-grid {
      grid-template-columns: auto auto minmax(0, 1fr);
    }
    .hero-stats {
      grid-column: auto;
    }
    .hero-name {
      font-size: clamp(3.8rem, calc(10.5vw - 2.9rem), 5.5rem);
      white-space: nowrap;
      margin-right: -8rem;
    }
    .hero-photo {
      width: clamp(17rem, calc((100svh - 11rem) * 0.7), min(33vw, 26rem));
    }
    .hero-shade {
      background: linear-gradient(90deg, rgb(7 36 80 / 0.8), transparent 45%);
    }
  }

  /* Entrance: text slides in from the left, photo and stats from the right */
  @keyframes slide-in {
    from {
      opacity: 0;
      transform: translateX(var(--from));
    }
  }

  .from-left,
  .from-right {
    animation: slide-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) var(--delay, 0s)
      backwards;
  }

  .from-left {
    --from: -5rem;
  }
  .from-right {
    --from: 5rem;
  }

  @media (prefers-reduced-motion: no-preference) and (min-width: 1024px) {
    /* The hero photo scrolls a little slower than the text */
    .hero-photo {
      translate: 0 calc(var(--scrolled, 0) * 6rem);
    }
  }
</style>
