<script>
  import { links } from "../data/links.js";

  let menuOpen = $state(false);
  const closeMenu = () => (menuOpen = false);
</script>

<svelte:window onkeydown={(event) => event.key === "Escape" && closeMenu()} />

<nav class="site-nav fixed inset-x-0 top-0 z-50" aria-label="Main">
  <div
    class="max-w-[1280px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between"
  >
    <a href="#home" class="display text-xl font-bold" onclick={closeMenu}>
      Ziaurrahman<span class="accent">.dev</span>
    </a>

    <ul class="hidden md:flex gap-8 font-medium">
      {#each links as link (link.href)}
        <li>
          <a href={link.href} class="py-3">{link.label}</a>
        </li>
      {/each}
    </ul>

    <button
      type="button"
      class="md:hidden -mr-2 w-11 h-11 grid place-items-center"
      aria-expanded={menuOpen}
      aria-controls="mobile-menu"
      aria-label={menuOpen ? "Close menu" : "Open menu"}
      onclick={() => (menuOpen = !menuOpen)}
    >
      <svg
        class="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path
          d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
        />
      </svg>
    </button>
  </div>

  <ul
    id="mobile-menu"
    hidden={!menuOpen}
    class="md:hidden px-5 pb-4 border-t border-white/10"
  >
    {#each links as link (link.href)}
      <li>
        <a
          href={link.href}
          class="block py-3 text-lg font-medium"
          onclick={closeMenu}
        >
          {link.label}
        </a>
      </li>
    {/each}
  </ul>
</nav>

<style>
  .site-nav {
    background: var(--page);
    transition: background-color 0.5s ease;
  }
  .accent {
    color: var(--accent);
    transition: color 0.5s ease;
  }
  .site-nav a:hover {
    color: var(--accent);
  }
  .site-nav :focus-visible {
    outline-color: var(--accent);
  }
</style>
