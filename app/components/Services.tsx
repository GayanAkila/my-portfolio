const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Crafting pixel-perfect, responsive interfaces with React and Next.js. Performance, accessibility, and maintainability built in from the start.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    number: "02",
    title: "Full-Stack Engineering",
    description:
      "End-to-end product development from database design to deployment. RESTful APIs, authentication, and scalable backend architecture.",
    tags: ["Node.js", "PostgreSQL", "REST APIs", "Docker"],
  },
  {
    number: "03",
    title: "UI/UX Implementation",
    description:
      "Bridging the gap between design and engineering. Translating Figma designs into production-grade code with meticulous attention to detail.",
    tags: ["Figma", "Motion", "Design Systems", "CSS"],
  },
  {
    number: "04",
    title: "Product Consulting",
    description:
      "Technical strategy and code reviews for early-stage startups and growing teams. Architecture decisions that scale with your product.",
    tags: ["Architecture", "Code Review", "Strategy", "Mentoring"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto w-full border-t border-white/10">
      <div className="flex items-end justify-between mb-16">
        <div>
          <span className="text-white/40 text-sm uppercase tracking-widest">Services</span>
          <h2 className="text-white text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-tight mt-4 uppercase">
            What I Do
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
        {services.map((service) => (
          <div
            key={service.number}
            className="bg-black p-10 hover:bg-white/5 transition-colors group"
          >
            <div className="flex items-start justify-between mb-8">
              <span className="text-white/20 text-sm font-mono">{service.number}</span>
              <span className="text-white/0 group-hover:text-white/40 text-2xl transition-colors">↗</span>
            </div>
            <h3 className="text-white text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-8">{service.description}</p>
            <div className="flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-white/40 text-xs border border-white/10 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
