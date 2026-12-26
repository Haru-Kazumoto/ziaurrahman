import angular from "../../assets/stacks/angularjs-logo.png";
import express from "../../assets/stacks/express-js-logo.png";
import java from "../../assets/stacks/java-logo.jpg";
import javascript from "../../assets/stacks/js-logo.png";
import laravel from "../../assets/stacks/laravel-logo.png";
import mysql from "../../assets/stacks/mysql-logo.png";
import nestjs from "../../assets/stacks/nestjs-logo.png";
import php from "../../assets/stacks/php-logo.png";
import python from "../../assets/stacks/python-logo.png";
import typescript from "../../assets/stacks/ts-logo.png";
import vim from "../../assets/stacks/vim-logo.png";
import vue from "../../assets/stacks/vuejs-logo.png";

// Optional per logo:
//   scale: evens out files with a lot of empty space around the logo
//   cutout: hides the checkerboard that is part of the image file
//     ("shield" or "wordmark", see TechStack.svelte)
export const stack = [
  {
    group: "Languages",
    items: [
      { name: "JavaScript", logo: javascript, scale: 0.85 },
      { name: "TypeScript", logo: typescript, scale: 0.85 },
      { name: "PHP", logo: php, scale: 1.1 },
      { name: "Java", logo: java, scale: 1.4 },
      { name: "Python", logo: python },
    ],
  },
  {
    group: "Frameworks",
    items: [
      { name: "Laravel", logo: laravel },
      { name: "NestJS", logo: nestjs },
      { name: "Express", logo: express },
      { name: "Vue", logo: vue },
      { name: "Angular", logo: angular, cutout: "shield" },
    ],
  },
  {
    group: "Database & tools",
    items: [
      { name: "MySQL", logo: mysql, scale: 1.45, cutout: "wordmark" },
      { name: "Vim", logo: vim },
    ],
  },
];
