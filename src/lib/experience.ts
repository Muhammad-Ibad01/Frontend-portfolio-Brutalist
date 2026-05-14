export type ExperienceItem = {
  company: string;
  period: string;
  role: string;
  summary: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "Centric DXB",
    period: "2022 – Present",
    role: "Frontend Developer · React & Next.js",
    summary:
      "Enterprise portals, responsive web design, REST API integration, and performance optimization for client products in the UAE market.",
  },
  {
    company: "Viftech Solutions",
    period: "2020 – 2021",
    role: "UI Developer · JavaScript & React",
    summary:
      "Built scalable UI components, improved accessibility, and shipped web application features with a focus on maintainable Tailwind CSS and SCSS systems.",
  },
  {
    company: "Techriffic",
    period: "2019 – 2020",
    role: "Web Application Developer",
    summary:
      "Delivered marketing sites and dashboards with WordPress and custom JavaScript, collaborating on SEO-friendly, responsive layouts.",
  },
  {
    company: "Casia Apps",
    period: "2017 – 2019",
    role: "Frontend Developer",
    summary:
      "Early-career shipping of client interfaces, Bootstrap-based responsive web design, and integration with backend APIs.",
  },
];
