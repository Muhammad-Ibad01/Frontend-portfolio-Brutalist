export type Project = {
  title: string;
  description: string;
  tech: string[];
  url: string;
  image: string;
  imageAlt: string;
};

/** Thematic preview (G-rated Flickr tags). `lock` keeps the same image per project. */
function themed(tag: string, lock: string) {
  const t = tag.replace(/\s+/g, "").toLowerCase();
  return `https://loremflickr.com/g/800/500/${encodeURIComponent(t)}?lock=${encodeURIComponent(lock)}`;
}

/**
 * Portfolio projects — verify `url` for any client that changed domains.
 * Thumbnails: Lorem Flickr by topic (see `next.config.mjs` + `unoptimized` on cards).
 */
export const projects: Project[] = [
  {
    title: "GoodyCo",
    description:
      "Engineered and developed a modern corporate website for a multinational food and beverage company, focusing on brand storytelling and product showcasing. Designed an intuitive UI/UX to highlight a diverse product portfolio and enhance user engagement. Optimized performance and responsiveness to ensure seamless experience across all devices.",
    tech: ["HTML", "CSS", "JavaScript", "CMS"],
    url: "https://www.goodyco.com",
    image: themed("grocery", "ibad-goodyco"),
    imageAlt: "Corporate food and beverage brand website with product storytelling",
  },
  {
    title: "Goody Culinary Solutions",
    description:
      "Developed a professional food-service platform tailored for chefs and businesses, enabling easy access to product categories, recipes, and culinary tools. Implemented structured navigation and dynamic content presentation to enhance usability for B2B users.",
    tech: ["Frontend", "UI/UX", "CMS"],
    url: "https://goodycs.com",
    image: themed("kitchen", "ibad-goodycs"),
    imageAlt: "Professional kitchen and culinary food-service platform context",
  },
  {
    title: "Sharbatly Fruit",
    description:
      "Designed and developed a visually rich website for a premium fruit distribution brand, focusing on product presentation and brand identity. Enhanced user experience through responsive layouts and optimized media handling.",
    tech: ["HTML", "CSS", "JavaScript"],
    url: "https://www.sharbatlyfruit.com",
    image: themed("fruit", "ibad-sharbatly"),
    imageAlt: "Fresh fruit produce and premium distribution brand presentation",
  },
  {
    title: "Big Tex Storage",
    description:
      "Built a responsive business website for a storage solutions company, ensuring clear service presentation and easy navigation. Improved accessibility and mobile responsiveness to increase customer reach.",
    tech: ["Bootstrap", "JavaScript"],
    url: "https://www.bigtexstorage.com",
    image: themed("warehouse", "ibad-bigtex"),
    imageAlt: "Self-storage warehouse and business storage facility",
  },
  {
    title: "Basamh Group",
    description:
      "Developed a corporate website representing a large-scale business group, focusing on structured content delivery and professional design. Ensured scalability and performance optimization for enterprise-level usage.",
    tech: ["HTML", "CSS", "JavaScript", "CMS"],
    url: "https://basamhgroup.com",
    image: themed("skyscraper", "ibad-basamh"),
    imageAlt: "Corporate skyline and enterprise business group presence",
  },
  {
    title: "Battleground Materials",
    description:
      "Created a modern website for a construction materials provider, emphasizing product categories and service offerings. Delivered a clean UI with optimized loading speed and SEO-friendly structure.",
    tech: ["React", "Umbraco CMS"],
    url: "https://battlegroundmaterials.com",
    image: themed("construction", "ibad-battleground"),
    imageAlt: "Construction materials and building supply context",
  },
  {
    title: "Yas Mall",
    description:
      "Contributed to the development of a high-traffic eCommerce and mall directory platform, enhancing UI components and improving user journey for better engagement and navigation.",
    tech: ["Next.js", "Tailwind", "RTL"],
    url: "https://www.yasmall.ae",
    image: themed("mall", "ibad-yasmall"),
    imageAlt: "Retail mall interior and high-traffic shopping directory",
  },
  {
    title: "CIMA Energy",
    description:
      "Designed and developed a corporate energy sector website with a focus on credibility, structured data, and professional UI. Ensured responsive design and optimized performance.",
    tech: ["HTML", "CSS", "JavaScript", "CMS"],
    url: "https://www.cima-energy.com",
    image: themed("industrial", "ibad-cimaenergy"),
    imageAlt: "Energy sector industrial and corporate credibility",
  },
  {
    title: "MUFAP",
    description:
      "Developed a financial services platform with structured data presentation, dashboards, and user-friendly navigation for investors. Focused on performance and clarity of financial information.",
    tech: ["React", "REST API", "SCSS"],
    url: "https://mufap.com.pk",
    image: themed("money", "ibad-mufap"),
    imageAlt: "Financial dashboards and investor-facing data presentation",
  },
  {
    title: "Sterling University",
    description:
      "Built a complete educational platform with course listings, admission details, and student resources. Focused on usability and accessibility for a global audience.",
    tech: ["HTML", "CSS", "JavaScript", "CMS"],
    url: "https://www.sterling.edu/",
    image: themed("university", "ibad-sterling"),
    imageAlt: "Graduation caps and higher education platform context",
  },
  {
    title: "Design Stallion",
    description:
      "Developed a creative agency website with modern animations and portfolio showcases. Focused on visual storytelling and smooth user interactions.",
    tech: ["Laravel", "Bootstrap", "MySQL"],
    url: "https://designstallion.com",
    image: themed("design", "ibad-designstallion"),
    imageAlt: "Creative studio and design agency visual storytelling",
  },
  // {
  //   title: "Onyx BPO",
  //   description:
  //     "Designed and developed a corporate BPO website with a strong focus on service presentation and lead generation. Implemented responsive design and SEO best practices.",
  //   tech: ["HTML", "CSS", "JavaScript", "CMS"],
  //   url: "https://www.onyxbpo.com",
  //   image: themed("office", "ibad-onyxbpo"),
  //   imageAlt: "Business process outsourcing and corporate service presentation",
  // },
  // {
  //   title: "Urdu Inc",
  //   description:
  //     "Developed a multilingual platform for language services, ensuring smooth navigation and content accessibility across different regions.",
  //   tech: ["HTML", "CSS", "JavaScript", "i18n"],
  //   url: "https://www.urduinc.com",
  //   image: themed("book", "ibad-urduinc"),
  //   imageAlt: "Multicultural collaboration and language services platform",
  // },
  
  {
    title: "Safeguard Medical HR",
    description:
      "Built a healthcare HR management platform with structured workflows and user-friendly interface. Focused on usability and performance optimization.",
    tech: ["React", "REST API", "UI/UX"],
    url: "https://www.safeguardmedical.com",
    image: themed("hospital", "ibad-safeguard"),
    imageAlt: "Healthcare technology and HR workflow management",
  },
  // {
  //   title: "Techfrific",
  //   description:
  //     "Developed a tech-focused business website with modern UI, responsive design, and optimized performance.",
  //   tech: ["HTML", "CSS", "JavaScript"],
  //   url: "https://techriffic.com",
  //   image: themed("laptop", "ibad-techriffic"),
  //   imageAlt: "Developer workspace and modern tech business website",
  // },
  // {
  //   title: "Techlane Solution",
  //   description:
  //     "Designed and developed a corporate IT solutions website with clear service structure and modern UI components.",
  //   tech: ["HTML", "CSS", "JavaScript", "CMS"],
  //   url: "https://www.techlanesolutions.com",
  //   image: themed("technology", "ibad-techlane"),
  //   imageAlt: "IT solutions team and corporate technology services",
  // },
  {
    title: "Ingenico Tribe",
    description:
      "Developed a fintech-oriented platform focusing on community engagement and structured content delivery.",
    tech: ["React", "JavaScript", "REST API"],
    url: "https://www.ingenicotribe.com/",
    image: themed("bank", "ibad-ingenico"),
    imageAlt: "Fintech payments and community-oriented digital platform",
  },
  {
    title: "ITGS Group",
    description:
      "Built a scalable corporate website for a technology group, ensuring high performance and responsive design.",
    tech: ["HTML", "CSS", "JavaScript", "CMS"],
    url: "https://www.itgsgroup.com",
    image: themed("globe", "ibad-itgs"),
    imageAlt: "Global technology connectivity and verification services group",
  },
];

export function projectLiveLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
