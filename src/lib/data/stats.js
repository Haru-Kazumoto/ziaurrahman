import { projects } from "./projects.js";
import { languages, tools } from "./stack.js";

const stack = [
  ...languages,
  ...languages.flatMap(({ frameworks }) => frameworks),
  ...tools,
];

// Values may have a suffix, such as "2+"
export const stats = [
  { value: "3+", label: "Years of experience" },
  { value: `${projects.length}`, label: "Featured projects" },
  { value: `${stack.length}`, label: "Technologies & tools" },
];
