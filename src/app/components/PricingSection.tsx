'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const pricingCards = [
  {
    icon: 'CurrencyDollarIcon',
    image: '/assets/journey/pr1.webp',
    badge: 'Most Popular',
    title: 'Pay the Standard Package Rate',
    tagline: 'Confidently the most affordable option',
    description:
      'Pay the standard package rate we offer — confidently knowing it is the most affordable option for the value provided. Transparent, all-inclusive, no hidden fees.',
    highlight: 'Best value, zero surprises.',
    cta: 'View Packages',
    accent: true,
  },
  {
    icon: 'ArrowTrendingDownIcon',
    image: '/assets/journey/pr2.webp',
    badge: 'Market Beater',
    title: 'Check the Market — Pay 10% Less',
    tagline: 'Always 10% less than the competition',
    description:
      "Check the market and then pay 10% less than whatever price you find elsewhere. No negotiation needed — it's our default promise to you.",
    highlight: 'Show us any quote, pay 10% less.',
    cta: 'Get a Price Match',
    accent: false,
  },
  {
    icon: 'HeartIcon',
    image: '/assets/journey/IMG_5398 2.webp',
    badge: 'Our Bold Promise',
    title: 'Pay as You Enjoy',
    tagline: 'No enjoyment = no payment',
    description:
      "Pay as you enjoy the adventure. If you genuinely don't enjoy it — you don't pay. As simple as that. And yes, we are seriously serious. 🙂",
    highlight: '100% full refund if not enjoyed. No questions asked.',
    cta: 'Book with Confidence',
    accent: false,
  },
];

export default function PricingSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToBook = () => {
    const el = document.querySelector('#book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="section-padding" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs font-medium text-accent tracking-widest uppercase">
            Transparent & Fair
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-2 mb-4">
            How Our Pricing Works
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Luckily for you, pricing is the last thing you need to worry about when adventuring with
            us. Why? Simply because you have three very flexible options ahead of you:
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {pricingCards.map((card, i) => (
            <div
              key={card.title}
              className={`relative flex flex-col rounded-2xl p-6 sm:p-7 transition-all duration-500 group hover:-translate-y-1 ${card.accent
                  ? 'bg-accent/10 border border-accent/30 hover:border-accent/50'
                  : 'glass-card hover:border-accent/20'
                }`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 0.7s cubic-bezier(0.25,1,0.5,1) ${i * 120}ms, transform 0.7s cubic-bezier(0.25,1,0.5,1) ${i * 120}ms, border-color 0.3s, background 0.3s`,
              }}
            >
              {/* Badge */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.accent ? 'bg-accent/20' : 'bg-primary/30'}`}
                >
                  <Icon
                    name={card.icon as Parameters<typeof Icon>[0]['name']}
                    size={20}
                    className={
                      card.accent ? 'text-accent' : 'text-muted-foreground group-hover:text-accent'
                    }
                  />
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${card.accent ? 'bg-accent text-accent-foreground' : 'glass-card-warm text-accent'}`}
                >
                  {card.badge}
                </span>
              </div>

              {/* Added Image */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-5 bg-muted/20">
                <AppImage src={card.image} alt={card.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" unoptimized />
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-foreground mb-1 leading-snug">
                {card.title}
              </h3>
              <p
                className={`text-sm font-medium mb-4 ${card.accent ? 'text-accent' : 'text-muted-foreground'}`}
              >
                {card.tagline}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-grow">
                {card.description}
              </p>

              {/* Highlight */}
              <div
                className={`rounded-xl p-3 mb-6 text-sm font-medium ${card.accent ? 'bg-accent/15 text-accent' : 'bg-primary/20 text-muted-foreground'}`}
              >
                {card.highlight}
              </div>

              {/* CTA */}
              <button
                onClick={scrollToBook}
                className={`w-full py-3 rounded-full text-sm font-semibold transition-all duration-300 ${card.accent
                    ? 'btn-primary'
                    : 'border border-border hover:border-accent/40 text-foreground hover:bg-white/5'
                  }`}
              >
                {card.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="glass-card-warm rounded-2xl p-6 sm:p-8 mt-8 border border-accent/20">
          <h4 className="font-display text-lg text-foreground mb-3">Why Do We Do This?</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our logic is simple: through Ozge Tourism, our primary purpose is not to make money. Our
            main objective is to bring diverse people together — from different communities,
            cultures, and backgrounds — and help them explore together, enjoy together, and create
            lifelong memories and lasting connections… together. That's all we're here for. Full
            stop.
          </p>
        </div>
      </div>
    </section>
  );
}
