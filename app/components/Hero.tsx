export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-between px-6 pt-32 pb-16 max-w-7xl mx-auto w-full">
      <div className="flex items-start justify-between mb-auto">
        <span className="text-white/40 text-sm uppercase tracking-widest">©2026</span>
        <span className="text-white/40 text-sm uppercase tracking-widest">/Creating Since 2021</span>
      </div>

      <div className="flex-1 flex flex-col justify-center py-16">
        <h1 className="text-white font-extrabold uppercase leading-none tracking-tighter">
          <span className="block text-[clamp(4rem,12vw,13rem)]">Software</span>
          <span className="block text-[clamp(4rem,12vw,13rem)]">Engineer</span>
        </h1>
        <p className="text-white/50 text-lg mt-6 max-w-lg">
          Building modern, scalable, and conversion-driven web experiences.
        </p>
        <div className="flex items-center gap-4 mt-10">
          <a
            href="#work"
            className="px-6 py-3 bg-white text-black text-sm font-semibold rounded-full hover:bg-white/90 transition-colors"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-white/20 text-white text-sm font-semibold rounded-full hover:border-white/50 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <span className="text-white/30 text-xs uppercase tracking-widest">Scroll to explore</span>
        <div className="flex items-center gap-3">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white text-sm transition-colors">GitHub</a>
          <span className="text-white/20">·</span>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white text-sm transition-colors">LinkedIn</a>
          <span className="text-white/20">·</span>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white text-sm transition-colors">Twitter</a>
        </div>
      </div>
    </section>
  );
}
