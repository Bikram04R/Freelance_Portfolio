export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  role: string;
  year: string;
  themeColor: string;
}

export interface Stat {
  value: string;
  label: string;
  color: string;
}

export interface SocialLink {
  label: string;
  href: string;
  name: string;
}

export interface PortfolioConfig {
  personal: {
    firstName: string;
    lastName: string;
    role: string;
    location: string;
    bioShort: string;
    statement: string;
    bioParagraph1: string;
    bioParagraph2: string;
    quote: string;
  };
  stats: Stat[];
  projects: Project[];
  contact: {
    email: string;
    location: string;
  };
  socials: SocialLink[];
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  personal: {
    firstName: "B",
    lastName: "Bikram",
    role: "VIDEOGRAPHY / VIDEO EDITING / WEB CREATION",
    location: "BASED IN INDIA / AVAILABLE WORLDWIDE",
    bioShort: "CRAFTING CINEMATIC STORIES & HIGH-END DIGITAL EXPERIENCES",
    statement: "Hi I am B Bikram<br/>Crafting <span class='font-serif-italic text-gold italic font-light normal-case'>compelling visuals</span> and digital experiences through Video Editing, Cinematic Videography, and Modern Website Development to help brands connect, engage, and grow.",
    bioParagraph1: "I am a multi-disciplinary visual creator specializing in videography, post-production editing, and high-end web development. I believe in combining striking cinematography with pixel-perfect interactive design.",
    bioParagraph2: "Whether editing cinematic frames or structuring complex front-end layouts, my goal is to deliver visuals that transcend standard grids, turning creative ideas into memorable experiences.",
    quote: "Editing is where the story is born; web creation is where it comes alive."
  },
  stats: [
    { value: "05+", label: "YEARS EXP", color: "text-gold" },
    { value: "50+", label: "PROJECTS DELIVERED", color: "text-white" },
    { value: "30+", label: "HAPPY CLIENTS", color: "text-white" },
    { value: "100%", label: "DEVOTED QUALITY", color: "text-cyan-glow" }
  ],
  projects: [
    {
      id: 1,
      title: "Videography",
      category: "VIDEOGRAPHY",
      image: "/cosmic_illustration.png",
      role: "Director of Photography",
      year: "2025",
      themeColor: "from-amber-600/20 to-orange-600/5",
    },
    {
      id: 2,
      title: "Video Editing",
      category: "VIDEO EDITING",
      role: "Lead Video & Motion Editor",
      image: "/lumina_mobile.png",
      year: "2026",
      themeColor: "from-purple-600/20 to-pink-600/5",
    },
    {
      id: 3,
      title: "Web Creation",
      category: "WEB CREATION",
      image: "/aura_branding.png",
      role: "Interactive Developer",
      year: "2026",
      themeColor: "from-cyan-600/20 to-teal-600/5",
    }
  ],
  contact: {
    email: "bikramoffc2505@gmail.com",
    location: "India"
  },
  socials: [
    { label: "LN", href: "https://www.linkedin.com/in/b-bikram-115796370", name: "LinkedIn" },
    { label: "IG", href: "https://www.instagram.com/bikram.films?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", name: "Instagram" }
  ]
};
