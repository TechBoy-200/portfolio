import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import profile from "./assets/profile.jpg";

/* ================= APP ================= */

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen text-white font-sans bg-[#070A12] overflow-x-hidden relative">

      <AmbientBackground />
      <TopBar scrolled={scrolled} />

      <Hero />
      <Divider />

      <About />
      <Divider />

      <Projects />
      <Divider />

      <Contact />
      <Footer />

    </div>
  );
}

/* ================= BACKGROUND ================= */

function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <div className="absolute top-[-20%] left-[-10%] w-[900px] h-[900px] bg-white/10 blur-[200px] opacity-20 rounded-full" />
      <div className="absolute bottom-[-25%] right-[-10%] w-[800px] h-[800px] bg-blue-500/10 blur-[220px] opacity-20 rounded-full" />
      <div className="absolute top-[20%] right-[20%] w-[500px] h-[500px] bg-indigo-500/10 blur-[180px] opacity-20 rounded-full" />
    </div>
  );
}

/* ================= TOP BAR ================= */

function TopBar({ scrolled }) {
  return (
    <header className={`fixed top-0 left-0 w-full z-50 px-5 md:px-12 py-5 transition-all duration-500 ${
      scrolled ? "backdrop-blur-xl bg-white/5 border-b border-white/10" : ""
    }`}>
      <div className="flex items-center justify-between">

        <h1 className="text-xs tracking-[0.4em] text-white/70">
          Tech.Boy.Dev
        </h1>

        <div className="flex items-center gap-2 text-xs text-gray-300">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Active
        </div>

      </div>
    </header>
  );
}

/* ================= HERO ================= */

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-12 pt-40 md:pt-48">

      <div className="grid md:grid-cols-2 gap-16 items-center">

        <div>

          <p className="text-xs tracking-[0.5em] text-gray-400 uppercase">
            Frontend Engineer
          </p>

          <h1 className="text-5xl md:text-6xl font-light mt-6 leading-[1.05] tracking-tight">
            Building scalable digital products
            <br />
            with engineering precision
          </h1>

          <p className="text-gray-400 mt-6 text-sm max-w-md leading-relaxed">
            I design and build frontend systems focused on architecture, performance,
            and product-level UX that scales like SaaS platforms.
          </p>

          <div className="flex gap-4 mt-8">

            <a
              href="#projects"
              className="px-5 py-2 bg-white text-black text-sm rounded-md hover:bg-gray-200 transition"
            >
              View Projects
            </a>

            <a
              href="https://github.com/TechBoy-200"
              target="_blank"
              className="px-5 py-2 border border-white/20 text-sm rounded-md hover:border-white/40 transition"
            >
              GitHub
            </a>

          </div>

        </div>

        <div className="flex justify-center md:justify-end">

          <div className="relative">

            <div className="absolute inset-0 bg-white/10 blur-[160px] opacity-30 rounded-full" />

            <img
              src={profile}
              className="relative w-[300px] md:w-[340px] h-[380px] object-cover border border-white/10"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

/* ================= ABOUT ================= */

function About() {
  return (
    <section className="max-w-4xl mx-auto px-5 md:px-12 py-24">

      <h2 className="text-xs tracking-[0.5em] text-gray-400 uppercase mb-8">
        About me
      </h2>

      <p className="text-gray-300 text-base leading-relaxed">
        I build frontend systems like products — structured, scalable, and performance-driven.
      </p>

      <p className="text-gray-400 mt-6 text-sm">
        I’m a Frontend Developer with 3+ years of experience building responsive, user-focused web applications. I enjoy turning ideas into functional, polished interfaces using modern JavaScript frameworks and clean UI principles.
Over the years, I’ve worked on projects ranging from fintech dashboards to productivity tools, including a budgeting platform, a quote generator app, and a CV builder system. My focus is on performance, usability, and building interfaces that feel intuitive and fast.
I’ve worked in both team environments and independently as a freelancer, contributing to feature development, debugging, and UI improvements across different projects. I care about writing clean, maintainable code and continuously improving how users interact with the products I build.
Outside of development, I enjoy experimenting with new tools, improving my design sense, and building side projects that challenge how I think about UI and user experience.
      </p>

      <div className="mt-8 flex flex-col gap-3">

        <a
          href="https://vickydev.hashnode.dev"
          target="_blank"
          className="text-sm border-b border-white/20 hover:border-white w-fit"
        >
          Read my articles →
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          className="text-sm border-b border-white/20 hover:border-white w-fit"
        >
          Check my resume →
        </a>

      </div>

    </section>
  );
}

/* ================= STATUS PILL ================= */

function StatusPill({ status }) {
  const done = status === "completed";

  return (
    <span className={`relative px-3 py-1 text-xs border rounded-full overflow-hidden ${
      done ? "text-green-300 border-green-400/30" : "text-yellow-200 border-yellow-300/30"
    }`}>
      <span className="relative z-10">
        {done ? "Completed" : "In Production"}
      </span>

      <span className={`absolute inset-0 blur-xl opacity-20 ${
        done ? "bg-green-400" : "bg-yellow-300"
      }`} />
    </span>
  );
}

/* ================= PROJECTS ================= */

function Projects() {
  const [open, setOpen] = useState(null);

  const projects = [
    {
      name: "Quote App",
      desc: "Inspiration system",
      status: "completed",
      highlight: "Live quote generator with clean architecture and fast UI rendering.",
      link: "https://quotes-pearl-seven.vercel.app/",
    },
    {
      name: "CraftCV",
      desc: "Resume builder system",
      status: "completed",
      highlight: "CV builder with export-ready layouts and real-time editing.",
      link: "https://craftcv-beryl.vercel.app/",
    },
    {
      name: "WiseSavr",
      desc: "Fintech savings system",
      status: "production",
      highlight: "Goal-based savings system with dashboards and analytics.",
      link: null,
    },
    {
      name: "Calculator + Currency",
      desc: "Utility system",
      status: "production",
      highlight: "Scientific calculator + real-time currency conversion engine.",
      link: null,
    },
    {
      name: "Quings Ecommerce",
      desc: "Fashion ecommerce",
      status: "production",
      highlight: "Modern ecommerce UI focused on conversion and UX flow.",
      link: null,
    },
  ];

  return (
    <section id="projects" className="max-w-5xl mx-auto px-5 md:px-12">

      <h2 className="text-xs tracking-[0.5em] text-gray-400 uppercase mb-8">
        Selected Work
      </h2>

      <div className="space-y-4">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            layout
            className="border border-white/10 bg-white/[0.02] rounded-xl overflow-hidden"
          >

            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full p-6 text-left"
            >

              <div className="flex justify-between items-start">

                <div>
                  <h3 className="text-lg font-light">{p.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{p.desc}</p>
                </div>

                <StatusPill status={p.status} />

              </div>

            </button>

            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="px-6 pb-6"
                >

                  <p className="text-gray-300 text-sm">
                    {p.highlight}
                  </p>

                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      className="inline-block mt-4 text-sm border-b border-white/20"
                    >
                      Check it out →
                    </a>
                  ) : (
                    <p className="mt-4 text-yellow-300 text-sm">
                      In active development
                    </p>
                  )}

                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

/* ================= CONTACT ================= */

function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    const res = await fetch("https://formspree.io/f/xgoqqzlp", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      setSent(true);
      e.target.reset();
    } else {
      alert("Failed to send message");
    }

    setLoading(false);
  };

  return (
    <section className="max-w-3xl mx-auto px-5 md:px-12 py-28">

      <div className="text-center mb-10">
        <h2 className="text-3xl font-light">
          Contact TechBoy
        </h2>

        <p className="text-gray-400 text-sm mt-3">
          You have something for me?
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 border border-white/10 p-8 bg-white/[0.02]"
      >

        <input name="name" placeholder="Name"
          className="w-full p-3 bg-transparent border border-white/10" />

        <input name="email" placeholder="Email"
          className="w-full p-3 bg-transparent border border-white/10" />

        <textarea name="message" rows="5" placeholder="Message"
          className="w-full p-3 bg-transparent border border-white/10" />

        <button className="w-full py-3 bg-white text-black text-sm">
          {loading ? "Sending..." : "Send Message"}
        </button>

        {sent && (
          <p className="text-green-400 text-sm mt-2">
            Message sent ✓
          </p>
        )}

      </form>

    </section>
  );
}

/* ================= FOOTER ================= */

function Footer() {
  return (
    <footer className="text-center text-gray-500 text-xs py-10">
      Tech.Boy.Dev — Frontend Engineer Portfolio
    </footer>
  );
}

/* ================= DIVIDER ================= */

function Divider() {
  return <div className="h-[1px] bg-white/10 my-16 max-w-5xl mx-auto" />;
}