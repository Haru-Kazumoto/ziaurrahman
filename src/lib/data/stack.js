import docker from "../../assets/stacks/docker-logo.svg";
import laravel from "../../assets/stacks/laravel-logo.png";
import lazyvim from "../../assets/stacks/lazyvim-logo.svg";
import nestjs from "../../assets/stacks/nestjs-logo.png";
import redis from "../../assets/stacks/redis-logo.svg";
import vue from "../../assets/stacks/vuejs-logo.png";

// Redis and Docker logos: Devicon (MIT). LazyVim: its own website.
// Optional per logo: scale, for files with empty space around the logo
export const languages = [
  {
    name: "TypeScript",
    frameworks: [
      { name: "Vue.js", logo: vue },
      { name: "NestJS", logo: nestjs },
    ],
  },
  { name: "PHP", frameworks: [{ name: "Laravel", logo: laravel }] },
];

export const tools = [
  { name: "Redis", logo: redis, scale: 1.1 },
  { name: "LazyVim", logo: lazyvim },
  { name: "Docker", logo: docker, scale: 1.25 },
];
