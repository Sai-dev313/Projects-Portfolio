export const PROJECTS = [
  {
    slug: "builder-map",
    title: "Builder Map",
    tag: "Interactive Map",
    cardDescription:
      "Interactive 3D globe and drill-down map tracking student builders across colleges and states.",
    headline: "Builder Map — every student builder on one interactive 3D globe",
    role: "Creator & Full Stack Developer — Builder Map",
    about:
      "Turns the Embarko Student Challenge (#DeployWithEmbarko) leaderboard into a live, explorable geography. Spin the 3D globe, dive into India or any participating country, drill down from states to districts, sub-districts, and street-level campus pins, and export a personal Builder Card.",
    links: [
      { label: "Live Site →", href: "https://buildermap.embarko.app" },
      { label: "GitHub →", href: "https://github.com/Sai-dev313/BuilderMap" },
    ],
    quote:
      "Normalized thousands of messy free-text college names into a zero-dependency Node.js server and 3D drill-down map — syncing live challenge data every 15 minutes.",
    whatIBuilt: [
      "Three.js Fibonacci-sphere 3D dotted globe highlighting participating countries",
      "GSAP-choreographed dive into extruded 3D India states, districts, and tehsil boundaries",
      "MapLibre GL street-level vector map with clustered campus pins and college project lists",
      "Zero-dependency Node.js server with 15-minute cron sync, gzip/ETag cache, and SSR OpenGraph tags",
      "HTML5 Canvas 2D Builder Card generator with avatar picker and Post/Story export",
    ],
    techStack: [
      "Three.js (WebGL) + GSAP",
      "MapLibre GL JS",
      "Node.js (Zero npm dependencies)",
      "HTML5 Canvas 2D / ES Modules",
      "Python 3 (Geo & Geocoding Pipeline)",
      "Embarko Hosting",
    ],
    screenshots: [
      { src: "/assets/builder-map/section-1.jpg", alt: "Builder Map 3D globe screenshot" },
      { src: "/assets/builder-map/section-2.jpg", alt: "Builder Map 3D India choropleth screenshot" },
      { src: "/assets/builder-map/section-3.jpg", alt: "Builder Map state drill-down screenshot" },
      { src: "/assets/builder-map/section-4.jpg", alt: "Builder Map district colleges screenshot" },
      { src: "/assets/builder-map/section-5.jpg", alt: "Builder Map shareable builder card screenshot" },
    ],
  },
  {
    slug: "maha-furnitures",
    title: "Maha Furnitures",
    tag: "Freelance",
    cardDescription:
      "Production site for a custom furniture brand — catalog, booking, showroom finder.",
    headline: "Maha Furnitures — a handcrafted furniture brand's new home online",
    role: "Freelance Developer — Maha Furnitures",
    about:
      "A custom, made-to-order furniture business with showrooms in Metpally and Jagtial, Telangana. Needed a site that could showcase handcrafted products and turn visitors into booked showroom visits.",
    links: [{ label: "Live Site →", href: "https://www.mahafurnitures.com" }],
    quote:
      "Took the owner's requirements and shipped a full production site — catalog, booking, and a customization workflow — now live and in real use.",
    whatIBuilt: [
      "Product catalog across 9 categories with real-time search",
      "4-step customization workflow: visit → measurements → materials → crafting & delivery",
      "Showroom finder with addresses, hours, and map links",
      "Booking form with client-side validation",
      "Mobile-first interactions — swipe carousels, scroll animations",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "GSAP (ScrollTrigger)",
      "Framer Motion",
    ],
    screenshots: [
      { src: "/assets/maha-furnitures/section-1.jpg", alt: "Maha Furnitures screenshot 1" },
      { src: "/assets/maha-furnitures/section-2.jpg", alt: "Maha Furnitures screenshot 2" },
      { src: "/assets/maha-furnitures/section-3.jpg", alt: "Maha Furnitures screenshot 3" },
      { src: "/assets/maha-furnitures/section-4.jpg", alt: "Maha Furnitures screenshot 4" },
      { src: "/assets/maha-furnitures/section-5.jpg", alt: "Maha Furnitures screenshot 5" },
    ],
  },
  {
    slug: "solarcredit",
    title: "SolarCredit",
    tag: "Energy Trading",
    cardDescription:
      "Blockchain-backed marketplace for surplus rooftop solar credits.",
    headline: "SolarCredit — turning surplus solar into a tradable credit",
    role: "AI Full Stack Developer — SolarCredit",
    about:
      "Lets renters and apartment dwellers benefit from solar energy they don't generate themselves. Producers log generation and each exported kWh becomes a credit, tradable with neighbors or applied to electricity bills.",
    links: [
      { label: "Live Site →", href: "https://solar-credit-ofam.vercel.app/" },
      { label: "GitHub →", href: "https://github.com/Sai-dev313/Solar-Credit" },
    ],
    quote:
      "Designed a database-first write pattern so the app keeps working even when the chain is slow — and backed the release with 29 backend and 8 contract tests.",
    whatIBuilt: [
      "Producer/consumer dashboards and ledger/proof pages reading live from chain events",
      "Solidity contract on Sepolia testnet, built with Hardhat",
      "Database-first writes with retried on-chain events for resilience",
      "Consumer-number validation for Indian electricity providers",
      "Row-Level-Security-enforced writes — the browser never writes to tables directly",
    ],
    techStack: [
      "React / TypeScript / Tailwind",
      "Supabase (Postgres, RLS, Auth, Realtime, Edge Functions)",
      "Solidity + Hardhat",
      "ethers.js",
      "Vercel",
    ],
    screenshots: [
      { src: "/assets/solarcredit/section-1.jpg", alt: "SolarCredit screenshot 1" },
      { src: "/assets/solarcredit/section-2.jpg", alt: "SolarCredit screenshot 2" },
      { src: "/assets/solarcredit/section-3.jpg", alt: "SolarCredit screenshot 3" },
      { src: "/assets/solarcredit/section-4.jpg", alt: "SolarCredit screenshot 4" },
      { src: "/assets/solarcredit/section-5.jpg", alt: "SolarCredit screenshot 5" },
    ],
  },
  {
    slug: "ammamma-inti-vantalu",
    title: "Ammamma Inti Vantalu",
    tag: "E-commerce",
    cardDescription:
      "Custom Shopify storefront, hand-designed instead of the stock theme.",
    headline: "Ammamma Inti Vantalu — a custom storefront, not a stock theme",
    role: "Builder — Ammamma Inti Vantalu",
    about:
      "An authentic Telugu homemade food brand based in Hanamkonda, Telangana — pickles (Avakaya, Allam, Vellulli, and more), snacks, and sweets made the way a grandmother's kitchen makes them.",
    links: [
      { label: "Live Store →", href: "https://ammamma-inti-vantalu.lovable.app/" },
    ],
    quote:
      "Replaced the default Shopify template with a custom-designed storefront — a deliberate UI/UX call instead of shipping the stock theme.",
    whatIBuilt: [
      "Custom storefront design built in Lovable, in place of the default Shopify theme",
      "Connected the storefront to a live Shopify product catalog",
      "Added the full product list and categories",
    ],
    techStack: ["Shopify", "Lovable"],
    screenshots: [
      { src: "/assets/ammamma-inti-vantalu/section-1.jpg", alt: "Ammamma Inti Vantalu screenshot 1" },
      { src: "/assets/ammamma-inti-vantalu/section-2.jpg", alt: "Ammamma Inti Vantalu screenshot 2" },
      { src: "/assets/ammamma-inti-vantalu/section-3.jpg", alt: "Ammamma Inti Vantalu screenshot 3" },
      { src: "/assets/ammamma-inti-vantalu/section-4.jpg", alt: "Ammamma Inti Vantalu screenshot 4" },
      { src: "/assets/ammamma-inti-vantalu/section-5.jpg", alt: "Ammamma Inti Vantalu screenshot 5" },
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}
