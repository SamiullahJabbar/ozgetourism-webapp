'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (parallaxRef?.current) {
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
      if (orb1Ref?.current) {
        orb1Ref.current.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
      if (orb2Ref?.current) {
        orb2Ref.current.style.transform = `translateY(${scrollY * 0.2}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExplore = () => {
    const el = document.querySelector('#services');
    if (el) el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <div ref={parallaxRef} className="absolute inset-0 scale-110">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_199fe4fc1-1775991077659.png"
          alt="Vast Kazakh steppe under golden sky with distant mountains, cinematic wide landscape, warm amber light, deep atmospheric shadows"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Multi-layer scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/40" />
      </div>
      {/* Ambient glow orbs */}
      <div
        ref={orb1Ref}
        className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div
        ref={orb2Ref}
        className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(45,80,22,0.2) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 flex flex-col items-start">
        {/* Eyebrow */}
        <div className="opacity-0-init animate-fade-in-up delay-100 inline-flex items-center gap-2 glass-card-warm px-4 py-2 rounded-full mb-6 sm:mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-accent tracking-widest uppercase">
            Kazakhstan & Central Asia
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="opacity-0-init animate-fade-in-up delay-200 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-foreground leading-[1.05] tracking-tight max-w-5xl mb-6 sm:mb-8">
          Join us to experience and enjoy the very best of Kazakhstan and Central
          Asia
        </h1>

        {/* Subheadline */}
        <p className="opacity-0-init animate-fade-in-up delay-300 text-base sm:text-lg lg:text-xl text-foreground max-w-2xl leading-relaxed mb-8 sm:mb-10 font-medium">
          From majestic landscapes and thrilling outdoor adventures to rich history and vibrant
          cultures. We organize premium tours and adventures of all kinds across Kazakhstan,
          Uzbekistan, Kyrgyzstan, Tajikistan, Turkmenistan, Afghanistan, and Iran for individuals,
          families, groups, embassies, and organizations.
        </p>

        {/* CTAs */}
        <div className="opacity-0-init animate-fade-in-up delay-400 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={handleExplore}
            className="btn-primary px-7 py-3.5 text-base font-semibold tracking-wide"
          >
            Explore. Enjoy. Connect.
          </button>
          <button
            onClick={() => {
              const el = document.querySelector('#book');
              if (el) el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="glass-card px-7 py-3.5 text-base font-semibold text-foreground hover:bg-white/5 transition-all duration-300 rounded-full border border-border hover:border-accent/40"
          >
            Book an Adventure →
          </button>
        </div>

        {/* Tagline */}
        <div className="opacity-0-init animate-fade-in-up delay-500 mt-8 sm:mt-10">
          <p className="font-display text-xl sm:text-2xl lg:text-3xl text-foreground font-semibold tracking-tight">
            Explore. Enjoy. Connect.
          </p>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
