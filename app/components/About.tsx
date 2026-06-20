export default function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto w-full border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div>
          <span className="text-white/40 text-sm uppercase tracking-widest">About</span>
          <h2 className="text-white text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-tight mt-4 uppercase">
            Builder &<br />Creator
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-white/60 text-lg leading-relaxed">
            I&apos;m a software engineer passionate about building products that people love. I focus on the intersection of design and engineering — creating experiences that are both beautiful and performant.
          </p>
          <p className="text-white/60 text-lg leading-relaxed">
            Currently working on building modern web applications and digital products. I specialize in React, Next.js, and TypeScript — turning complex problems into clean, elegant solutions.
          </p>
          <div className="grid grid-cols-3 gap-8 mt-4 pt-8 border-t border-white/10">
            {[
              { value: "5+", label: "Years Experience" },
              { value: "30+", label: "Projects Shipped" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-white font-extrabold text-4xl">{stat.value}</div>
                <div className="text-white/40 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
