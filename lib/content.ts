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
  dates: string;
  bullets: string[];
};

// Shared between the /barista page and the homepage About Me section so the
// two stay in sync without duplicating the content.
export const baristaExperience: BaristaJob[] = [
  {
    role: "Barista",
    company: "ADNOC Distribution",
    dates: "Jan 2023 – May 2025",
    bullets: [
      "Served customers from many different backgrounds",
      "Built a fast, accurate system for preparing drinks and food orders",
      "Ran and maintained all kinds of coffee equipment, from traditional espresso machines to cold-brew systems",
      "Knew a wide range of coffee preparations, specialty drinks and syrups",
      "Handled cash and did basic bookkeeping",
    ],
  },
  {
    role: "Barista",
    company: "Himalaye Cafe",
    dates: "Dec 2021 – Dec 2022",
    bullets: [
      "Prepared and served hot and cold drinks: coffee, espresso drinks, blended coffees and teas",
      "Explained coffee blends and how drinks are prepared",
      "Described menu items and recommended products to customers",
      "Checked fridge, freezer and heating equipment temperatures",
    ],
  },
];

export const baristaSkills: string[] = [
  "Customer Service",
  "Coffee Brewing",
  "Beverage Preparation",
  "Latte Art",
  "Espresso Machine Operation",
  "Cash Handling",
  "Food Preparation",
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
