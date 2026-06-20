export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10">
      <div className="py-32 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center">
          <span className="text-white/40 text-sm uppercase tracking-widest mb-6">Let&apos;s Talk</span>
          <h2 className="text-white text-[clamp(3rem,8vw,8rem)] font-extrabold uppercase leading-none tracking-tighter mb-10">
            Work<br />Together
          </h2>
          <a
            href="mailto:gayan@getlayup.com"
            className="px-8 py-4 bg-white text-black text-sm font-bold rounded-full hover:bg-white/90 transition-colors"
          >
            gayan@getlayup.com
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-8 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-white/30 text-sm">©2026 Gayan Akila. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-white/30 hover:text-white text-sm transition-colors">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-white/30 hover:text-white text-sm transition-colors">LinkedIn</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-white/30 hover:text-white text-sm transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
