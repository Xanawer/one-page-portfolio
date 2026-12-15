export const EMAIL = "hello@jameslimzz.me";

export type ContentLink = {
  label: string;
  href: string;
};

export type ProjectEntry = {
  preview?: "asciility";
  period: string;
  title: string;
  links: ContentLink[];
  description: string;
  tags: string[];
};

export type ExperienceEntry = {
  period: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  gallery: string[];
};

export type SkillEntry = {
  title: string;
  content: string;
};

export const PROJECTS: ProjectEntry[] = [
  {
    period: "Dec 2026 - Present",
    title: "Asciility",
    preview: "asciility",
    links: [
      { label: "Live Demo", href: "https://xanawer.github.io/asciility/" },
      { label: "GitHub", href: "https://github.com/Xanawer/asciility" },
    ],
    description:
      "My TypeScript library turns GIFs and short videos into ASCII. I drew this ring in code.",
    tags: ["TypeScript", "React", "Web Components"],
  },
  {
    period: "Jun 2023 - Dec 2023",
    title: "PropertyGo",
    links: [
      {
        label: "View Report",
        href: "https://drive.google.com/file/d/1jG86wExxTdeWN-foGjXxwOvvQcOXXYkj/view?usp=sharing",
      },
      {
        label: "View Code",
        href: "https://github.com/Xanawer/PropertyGo-Fork",
      },
      {
        label: "View Video",
        href: "https://www.youtube.com/watch?v=J2X5mJ3vJZ8",
      },
    ],
    description:
      "In PropertyGo, buyers can filter homes in Singapore by price and location, browse photos and contact sellers from their iPhones.",
    tags: [
      "React Native",
      "ExpressJS",
      "iOS Development",
      "Mobile App",
      "UI/UX Design",
    ],
  },
  {
    period: "Jan 2023 - Jun 2023",
    title: "DeFi Social Media",
    links: [
      { label: "View Demo", href: "https://youtu.be/AROkKZ43D4E/" },
      { label: "View Code", href: "https://github.com/mayvechua/IS4302_GRP6" },
    ],
    description:
      "Readers can tip authors in cryptocurrency on this decentralised social network. The pilot used Solidity, with tests in Truffle, Ganache and Mocha.",
    tags: ["Solidity", "Truffle", "Ganache", "Blockchain", "Mocha"],
  },
  {
    period: "Jun 2023 - Dec 2023",
    title: "AI Feedback for Customer Service",
    links: [
      {
        label: "View Figma",
        href: "https://www.figma.com/file/cKqFXqYfMVBcby8BlIaOgG/Untitled?type=design&node-id=0%3A1&mode=design&t=qejz46k6cfhvh6CJ-1",
      },
      {
        label: "Hugging Face",
        href: "https://huggingface.co/spaces/LimKopi/Whisper-Audio-Analysis",
      },
    ],
    description:
      "This prototype analyses customer interactions and gives support agents immediate feedback on their replies. Agents can track their performance over time.",
    tags: ["Gradio", "Flask", "Firebase", "AI", "HuggingFace", "Data Analysis"],
  },
  {
    period: "Jan 2023 - Jun 2023",
    title: "Singapore Rental Price Analysis",
    links: [
      {
        label: "View Report",
        href: "https://drive.google.com/file/d/1EaVoRBKLIS7gaKXn69fYQHhffoBFeIL-/view?usp=sharing",
      },
      {
        label: "View Code",
        href: "https://github.com/cocoy02/IS4242_Group11_Rental_Price_Prediction",
      },
    ],
    description:
      "Enter a neighbourhood and property type to estimate the rent. A Python pipeline collects and cleans rental listings, then a Gradio app shows how prices compare across Singapore.",
    tags: [
      "Gradio",
      "Python",
      "Pandas",
      "Scikit",
      "Data Analysis",
      "Web Scraping",
      "Visualisation",
      "Machine Learning",
      "Beautiful Soup 4",
    ],
  },
  {
    period: "Jun 2023 - Dec 2023",
    title: "SlumberWatch",
    links: [
      {
        label: "View Code",
        href: "https://github.com/lxin42140/slumber-watch",
      },
    ],
    description:
      "This IoT-enabled baby monitor uses a Raspberry Pi and room sensors. Parents can track their baby’s sleep patterns and get alerts on their phones.",
    tags: [
      "Python",
      "Flask",
      "SQLite",
      "IoT",
      "Raspberry Pi",
      "Linux",
      "Web Development",
      "Svelte",
    ],
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    period: "Jan 2024 - Present",
    title: "Generative AI Application",
    role: "Full-Stack Software Developer Intern",
    description:
      "At Hutchinson Research and Innovation, I designed, built and tested a generative AI app for teams including HR and Sales. I used React, Python with FastAPI and Microsoft Azure.",
    tags: ["Python", "React", "FastAPI", "Microsoft Azure", "SDLC", "AI"],
    gallery: ["hutchinson.jpg", "hutchinson2.jpg"],
  },
];

export const SKILLS: SkillEntry[] = [
  {
    title: "JavaScript",
    content:
      "I have a love-hate relationship with JavaScript. I love its versatility. I’m less fond of how it handles errors.",
  },
  {
    title: "TypeScript",
    content:
      "I like catching JavaScript errors in my editor. In Asciility, TypeScript tells you what a custom animation needs to return.",
  },
  {
    title: "React",
    content:
      "I like how React lets me reuse a component. The animation behind my name and the ring in Projects use the same player.",
  },
  {
    title: "Python",
    content:
      "Python reads a lot like my pseudocode. I’ve used it to build a FastAPI backend and process rental listings.",
  },
  {
    title: "Java",
    content:
      "I like Java for object-oriented programming, especially in larger applications.",
  },
  {
    title: "Pandas",
    content:
      "I used Pandas to clean rental listings and compare prices by area in Singapore.",
  },
  {
    title: "SQL & ORMs",
    content:
      "I use SQL to query data and tools like Prisma, SQLAlchemy and Drizzle to work with it in code.",
  },
  {
    title: "Tailwind CSS",
    content:
      "I like keeping responsive styles next to the component. On this site, Tailwind handles the switch from a sidebar to a bottom bar.",
  },
  {
    title: "HTML",
    content:
      "The links in my introduction are plain HTML. They work without JavaScript, so you can jump to Projects or email me.",
  },
  {
    title: "CSS",
    content:
      "The falling characters in the background move with CSS keyframes. If you prefer reduced motion, they stay still.",
  },
];
