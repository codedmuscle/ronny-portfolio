function App() {
  return (
    <div className="font-sans bg-zinc-950 text-cyan-100">
      {/* Navbar */}
      <header className="w-full border-b-white  p-10 h-16 flex items-center px-8 shadow-md">
        <div className="text-3xl pl-15 font-semi-bold">Karani's Portfolio</div>
        <nav className="ml-auto text-3xl flex font-bold pr-60 space-x-12">
          <a href="#about" className="hover:underline">
            About
          </a>
          <a href="#projects" className="hover:underline">
            Projects
          </a>
          <a href="#skills" className="hover:underline">
            Skills
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </nav>
        <div className="p-5  mt-0 rounded-b-lg bg-teal-500">
          <p className="font-bold">Available</p>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="hero"
        className="h-screen flex items-center px-20  justify-center"
      >
        <div className="w-1/2 flex flex-col gap-6">
          <h1 className="text-8xl">
            Hi, I'm <span className="text-teal-500">Ronny</span>
          </h1>
          <h1 className="text-8xl">a Web Developer</h1>

          <h2 className="text-4xl tracking-wide text-left">
            I build scalable, performant, user-focused web applications and turn
            complex ideas into clean and maintainable code.
          </h2>
        </div>

        <div className="w-1/2">Big Circle</div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen  bg-zinc-800 flex items-center px-20 justify-center "
      >
        <div className="max-w-7xl flex items-center mx-auto text-center">
          {/* image */}
          <div className="w-1/2"></div>

          {/* content */}
          <div className="w-1/2 flex flex-col gap-6 rounded-3xl border p-6">
            <p className="text-2xl text-nowrap">About Me</p>

            <p className="tracking-wide text-4xl text-left">
              I'm a software developer focused on creating efficient, scalable,
              and user-friendly applications. <br /> I enjoy turning complex
              problems into clean and maintainable solutions.
            </p>

            <button className=" rounded-full   h-13 bg-teal-500 hover:bg-teal-700 cursor-pointer ">
              Download CV
            </button>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex flex-col items-center justify-center bg-zinc-900"
      >
        <h2 className="text-3xl font-semibold mb-8">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="h-48 bg-gray-300 rounded-lg flex items-center justify-center">
            Project 1
          </div>
          <div className="h-48 bg-gray-300 rounded-lg flex items-center justify-center">
            Project 2
          </div>
          <div className="h-48 bg-gray-300 rounded-lg flex items-center justify-center">
            Project 3
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-screen flex flex-col items-center justify-center bg-white"
      >
        <h2 className="text-3xl font-semibold mb-8">Skills</h2>
        <div className="flex flex-wrap gap-4 justify-center">
          <span className="px-4 py-2 bg-gray-200 rounded-full">React</span>
          <span className="px-4 py-2 bg-gray-200 rounded-full">
            Tailwind CSS
          </span>
          <span className="px-4 py-2 bg-gray-200 rounded-full">Vite</span>
          <span className="px-4 py-2 bg-gray-200 rounded-full">JavaScript</span>
          {/* Add more as needed */}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center bg-gray-50"
      >
        <div className="max-w-md text-center">
          <h2 className="text-3xl font-semibold mb-4">Contact Me</h2>
          <p>Placeholder for contact info or a contact form.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full h-16 flex items-center justify-center bg-gray-200">
        © {new Date().getFullYear()} [Your Name]
      </footer>
    </div>
  );
}

export default App;
