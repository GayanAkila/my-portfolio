const testimonials = [
  {
    quote:
      "Gayan delivered outstanding work on our platform. His attention to detail and ability to translate our vision into a polished product was remarkable.",
    author: "Sarah Chen",
    role: "CEO, TechStart",
  },
  {
    quote:
      "The code quality and architecture decisions made by Gayan significantly improved our product's performance. Highly recommend working with him.",
    author: "Marcus Webb",
    role: "CTO, BuildCo",
  },
  {
    quote:
      "One of the best engineers I've worked with. He brings both technical excellence and design sensibility to every project.",
    author: "Priya Sharma",
    role: "Product Lead, Velocity",
  },
  {
    quote:
      "Fast, reliable, and communicative. Gayan shipped a complex feature in record time without sacrificing quality.",
    author: "Tom O'Brien",
    role: "Founder, Indie SaaS",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto w-full border-t border-white/10">
      <div className="mb-16">
        <span className="text-white/40 text-sm uppercase tracking-widest">Testimonials</span>
        <h2 className="text-white text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-tight mt-4 uppercase">
          Kind Words
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-black p-10">
            <p className="text-white/70 text-lg leading-relaxed mb-8">&ldquo;{t.quote}&rdquo;</p>
            <div>
              <div className="text-white font-semibold text-sm">{t.author}</div>
              <div className="text-white/40 text-sm">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
