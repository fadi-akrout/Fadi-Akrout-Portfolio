import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Fadi",
  lastName: "Akrout",
  name: `Fadi Akrout`,
  role: "Full-Stack & AI Engineer",
  avatar: "/images/profile.jpg",
  email: "fadi.akrout@outlook.com",
  location: "Africa/Tunis", // IANA time zone identifier
  languages: ["French (B2)", "English (C1)", "Arabic"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed. Set essentials: true for links on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/fadi-akrout",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/fadi-akrout/",
    essential: true,
  },
  {
    name: "fadi.akrout@esprit.tn",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  // GitHub can be added later once the link is provided
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: (
    <>
      Full-Stack Web Developer
      <br />
      Creator of Intelligent Solutions
    </>
  ),
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Featured</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">Projects</Text>
      </Row>
    ),
    href: "/work/eureka-intelligent-product-testing-platform",
  },
  subline: (
    <>
      I Build innovative platforms combining AI, NLP, and modern web development.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from Tunis`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Full‑Stack Web Engineer specialized in Web and Internet Technologies, focused on designing
        high‑performance, scalable, and user‑centric solutions. Strong experience across frontend and
        backend development (Java, JavaScript, PHP/Laravel), platform architecture, Agile (Scrum), and DevOps practices. Skilled in
        integrating AI and NLP for automated processing and intelligent insights, and in streamlining
        business workflows to boost application efficiency. Able to manage complex projects, collaborate
        in multidisciplinary teams, and deliver innovative, high‑value products. Trilingual: French,
        English, and Arabic.
      </>
    ),
  },
  work: {
    display: true,
    title: "Experience",
    experiences: [
      {
        company: "Medianet",
        timeframe: "01/2025 – 07/2025",
        role: "Full‑Stack Engineering Intern – Final Year Project",
        achievements: [
          <>Built <strong>Eureka</strong>, an intelligent product‑testing platform connecting advertisers and panelists.</>,
          <>Integrated AI and NLP modules for automated feedback processing and sentiment detection.</>,
          <>Implemented gamification mechanics increasing engagement by 35%.</>,
          <>Developed on Spring Boot – Angular – PostgreSQL following Scrum best practices.</>,
        ],
        images: [],
      },
      {
        company: "AKTOR INTERACTIVE",
        timeframe: "06/2024 – 08/2024",
        role: "Web Development Intern",
        achievements: [
          <>Enhanced user experience by implementing QR code generation features, improving client engagement over a 2‑month period.</>,
        ],
        images: [],
      },
      {
        company: "Rotaract Tunis Manar",
        timeframe: "09/2021 – 07/2023",
        role: "Volunteer – Member of the Year 2023",
        achievements: [
          <>Contributed to charity initiatives and community service projects improving quality of life for underprivileged groups.</>,
          <>Organized and participated in fundraising and awareness events reaching hundreds of beneficiaries.</>,
          <>Demonstrated leadership and commitment, earning <em>Member of the Year</em> in 2023.</>,
        ],
        images: [],
      },
      {
        company: "Independent Projects",
        timeframe: "2021 – Present",
        role: "Full‑Stack & AI Engineer",
        achievements: [
          <>Delivered intelligent platforms with end‑to‑end ownership: frontend, backend, DevOps, and AI/NLP.</>,
          <>Integrated semantic analysis, sentiment analysis, and AI matching into production‑grade apps.</>,
          <>Improved developer workflows with CI/CD, code quality (SonarQube), and monitoring.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      {
        name: "ESPRIT – École Supérieure Privée d'Ingénierie et de Technologie (Tunis)",
        description: (
          <>Software engineering specializing in web development and Web & Internet Technologies (National Engineering Diploma).</>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Languages",
        description: <>Java, JavaScript, PHP, Python for backend, services, and scripting.</>,
        tags: [
          { name: "Java" },
          { name: "JavaScript", icon: "javascript" },
          { name: "PHP" },
          { name: "Python" },
        ],
        images: [],
      },
      {
        title: "Frontend",
        description: <>Angular, React, HTML/CSS for performant, accessible interfaces.</>,
        tags: [
          { name: "Angular" },
          { name: "React" },
          { name: "HTML/CSS" },
        ],
        images: [],
      },
      {
        title: "Backend",
        description: <>Spring Boot, Laravel (PHP), Node.js, and REST API design for scalable services.</>,
        tags: [
          { name: "Spring Boot" },
          { name: "Laravel" },
          { name: "Node.js" },
          { name: "REST APIs" },
        ],
        images: [],
      },
      {
        title: "Databases",
        description: <>PostgreSQL, MongoDB, MySQL — relational and document data modeling.</>,
        tags: [
          { name: "PostgreSQL" },
          { name: "MongoDB" },
          { name: "MySQL" },
        ],
        images: [],
      },
      {
        title: "DevOps",
        description: <>Git, CI/CD pipelines, code quality with SonarQube, and monitoring.</>,
        tags: [
          { name: "Git" },
          { name: "CI/CD" },
          { name: "SonarQube" },
          { name: "Monitoring" },
        ],
        images: [],
      },
      {
        title: "AI & NLP",
        description: <>Semantic analysis, sentiment analysis, AI models, and AI-driven matching.</>,
        tags: [
          { name: "NLP" },
          { name: "Semantic Analysis" },
          { name: "Sentiment Analysis" },
          { name: "AI Matching" },
        ],
        images: [],
      },
      {
        title: "Methodologies",
        description: <>Scrum — iterative delivery, collaboration, and continuous improvement.</>,
        tags: [{ name: "Scrum" }],
        images: [],
      },
      {
        title: "Soft Skills",
        description: <>Problem solving, collaboration, and analytical thinking.</>,
        tags: [
          { name: "Problem Solving" },
          { name: "Collaboration" },
          { name: "Analytical Thinking" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
