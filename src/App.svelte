<script>
  import About from "./lib/components/About.svelte";
  import Contact from "./lib/components/Contact.svelte";
  import Hero from "./lib/components/Hero.svelte";
  import Navbar from "./lib/components/Navbar.svelte";
  import Projects from "./lib/components/Projects.svelte";
  import Statement from "./lib/components/Statement.svelte";
  import TechStack from "./lib/components/TechStack.svelte";
</script>

<Navbar />
<main>
  <Hero />
  <Projects />
  <Statement />
  <About />
  <TechStack />
  <Contact />
</main>
