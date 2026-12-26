<script>
  // From Anthropic's press kit, the version for dark backgrounds
  import logo from "../../assets/stacks/claude-logo.svg";
  import { scrollProgress } from "../scrollProgress.js";
</script>

<h3 id="claude" {@attach scrollProgress({ from: 0.92, to: 0.35 })}>
  <span class="aside display font-extrabold">
    Oh, and shoutout to my coding partner
  </span>
  <img class="logo" src={logo} width="9156" height="2000" alt="Claude" />
</h3>

<style>
  h3 {
    margin-top: 7rem;
  }
  .aside {
    display: block;
    font-size: 1.75rem;
    line-height: 1;
    text-wrap: balance;
  }
  .logo {
    width: 100%;
    height: auto;
    margin-top: 1.75rem;
  }

  @media (min-width: 768px) {
    h3 {
      margin-top: 10rem;
    }
    .aside {
      font-size: clamp(2rem, 3.6vw, 3rem);
    }
    .logo {
      margin-top: 3rem;
    }
  }

  /* --s (0-1) is the scroll position, --p a part's own share of it: the words
     come from the left, then the logo grows to its full width */
  @media (prefers-reduced-motion: no-preference) and (min-height: 520.02px) {
    .aside {
      --p: clamp(0, var(--s, 1) / 0.4, 1);
      opacity: var(--p);
      transform: translateX(calc((1 - var(--p)) * -4rem));
    }
    .logo {
      --p: clamp(0, (var(--s, 1) - 0.35) / 0.65, 1);
      opacity: calc(var(--p) * 2);
      transform: scale(calc(0.55 + var(--p) * 0.45));
      transform-origin: left;
    }
  }
</style>
