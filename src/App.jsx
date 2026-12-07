const projects = [
  {
    number: "01",
    name: "SAVIX MIS",
    link: "https://mis.thesavix.org",
    label: "mis.thesavix.org",
    text: "Management information platform for savings-group projects. Leading the front-end rebuild on a modern React architecture, covering project configuration, project users and operational workflows.",
    tags: ["React", "TypeScript", "SQL Server", "PostgreSQL"],
  },
  {
    number: "02",
    name: "SAVIX Billing",
    link: "https://billing.thesavix.org",
    label: "billing.thesavix.org",
    text: "Subscription and billing platform with account-aware workflows, tier selection, invoice listing and filtering, and invoice preview and request processes.",
    tags: ["TanStack Query", "Zustand", "REST APIs"],
  },
  {
    number: "03",
    name: "Enssy Website",
    link: "https://enssy.co.ke",
    label: "enssy.co.ke",
    text: "Enssy Enterprises is a Kenyan agribusiness consultancy specializing in climate-smart agriculture, sustainable community development, and inclusive economic empowerment through innovative agricultural solutions and capacity-building initiatives.",
    tags: ["React", "Tailwind CSS", "Responsive"],
  },
];

const skills = [
  {
    title: "Front-end",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Angular",
    ],
  },
  {
    title: "State & Data",
    items: [
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "Axios",
      "REST APIs",
      "React Router",
    ],
  },
  {
    title: "Forms & Validation",
    items: ["React Hook Form", "Zod", "Role-based access control"],
  },
  {
    title: "Back-end & Tools",
    items: [
      "Express.js",
      "PostgreSQL",
      "Microsoft SQL Server",
      "Git",
      "GitHub",
      "Postman",
    ],
  },
];

const experience = [
  {
    role: "Software Developer",
    company: "Kalority Ventures Limited",
    date: "June 2025 – Present",
    points: [
      "Develop and enhance SAVIX Billing: invoice listing and filtering, previews, tier selection and subscription flows.",
      "Rebuilding the SAVIX MIS front end with a modern React architecture.",
      "Build reusable components, routes, forms and data tables with a focus on maintainability and responsive layouts.",
      "Integrate REST APIs and manage server state, validation and application state.",
    ],
  },
  {
    role: "IT / Networking Intern",
    company: "Nzoia Sugar Company",
    date: "2024",
    points: [
      "Diagnosed and resolved network connectivity issues across workstations and devices.",
      "Supported IT equipment setup, routine checks and end-user support requests.",
    ],
  },
];

function App() {
  return (
    <div className="font-sans bg-ink-950 text-sand-200 selection:bg-sand-400 selection:text-ink-950">
      {/* Navbar */}
      <header className="fixed top-0 z-50 w-full border-b border-sand-600/30 bg-ink-950/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
          <a href="#hero" className="text-xl font-bold tracking-widest">
            Ronny Karani <span className="text-sand-400">Portfolio</span>
          </a>
          <nav className="ml-auto hidden gap-10 text-sm uppercase tracking-widest md:flex">
            <a href="#about" className="hover:text-sand-400">
              About
            </a>
            <a href="#projects" className="hover:text-sand-400">
              Projects
            </a>
            <a href="#experience" className="hover:text-sand-400">
              Experience
            </a>
            <a href="#skills" className="hover:text-sand-400">
              Skills
            </a>
            <a href="#contact" className="hover:text-sand-400">
              Contact
            </a>
          </nav>
          <div className="ml-auto flex items-center gap-2 rounded-full border border-sand-400/40 px-4 py-1.5 text-sm md:ml-10">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Available
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center overflow-hidden px-6 pt-16"
      >
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-sand-600/20 blur-3xl" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-16 md:flex-row">
          <div className="flex flex-col gap-6 md:w-3/5">
            <p className="text-sm uppercase tracking-[0.4em] text-sand-400">
              Software Developer · Nairobi
            </p>
            <h1 className="text-6xl font-bold leading-none md:text-8xl">
              Hi, I'm <span className="text-sand-400">Ronny</span>
              <br />I build software
            </h1>
            <p className="max-w-xl text-xl leading-relaxed text-sand-200/80">
              I build scalable, user-focused software applications and turn
              complex ideas into clean, maintainable code.
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-sand-400 px-8 py-3 font-semibold text-ink-950 transition hover:bg-sand-200"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="rounded-full border border-sand-400 px-8 py-3 font-semibold transition hover:bg-sand-400 hover:text-ink-950"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Monogram circle */}
          <div className="relative flex h-72 w-72 items-center justify-center md:h-96 md:w-96">
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-sand-600" />
            <div className="absolute inset-6 rounded-full border border-sand-400/40" />
            <div className="flex h-48 w-48 items-center justify-center rounded-full bg-linear-to-br from-sand-400 to-sand-600 text-7xl font-bold text-ink-950 shadow-2xl md:h-64 md:w-64 md:text-8xl">
              RK
            </div>
            <span className="absolute -left-2 top-12 rounded-full bg-ink-800 px-4 py-1 text-sm shadow-lg">
              Frontend-focused
            </span>
            <span className="absolute -right-20 top-1/2 rounded-full bg-ink-800 px-4 py-1 text-sm shadow-lg">
              Backend-capable
            </span>
            <span className="absolute bottom-8 left-0 rounded-full bg-ink-800 px-4 py-1 text-sm shadow-lg">
              Mobile-first
            </span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-ink-900 px-6 py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-3xl border border-sand-600/40 p-8">
              <p className="text-5xl font-bold text-sand-400">3</p>
              <p className="mt-2 text-sand-200/70">Live products shipped</p>
            </div>
            <div className="rounded-3xl border border-sand-600/40 p-8">
              <p className="text-5xl font-bold text-sand-400">2025</p>
              <p className="mt-2 text-sand-200/70">B.Sc. IT, JKUAT</p>
            </div>
            <div className="col-span-2 rounded-3xl bg-sand-600/20 p-8">
              <p className="text-lg">
                Front-end and mobile focused, comfortable across the stack: REST
                APIs, Express.js, PostgreSQL and SQL Server.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-sm uppercase tracking-[0.4em] text-sand-400">
              01 — About
            </p>
            <h2 className="text-4xl font-bold md:text-5xl">
              Turning operational requirements into reliable software.
            </h2>
            <p className="text-lg leading-relaxed text-sand-200/80">
              I'm a software developer building web-based business applications
              for the SAVIX product suite, including a management information
              system and a subscription and billing platform. I enjoy
              component-driven development, API integration and data-heavy
              interfaces, with a foundation in IT infrastructure and networking.
            </p>
            <a
              href="/Ronny_Karani_CV.pdf"
              download
              className="w-fit rounded-full bg-sand-400 px-8 py-3 font-semibold text-ink-950 transition hover:bg-sand-200"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.4em] text-sand-400">
            02 — Projects
          </p>
          <h2 className="mb-14 mt-4 text-4xl font-bold md:text-5xl">
            Selected work
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-4 rounded-3xl border border-sand-600/40 bg-ink-900 p-8 transition hover:-translate-y-2 hover:border-sand-400"
              >
                <span className="text-5xl font-bold text-sand-600 transition group-hover:text-sand-400">
                  {project.number}
                </span>
                <h3 className="text-2xl font-bold">{project.name}</h3>
                <p className="text-sand-200/70">{project.text}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-ink-800 px-3 py-1 text-xs text-sand-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-auto pt-4 text-sm font-semibold text-sand-400">
                  {project.label} ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="bg-ink-900 px-6 py-28">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm uppercase tracking-[0.4em] text-sand-400">
            03 — Experience
          </p>
          <h2 className="mb-14 mt-4 text-4xl font-bold md:text-5xl">
            Where I've worked
          </h2>
          <div className="flex flex-col gap-12 border-l-2 border-sand-600/50 pl-8">
            {experience.map((job) => (
              <div key={job.role} className="relative">
                <span className="absolute -left-10.25 top-2 h-4 w-4 rounded-full bg-sand-400" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl font-bold">{job.role}</h3>
                  <span className="text-sm font-semibold text-sand-400">
                    {job.date}
                  </span>
                </div>
                <p className="mb-4 text-sand-200/60">{job.company}</p>
                <ul className="list-disc space-y-2 pl-5 text-sand-200/80 marker:text-sand-400">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.4em] text-sand-400">
            04 — Skills
          </p>
          <h2 className="mb-14 mt-4 text-4xl font-bold md:text-5xl">
            My toolkit
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-sand-600/40 p-8"
              >
                <h3 className="mb-5 text-xl font-bold text-sand-400">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-ink-800 px-4 py-2 transition hover:bg-sand-400 hover:text-ink-950"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="flex min-h-screen items-center justify-center bg-sand-600 px-6 py-28 text-ink-950"
      >
        <div className="flex max-w-3xl flex-col items-center gap-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.4em]">
            05 — Contact
          </p>
          <h2 className="text-5xl font-bold md:text-7xl">
            Let's build something together.
          </h2>
          <p className="text-xl">
            Open to new opportunities and interesting projects.
          </p>
          <a
            href="mailto:ronnykarant@gmail.com"
            className="rounded-full bg-ink-950 px-10 py-4 text-lg font-semibold text-sand-200 transition hover:bg-ink-800"
          >
            ronnykarant@gmail.com
          </a>
          <div className="flex flex-wrap justify-center gap-8 font-semibold">
            <a
              href="https://github.com/codedmuscle"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              GitHub
            </a>
            <span>+254 768 213 197</span>
            <span>Nairobi, Kenya</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex h-16 w-full items-center justify-center bg-ink-950 text-sm text-sand-200/60">
        © {new Date().getFullYear()} Ronny Karani
      </footer>
    </div>
  );
}

export default App;
