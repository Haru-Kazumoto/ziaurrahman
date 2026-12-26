import inven from "../../assets/projects/inven.png";
import kerjaln from "../../assets/projects/kerjaln.png";
import marketing from "../../assets/projects/marketing.png";
import mitra10 from "../../assets/projects/mitra10.png";
import ppdb from "../../assets/projects/ppdb.png";

// Still running first, then the most recently finished
export const projects = [
  {
    title: "Kerja.LN",
    years: "2026 – now",
    kind: "Overseas jobs",
    text: "A job portal for working abroad, where applicants search by job and country, then sign up and upload their CV.",
    image: kerjaln,
  },
  {
    title: "Inventory Management",
    years: "2023 – now",
    kind: "Asset tracking",
    text: "Tracks assets, stock levels, and item movement, with history logs and role-based access.",
    image: inven,
  },
  {
    title: "PPDB Online",
    years: "2023 – 2026",
    kind: "Student admissions",
    text: "Online student admissions with real-time submissions, document validation, and quota management.",
    image: ppdb,
  },
  {
    title: "Marketing & Sales Dashboard",
    years: "2024 – 2025",
    kind: "Sales and leads",
    text: "Manages leads, customer interactions, and pipelines, with follow-up reminders and analytics.",
    image: marketing,
  },
  {
    title: "Official Travel",
    years: "2023 – 2024",
    kind: "Business travel",
    text: "Business trip requests and approvals, with budget control, multi-role access, and PDF approval letters.",
    image: mitra10,
  },
];
