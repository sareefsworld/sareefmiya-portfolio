// Tiny local content layer standing in for a CMS.
// Only real, verified content lives here — see README notes below for what's
// still a placeholder so nothing fake reads as a real client project.

export type WorkPost = {
  slug: string;
  title: string;
  number: string;
  category: string;
  image: string;
  beforeImage?: string;
  paragraph: string;
};

// Only real, verified projects — no invented client work. Add more entries
// here (with real images in /public/images) to grow the grid.
export const workPosts: WorkPost[] = [
  {
    slug: "aventro-sneakers",
    title: "Aventro",
    number: "01",
    category: "Brand Campaign",
    image: "/images/2.png",
    beforeImage: "/images/Aventro St.png",
    paragraph:
      "Key art for Aventro's premium urban sneaker collection — typography-led layout, warm neutral palette, product-first composition.",
  },
  {
    slug: "subway-burger",
    title: "Subway Burger",
    number: "02",
    category: "Promo Design",
    image: "/images/1.png",
    beforeImage: "/images/Subway Burger St.png",
    paragraph:
      "Bold, high-contrast promo poster for a burger launch — built to stop the scroll on social feeds and delivery app banners alike.",
  },
  {
    slug: "drip-coffee",
    title: "Drip Coffee",
    number: "03",
    category: "Brand Identity",
    image: "/images/4.png",
    beforeImage: "/images/Drip Coffee St.png",
    paragraph:
      "Full brand system for Drip Specialty Coffee — packaging, mascot, cup sleeves, and origin-story storytelling across formats.",
  },
  {
    slug: "delicious-food",
    title: "Delicious",
    number: "04",
    category: "Social Creative",
    image: "/images/3.png",
    beforeImage: "/images/Delicious St.png",
    paragraph:
      "Splash-heavy social creative for a new menu variant — motion-styled food photography built for thumb-stopping feed placement.",
  },
];

export type BaristaJob = {
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
};

// Shared between the /barista page, the /about page and the homepage About Me
// section so they stay in sync without duplicating the content.
export const baristaExperience: BaristaJob[] = [
  {
    role: "Barista",
    company: "ADNOC Distribution",
    location: "Dubai, UAE",
    dates: "Jan 2023 – May 2026",
    bullets: [
      "Served a high volume of customers daily with fast, friendly and professional service",
      "Prepared espresso drinks, specialty coffees and food orders accurately during peak hours",
      "Operated, cleaned and maintained espresso machines, grinders and cold-brew equipment",
      "Kept the coffee bar clean and organised, following strict hygiene and quality standards",
      "Handled cash payments accurately and supported basic bookkeeping tasks",
    ],
  },
  {
    role: "Barista",
    company: "Himalaye Cafe",
    location: "Kathmandu, Nepal",
    dates: "Dec 2021 – Dec 2022",
    bullets: [
      "Prepared hot and cold beverages, including espresso drinks, blended coffees and teas",
      "Guided customers through the menu and recommended drinks and add-ons to suit their taste",
      "Presented drinks with latte art to a consistent cafe standard",
      "Checked fridge and freezer temperatures to meet food safety standards",
    ],
  },
];

// Non-barista role from the barista CV — only shown on the /barista page.
export const freelanceExperience: BaristaJob = {
  role: "Social Media & Content Creator",
  company: "Freelance",
  location: "Dubai, UAE",
  dates: "Jun 2026 – Present",
  bullets: [
    "Create and edit short-form videos for YouTube Shorts and Instagram, including a monetised YouTube channel",
    "Plan content, write captions and optimise posts to grow audience reach and engagement",
    "Manage creator accounts and keep a consistent posting schedule",
  ],
};

export const baristaSkills: string[] = [
  "Customer Service",
  "Espresso & Coffee Brewing",
  "Milk Steaming & Latte Art",
  "Food & Beverage Preparation",
  "Cash Handling",
  "Hygiene & Food Safety",
  "Espresso Machine Care",
];

export const baristaDetails: { title: string; items: string[] }[] = [
  {
    title: "Additional Skills",
    items: [
      "Social Media Management",
      "Content Creation & Video Editing",
      "Graphic Design",
      "Website Building",
    ],
  },
  { title: "Languages", items: ["English", "Hindi", "Nepali (Native)"] },
  {
    title: "Education",
    items: ["High School", "Barista Training (2 Months)", "Computer Training"],
  },
];

export type WebProject = {
  slug: string;
  title: string;
  image: string;
  url: string;
};

// Live websites built end-to-end. Shown side by side with a "Visit Site"
// button instead of the case-study card treatment above.
export const webProjects: WebProject[] = [
  {
    slug: "akabare-thakali-restaurant",
    title: "Akabare Thakali Restaurant",
    image: "/images/Akbare.jpg",
    url: "https://akabare-thakali-restaurant.vercel.app/",
  },
  {
    slug: "ishowcat",
    title: "IShowCat",
    image: "/images/Ishowshop.jpg",
    url: "https://ishowcat-site.vercel.app/",
  },
  {
    slug: "llm-council",
    title: "LLM Council",
    image: "/images/LLMCouncil.jpg",
    url: "https://llm-council-nu-tan.vercel.app/",
  },
];
