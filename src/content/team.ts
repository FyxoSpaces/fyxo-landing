import type { PracticeId } from "./practices";

// The Fyxo Spaces team, shown on /about. Initials are derived from names in
// the component, so they stay consistent when people are added or renamed.

export type Member = {
  name: string;
  role: string;
  focus: string[];
  bio: string;
  experience: string;
  email?: string;
};

export type TeamGroup = {
  id: string;
  title: string;
  /** Practice colour for the group's rings and accents. */
  tone: PracticeId;
  /** Larger feature layout (used for leadership). */
  featured?: boolean;
  members: Member[];
};

export const team = {
  title: "Our complete team.",
  groups: [
    {
      id: "leadership",
      title: "Leadership",
      tone: "connect",
      featured: true,
      members: [
        {
          name: "Mahesh Reddy",
          role: "Chief Executive Officer & Founder",
          focus: ["Strategic Vision", "Business Development", "Technology Innovation"],
          bio: "Visionary leader driving Fyxo Spaces’ mission to transform ideas into reality using futuristic technology. Expert in emerging tech and strategic business development.",
          experience: "8+ years experience",
          email: "ceo@fyxo.ai",
        },
        {
          name: "Vivek Merugu",
          role: "Chief Operations Officer",
          focus: ["Operations Management", "Process Optimization", "Resource Planning"],
          bio: "Operations expert ensuring seamless project delivery and optimal resource utilization across all Fyxo Spaces initiatives.",
          experience: "6+ years experience",
        },
      ],
    },
    {
      id: "development",
      title: "Development Team",
      tone: "build",
      members: [
        {
          name: "Manikata",
          role: "Lead Backend Engineer",
          focus: ["Server Architecture", "Database Design", "API Development", "Cloud Solutions"],
          bio: "Backend architecture specialist designing scalable and robust server solutions for complex applications.",
          experience: "5+ years experience",
        },
        {
          name: "Pavan",
          role: "Lead Frontend Engineer",
          focus: ["React Development", "Modern JavaScript", "Frontend Architecture"],
          bio: "Frontend expert creating responsive and intuitive user interfaces with modern web technologies.",
          experience: "4+ years experience",
        },
        {
          name: "Rudr",
          role: "Lead Unity Developer",
          focus: ["Unity Development", "AR/VR Applications", "3D Graphics"],
          bio: "Unity specialist creating immersive AR/VR experiences and interactive applications.",
          experience: "4+ years experience",
        },
        {
          name: "Rakshitha",
          role: "Lead Frontend Developer",
          focus: ["React Native", "Mobile Development", "Cross-platform Solutions"],
          bio: "Mobile frontend specialist focusing on cross-platform applications and mobile user experiences.",
          experience: "4+ years experience",
        },
        {
          name: "Santosh",
          role: "AI Engineer",
          focus: ["Machine Learning", "Natural Language Processing", "Computer Vision"],
          bio: "AI specialist integrating intelligent features and machine learning capabilities into applications.",
          experience: "3+ years experience",
        },
        {
          name: "Karthik",
          role: "Gen AI",
          focus: [
            "Large Language Models (LLMs)",
            "Prompt Engineering",
            "Generative AI Systems",
            "Model Fine-tuning",
            "AI APIs (OpenAI, Hugging Face)",
            "RAG Pipelines",
            "AI Automation",
            "Ethical AI",
          ],
          bio: "Gen AI engineer focused on designing and integrating generative AI solutions that enhance user experiences, automate workflows, and enable intelligent decision-making across applications.",
          experience: "3+ years experience",
        },
        {
          name: "Sai Ganesh",
          role: "DevOps Engineer",
          focus: ["Cloud Infrastructure", "CI/CD", "Container Orchestration"],
          bio: "DevOps expert ensuring reliable deployment and infrastructure management for all projects.",
          experience: "4+ years experience",
        },
        {
          name: "Aman",
          role: "Fullstack Developer",
          focus: ["Full-stack Development", "MERN Stack", "Database Management"],
          bio: "Versatile developer working across frontend and backend technologies for comprehensive solutions.",
          experience: "3+ years experience",
        },
        {
          name: "Piyush",
          role: "Frontend Engineer",
          focus: ["Modern JavaScript", "React Development", "Responsive Design"],
          bio: "Frontend developer creating modern and responsive user interfaces with latest web technologies.",
          experience: "2+ years experience",
        },
        {
          name: "Goutham",
          role: "Backend Engineer",
          focus: ["Server Development", "API Design", "Database Optimization"],
          bio: "Backend developer focusing on server-side logic and database management for scalable applications.",
          experience: "3+ years experience",
        },
        {
          name: "Gaurav",
          role: "React Developer",
          focus: ["React.js", "Component Architecture", "State Management", "UI Performance"],
          bio: "React developer focused on building fast, scalable, and user-friendly frontend interfaces.",
          experience: "3+ years experience",
        },
      ],
    },
    {
      id: "design-testing",
      title: "Design & Testing",
      tone: "design",
      members: [
        {
          name: "Sidharth",
          role: "Designer and Marketer",
          focus: ["Brand Design", "Digital Marketing", "Content Strategy"],
          bio: "Creative professional handling both design aesthetics and marketing strategies for brand growth.",
          experience: "3+ years experience",
        },
        {
          name: "SriRam",
          role: "UI/UX Designer",
          focus: ["User Interface Design", "User Experience Research", "Prototyping"],
          bio: "UI/UX designer creating intuitive and user-centered design solutions for digital products.",
          experience: "3+ years experience",
        },
        {
          name: "Vamsi",
          role: "Quality Assurance Tester",
          focus: ["Manual Testing", "Automated Testing", "Quality Assurance"],
          bio: "QA specialist ensuring high-quality software delivery through comprehensive testing methodologies.",
          experience: "2+ years experience",
        },
      ],
    },
  ] satisfies TeamGroup[],
} as const;
