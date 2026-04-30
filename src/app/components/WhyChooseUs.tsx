'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const reasons = [
  {
    icon: 'ClockIcon',
    title: 'Available 24/7',
    description:
      "Our team never sleeps. Whether it's a 3 AM airport run or a last-minute tour request, we're always reachable and ready to serve you.",
  },
  {
    icon: 'LanguageIcon',
    title: 'Professional, Multilingual & Highly Experienced Guides',
    description:
      'Experienced guides fluent in English, Russian, Kazakh, and more — connecting you authentically to every culture with deep local knowledge.',
  },
  {
    icon: 'CubeTransparentIcon',
    title: 'Fully Flexible, Fully Customized & Fully Comprehensive Packages',
    description:
      'Covering A to Z of your adventure, including airfare, transportation, accommodation, and all other necessary arrangements tailored to your needs.',
  },
  {
    icon: 'ShieldCheckIcon',
    title: 'Fully Equipped to Deliver Every Type of Adventure',
    description:
      'From high-altitude trekking gear to desert expedition supplies, cultural tours to extreme sports — we come prepared for all of Central Asia.',
  },
  {
    icon: 'StarIcon',
    title: 'Strong, Proven Track Record Across Central Asia',
    description:
      '100+ tours completed for individuals, groups, families, and fully customized packages. Trusted by international students, embassies, international organizations, and expat communities.',
  },
  {
    icon: 'HeartIcon',
    title: 'Exceptional Value Combined with Authentic Cultural Experiences',
    description:
      "We guarantee to beat any competitor's price by 10% while delivering cultural depth and authentic experiences you won't find elsewhere.",
  },
];

const whyImages = [
  {
    src: 'https://img.rocket.new/generatedImages/rocket_gen_img_1682882d7-1774121063133.png',
    alt: 'Kazakh eagle hunter in traditional costume with golden eagle on arm, snow mountains behind, dim atmospheric light',
    caption: 'Eagle Hunting Tradition',
  },
  {
    src: 'https://img.rocket.new/generatedImages/rocket_gen_img_15ba3f199-1772064834085.png',
    alt: 'Yurt interior with colorful traditional Kyrgyz felt carpets and warm lantern glow, dim atmospheric setting',
    caption: 'Nomadic Yurt Stays',
  },
  {
    src: 'https://images.unsplash.com/photo-1665431214666-9d9be732ea8c',
    alt: 'Charyn Canyon red rock formations in Kazakhstan at sunset, deep shadow crevices, warm amber tones',
    caption: 'Charyn Canyon Trek',
  },
  {
    src: 'https://images.unsplash.com/photo-1665317340512-fd250219ff71',
    alt: 'Registan Square Samarkand at dusk, turquoise domes glowing against deep blue sky, atmospheric shadows',
    caption: 'Silk Road Heritage',
  },
  {
    src: 'https://img.rocket.new/generatedImages/rocket_gen_img_111a1e818-1773007858480.png',
    alt: 'Kazakh horseman riding across open steppe at golden hour, long shadow, cinematic wide shot, dim sky',
    caption: 'Steppe Horseback',
  },
];

export default function WhyChooseUs() {
  const [activeImg, setActiveImg] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const nextImg = useCallback(() => setActiveImg((p) => (p + 1) % whyImages.length), []);

  useEffect(() => {
    intervalRef.current = setInterval(nextImg, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [nextImg]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why-us" className="section-padding" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-10 lg:gap-16 items-start">
          {/* Left: Text content */}
          <div>
            <span className="text-xs font-medium text-accent tracking-widest uppercase">
              Our Strengths
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-2 mb-8 leading-tight">
              Why Choose <span className="text-gradient-gold">Ozge Tourism?</span>
            </h2>

            <div className="flex flex-col gap-5">
              {reasons.map((reason, i) => (
                <div
                  key={reason.title}
                  className="flex gap-4 group"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `opacity 0.6s cubic-bezier(0.25,1,0.5,1) ${i * 100}ms, transform 0.6s cubic-bezier(0.25,1,0.5,1) ${i * 100}ms`,
                  }}
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-primary/30 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300 mt-0.5">
                    <Icon
                      name={reason.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      className="text-muted-foreground group-hover:text-accent transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg text-foreground group-hover:text-accent transition-colors duration-300 mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap gap-3">
              {['Trusted by Embassies', '30+ Nationalities', '100% Satisfaction', 'Since 2019'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="glass-card-warm px-3 py-1.5 rounded-full text-xs font-medium text-accent"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right: Image slider */}
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition:
                'opacity 0.8s cubic-bezier(0.25,1,0.5,1) 0.3s, transform 0.8s cubic-bezier(0.25,1,0.5,1) 0.3s',
            }}
            onMouseEnter={() => {
              if (intervalRef.current) clearInterval(intervalRef.current);
            }}
            onMouseLeave={() => {
              intervalRef.current = setInterval(nextImg, 4000);
            }}
          >
            <div className="aspect-[4/5] relative">
              {whyImages.map((img, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-opacity duration-700 ${i === activeImg ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                  <AppImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <span className="glass-card px-3 py-1.5 rounded-full text-xs font-medium text-foreground">
                      {img.caption}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="absolute bottom-16 right-4 z-20 flex flex-col gap-1.5">
              {whyImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-1.5 rounded-full transition-all duration-300 ${
                    i === activeImg ? 'h-5 bg-accent' : 'h-1.5 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`View image ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
