const posts = [
  {
    title: "Why I Build with Next.js in 2026",
    date: "May 2026",
    readTime: "5 min read",
    excerpt:
      "The React ecosystem has matured. Here's why Next.js remains my go-to for every serious web project and what makes it uniquely powerful.",
  },
  {
    title: "The Case for TypeScript-First Development",
    date: "Apr 2026",
    readTime: "7 min read",
    excerpt:
      "After shipping dozens of projects, I'm convinced that TypeScript isn't just nice-to-have — it's the foundation of maintainable code at scale.",
  },
];

export default function Thoughts() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto w-full border-t border-white/10">
      <div className="flex items-end justify-between mb-16">
        <div>
          <span className="text-white/40 text-sm uppercase tracking-widest">Thoughts</span>
          <h2 className="text-white text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-tight mt-4 uppercase">
            Writing
          </h2>
        </div>
        <a href="#" className="hidden md:flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors">
          All posts <span>→</span>
        </a>
      </div>

      <div className="flex flex-col gap-px bg-white/10">
        {posts.map((post, i) => (
          <div
            key={i}
            className="bg-black p-10 group hover:bg-white/5 transition-colors cursor-pointer"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-1">
                <h3 className="text-white text-2xl font-bold mb-3 group-hover:text-white/80 transition-colors">
                  {post.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-2 shrink-0">
                <span className="text-white/30 text-sm">{post.date}</span>
                <span className="text-white/20 text-sm">{post.readTime}</span>
                <span className="text-white/0 group-hover:text-white text-xl transition-colors">↗</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
