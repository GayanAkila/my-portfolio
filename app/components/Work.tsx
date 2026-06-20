const projects = [
  {
    number: "01",
    title: "Layup",
    category: "SaaS Platform",
    year: "2024",
    description:
      "A modern sports management platform. Built the full frontend architecture from scratch with real-time data updates and complex state management.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    color: "from-violet-500/20 to-purple-900/20",
  },
  {
    number: "02",
    title: "E-Commerce Platform",
    category: "Web App",
    year: "2024",
    description:
      "High-performance storefront with dynamic product filtering, cart system, and Stripe checkout integration. Sub-1s load times.",
    tags: ["React", "Node.js", "Stripe"],
    color: "from-blue-500/20 to-cyan-900/20",
  },
  {
    number: "03",
    title: "Analytics Dashboard",
    category: "Data Visualization",
    year: "2023",
    description:
      "Real-time analytics with custom chart components, filterable data tables, and CSV export. Handles millions of data points smoothly.",
    tags: ["React", "D3.js", "WebSockets"],
    color: "from-emerald-500/20 to-teal-900/20",
  },
  {
    number: "04",
    title: "Design System",
    category: "Component Library",
    year: "2023",
    description:
      "A fully documented, accessible component library used across multiple products. 50+ components with Storybook, tests, and Figma tokens.",
    tags: ["React", "Storybook", "Figma"],
    color: "from-orange-500/20 to-red-900/20",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto w-full border-t border-white/10">
      <div className="flex items-end justify-between mb-16">
        <div>
          <span className="text-white/40 text-sm uppercase tracking-widest">Work</span>
          <h2 className="text-white text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-tight mt-4 uppercase">
            Selected<br />Projects
          </h2>
        </div>
        <a href="#contact" className="hidden md:flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors">
          All projects <span>→</span>
        </a>
      </div>

      <div className="flex flex-col gap-px bg-white/10">
        {projects.map((project) => (
          <div
            key={project.number}
            className="bg-black group hover:bg-white/5 transition-all duration-300 cursor-pointer"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6 p-8 md:p-10">
              <span className="text-white/20 text-sm font-mono w-8 shrink-0">{project.number}</span>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-3">
                  <h3 className="text-white text-2xl md:text-3xl font-bold">{project.title}</h3>
                  <span className="text-white/30 text-sm">{project.category}</span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed max-w-2xl">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-white/40 text-xs border border-white/10 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-white/20 text-sm">{project.year}</span>
                <span className="text-white/0 group-hover:text-white text-2xl transition-colors">↗</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
