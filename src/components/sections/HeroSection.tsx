import { ChevronDown } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center hero-gradient pt-14">
      {/* Decorative dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-accent-primary"
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
              animation: `twinkle ${Math.random() * 4 + 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4">
        <p className="text-sm tracking-[0.3em] text-muted mb-4">SF NOVELIST</p>
        <h1
          className="text-5xl md:text-7xl font-bold tracking-wider mb-6"
          style={{ fontFamily: 'var(--font-noto-serif)' }}
        >
          晴れ時々猫
        </h1>
        <p
          className="text-lg md:text-xl text-muted max-w-md mx-auto leading-relaxed"
          style={{ fontFamily: 'var(--font-noto-serif)' }}
        >
          意識の果てを、物語にする。
        </p>
      </div>

      <a
        href="#works"
        className="absolute bottom-8 text-muted hover:text-foreground transition-colors animate-bounce"
        aria-label="作品一覧へスクロール"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}
