import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiAngular,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxt,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSocketdotio,
  SiTypescript,
  SiVuedotjs
} from "react-icons/si";
import profileImage from "./assets/ayyanar_ai_portrait.png";

type Metric = {
  value: string;
  label: string;
};

type Experience = {
  title: string;
  company: string;
  period: string;
  summary: string;
  impact: string[];
  complexity: string;
  tone: string;
};

type Project = {
  name: string;
  period: string;
  description: string;
  tech: string[];
  image: string;
  accent: string;
};

type SkillItem = {
  name: string;
  icon: IconType;
  tone: string;
};

const metrics: Metric[] = [
  { value: "2.10+", label: "years of product engineering" },
  { value: "500+", label: "clinical users supported concurrently" },
  { value: "85%+", label: "test coverage delivered on key systems" },
  { value: "30%", label: "manual entry errors reduced" }
];

const experiences: Experience[] = [
  {
    title: "Full Stack Developer",
    company: "Finstein Advizory Service LLP",
    period: "January 2026 - Present",
    summary:
      "Leading product engineering on an FDA-regulated prenatal ultrasound SaMD platform with strong emphasis on secure access, medical imaging workflows, and dependable delivery.",
    impact: [
      "DICOM rendering with Cornerstone.js for advanced 2D scan workflows",
      "AWS Cognito multi-factor authentication and role-based access",
      "FDA documentation support for U.S. regulatory submission"
    ],
    complexity: "High complexity · regulated imaging",
    tone: "critical"
  },
  {
    title: "Full Stack Developer",
    company: "Finstein Advizory Service LLP",
    period: "February 2025 - December 2025",
    summary:
      "Built multi-tenant healthcare systems spanning EMR, AI-assisted reporting, billing, chatbot workflows, and secure medical image exchange.",
    impact: [
      "Nuxt 4, FastAPI, and PostgreSQL delivery across clinical modules",
      "Pytest and Vitest coverage pushed beyond 85 percent",
      "Operational workflow changes reduced manual entry errors by 30 percent"
    ],
    complexity: "High complexity · multi-tenant platform",
    tone: "platform"
  },
  {
    title: "Junior Full Stack Developer",
    company: "Finstein Advizory Service LLP",
    period: "June 2024 - January 2025",
    summary:
      "Developed hospital administration applications for payroll, rate cards, timesheets, and mobile-first staff operations across web and cross-platform apps.",
    impact: [
      "Dynamic rate card system for 15 plus medical roles",
      "Secure PTO and daily timesheet submission workflows",
      "Playwright automation introduced into QA flow"
    ],
    complexity: "Medium complexity · workflow engine",
    tone: "operations"
  },
  {
    title: "Junior Full Stack Developer",
    company: "Finstein Advizory Service LLP",
    period: "October 2023 - May 2024",
    summary:
      "Delivered sales and service software for manufacturing operations with executive dashboards, mobile workflows, and payment reminder systems.",
    impact: [
      "Vue 2, NestJS, and MySQL full-stack ecosystem",
      "Push notification reminders for payment collection",
      "Dashboard visibility into lifecycle, margin, and support metrics"
    ],
    complexity: "Medium complexity · commercial operations",
    tone: "commerce"
  }
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const withBasePath = (path: string) => `${basePath}${path}`;

const projects: Project[] = [
  {
    name: "AI-Driven Medical Assistance",
    period: "2025 - 2026",
    description:
      "AI-assisted prenatal ultrasound platform work including imaging workflows, frame capture logic, quality analysis, and regulated product delivery.",
    tech: ["Nuxt 4", "Vue 3", "Cornerstone.js", "FastAPI", "PostgreSQL", "AWS Cognito"],
    image: withBasePath("/projects/samd-visual.png"),
    accent: "medical"
  },
  {
    name: "Medical Practice Management Solution",
    period: "2025",
    description:
      "Microservices-based healthcare platform covering EMR, scheduling, reporting, billing, chatbot support, and secure image sharing.",
    tech: ["React", "NestJS", "PostgreSQL", "Redis", "Microservices"],
    image: withBasePath("/projects/pms-visual.png"),
    accent: "practice"
  },
  {
    name: "Timesheet and Payroll Platform",
    period: "2024 - 2025",
    description:
      "Hospital operations system for staff timesheets, PTO, rate cards, salary calculations, and reporting exports.",
    tech: ["Vue 3", "Cordova", "Node.js", "MySQL", "Playwright"],
    image: withBasePath("/projects/payroll-visual.png"),
    accent: "time"
  },
  {
    name: "Sales and Service Management System",
    period: "2023 - 2024",
    description:
      "Manufacturing operations software for sales, service follow-up, lifecycle visibility, payment reminders, and cost-sensitive business tracking.",
    tech: ["Vue 2", "NestJS", "MySQL", "Cordova", "Push Notifications"],
    image: withBasePath("/projects/sales-visual.png"),
    accent: "sales"
  },
  {
    name: "Payload and Data Automation",
    period: "2024",
    description:
      "Python automation for validating salary structures and generating monthly payload reports with major manual effort reduction.",
    tech: ["Python", "Pandas", "Excel Automation"],
    image: withBasePath("/projects/automation-visual.png"),
    accent: "data"
  }
];

const skills: SkillItem[] = [
  { name: "Next.js", icon: SiNextdotjs, tone: "next" },
  { name: "React", icon: SiReact, tone: "react" },
  { name: "TypeScript", icon: SiTypescript, tone: "ts" },
  { name: "Node.js", icon: SiNodedotjs, tone: "node" },
  { name: "NestJS", icon: SiNestjs, tone: "nest" },
  { name: "FastAPI", icon: SiFastapi, tone: "fastapi" },
  { name: "Python", icon: SiPython, tone: "python" },
  { name: "Vue", icon: SiVuedotjs, tone: "vue" },
  { name: "Nuxt", icon: SiNuxt, tone: "nuxt" },
  { name: "Angular", icon: SiAngular, tone: "angular" },
  { name: "Redux", icon: SiRedux, tone: "redux" },
  { name: "PostgreSQL", icon: SiPostgresql, tone: "postgres" },
  { name: "MySQL", icon: SiMysql, tone: "mysql" },
  { name: "Redis", icon: SiRedis, tone: "redis" },
  { name: "Socket.IO", icon: SiSocketdotio, tone: "socket" },
  { name: "Docker", icon: SiDocker, tone: "docker" },
  { name: "Git", icon: SiGit, tone: "git" },
  { name: "Firebase", icon: SiFirebase, tone: "firebase" }
];

const education: string[] = [
  "B.E. Computer Science and Engineering, University College of Engineering, Villupuram, Anna University - CGPA 8.16",
  "Higher Secondary, Government Higher Secondary School, Alambadi - 93.2 percent",
  "Secondary School, Government Higher Secondary School, Alambadi - 74.33 percent"
];

const gmailComposeUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=7coder49@gmail.com";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="light light-1" />
        <div className="light light-2" />
        <div className="light light-3" />

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Full Stack Developer</p>
            <h1>Ayyanar K</h1>
            <h2 className="hero-role">Building healthcare, workflow, and full-stack product systems.</h2>
            <p className="lead">
              I design reliable software across frontend, backend, mobile, and data-heavy product
              workflows with strong experience in regulated healthcare and operational platforms.
            </p>
            <div className="hero-actions">
              <a href={gmailComposeUrl} className="button button-primary" target="_blank" rel="noreferrer">
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/ayyanar-k-335a47307"
                className="button button-secondary"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <aside className="hero-side">
            <p className="mini-label">Profile Snapshot</p>
            <div className="hero-profile-media">
              <div className="hero-profile-photo">
                <Image src={profileImage} alt="Ayyanar K profile photo" fill className="hero-profile-image" />
              </div>
            </div>
            <div className="hero-side-grid">
              <div>
                <span className="hero-key">Location</span>
                <strong>Villupuram, Tamil Nadu</strong>
              </div>
              <div>
                <span className="hero-key">Experience</span>
                <strong>2 years 10 months</strong>
              </div>
              <div>
                <span className="hero-key">Focus</span>
                <strong>Healthcare SaaS, secure systems, automation</strong>
              </div>
            </div>
          </aside>
        </div>

        <div className="metrics-ribbon">
          {metrics.map((item) => (
            <article key={item.label} className="metric-pill">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-strip">
        <div className="about-copy">
          <p className="section-tag">About</p>
          <h2>Product-minded engineering with healthcare-grade responsibility.</h2>
          <p>
            My work sits where interface quality, backend reliability, data structure, and business
            operations meet. I have built software for medical imaging, hospital administration,
            EMR-adjacent workflows, payroll systems, reporting automation, and delivery pipelines
            where accuracy and maintainability matter every day.
          </p>
        </div>
        <div className="about-points">
          <div className="about-point">
            <span>01</span>
            <p>Strong across React, Vue, Next.js, NestJS, FastAPI, PostgreSQL, and Docker.</p>
          </div>
          <div className="about-point">
            <span>02</span>
            <p>Comfortable working from product UI to APIs, data, testing, and deployment flow.</p>
          </div>
          <div className="about-point">
            <span>03</span>
            <p>Experienced in regulated and workflow-heavy environments where failure is expensive.</p>
          </div>
        </div>
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <p className="section-tag">Experience</p>
          <h2>Roles shaped by clinical platforms, business tooling, and reliable delivery.</h2>
        </div>

        <div className="experience-list">
          {experiences.map((item) => (
            <article key={`${item.title}-${item.period}`} className={`experience-card tone-${item.tone}`}>
              <div className="experience-head">
                <p className="mini-label">{item.period}</p>
                <span className="experience-complexity">{item.complexity}</span>
                <h3>{item.title}</h3>
                <strong>{item.company}</strong>
              </div>
              <div className="experience-body">
                <p>{item.summary}</p>
                <div className="experience-facts">
                  {item.impact.map((point) => (
                    <div key={point} className="experience-fact">
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <p className="section-tag">Projects</p>
          <h2>Selected systems with visual context and technical range.</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.name} className={`project-card accent-${project.accent}`}>
              <div className="project-image-wrap">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={1200}
                  height={900}
                  className="project-image"
                />
                <div className="project-image-glow" />
              </div>
              <div className="project-content">
                <div className="project-header">
                  <span>{project.period}</span>
                  <h3>{project.name}</h3>
                </div>
                <p>{project.description}</p>
                <div className="chip-row">
                  {project.tech.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <p className="section-tag">Skills</p>
          <h2>Core tools presented with stronger visual identity.</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <article key={skill.name} className={`skill-card tone-${skill.tone}`}>
                <div className="skill-icon">
                  <Icon />
                </div>
                <span>{skill.name}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="footer-grid">
        <div className="education-panel">
          <p className="section-tag">Education</p>
          <h2>Academic foundation</h2>
          <ul className="detail-list">
            {education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="contact-panel">
          <p className="section-tag">Contact</p>
          <h2>Available for product-driven engineering work.</h2>
          <ul className="detail-list">
            <li>Email: 7coder49@gmail.com</li>
            <li>Phone: +91 63793 03054</li>
            <li>Location: Villupuram, Tamil Nadu, India</li>
            <li>Interests: Full-stack development, data engineering, AI and ML based platforms</li>
          </ul>
          <a href={gmailComposeUrl} className="contact-link" target="_blank" rel="noreferrer">
            Open Gmail Compose
          </a>
        </div>
      </section>
    </main>
  );
}
