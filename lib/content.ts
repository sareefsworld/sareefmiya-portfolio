// Tiny local content layer standing in for a CMS.
// Only real, verified content lives here — see README notes below for what's
// still a placeholder so nothing fake reads as a real client project.

export type WorkPost = {
  slug: string;
  title: string;
  number: string;
  category: string;
  image: string;
  size: "wide" | "narrow";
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
    image: "/images/project-aventro-sneakers.png",
    size: "wide",
    paragraph:
      "Key art for Aventro's premium urban sneaker collection — typography-led layout, warm neutral palette, product-first composition.",
  },
  {
    slug: "subway-burger",
    title: "Subway Burger",
    number: "02",
    category: "Promo Design",
    image: "/images/project-subway-burger.png",
    size: "narrow",
    paragraph:
      "Bold, high-contrast promo poster for a burger launch — built to stop the scroll on social feeds and delivery app banners alike.",
  },
  {
    slug: "drip-coffee",
    title: "Drip Coffee",
    number: "03",
    category: "Brand Identity",
    image: "/images/project-drip-coffee.png",
    size: "narrow",
    paragraph:
      "Full brand system for Drip Specialty Coffee — packaging, mascot, cup sleeves, and origin-story storytelling across formats.",
  },
  {
    slug: "delicious-food",
    title: "Delicious",
    number: "04",
    category: "Social Creative",
    image: "/images/project-delicious-food.png",
    size: "wide",
    paragraph:
      "Splash-heavy social creative for a new menu variant — motion-styled food photography built for thumb-stopping feed placement.",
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
    image: "/images/project-webwork-akabare-thakali.png",
    url: "https://akabare-thakali-restaurant.vercel.app/",
  },
  {
    slug: "ishowcat",
    title: "IShowCat",
    image: "/images/project-webwork-ishowcat.png",
    url: "https://ishowcat-site.vercel.app/",
  },
  {
    slug: "llm-council",
    title: "LLM Council",
    image: "/images/project-webwork-llm-council-v2.png",
    url: "https://llm-council-nu-tan.vercel.app/",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  paragraph: string;
  image?: string;
};

// No real blog content exists yet for this site. Rather than inventing
// posts, this ships empty — the /blog page renders an honest empty state.
// Add entries here once real posts exist.
export const blogPosts: BlogPost[] = [];
