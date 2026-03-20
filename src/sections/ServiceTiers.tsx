import { useEffect, useRef } from 'react';
import { Wrench, Layers, Box, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tiers = [
  {
    icon: Wrench,
    name: 'TARGETED_IMPROVEMENTS',
    description: 'For platforms showing early friction in search, pricing, or checkout.',
    traditionalRange: '$15k – $40k',
    modernRange: '$8k – $20k',
    outcome: 'Improved performance in specific areas without major structural changes.',
    features: ['Search Optimization', 'Checkout Flow', 'Pricing Logic'],
    color: 'sky',
  },
  {
    icon: Layers,
    name: 'PARTIAL_MODERNIZATION',
    description: 'For businesses dealing with structural constraints across workflows.',
    traditionalRange: '$40k – $90k',
    modernRange: '$20k – $45k',
    outcome: 'Modernized customer-facing systems while preserving stable backend.',
    features: ['Customer Portal', 'Admin Dashboard', 'API Layer'],
    color: 'blue',
  },
  {
    icon: Box,
    name: 'CORE_PLATFORM_REBUILD',
    description: 'For systems where the current architecture is creating ongoing drag.',
    traditionalRange: '$90k – $180k',
    modernRange: '$35k – $65k',
    outcome: 'Complete platform infrastructure designed for long-term scalability.',
    features: ['Service Architecture', 'Database Migration', 'Integration Framework'],
    color: 'indigo',
  },
  {
    icon: Rocket,
    name: 'FULL_REFACTOR_PROGRAM',
    description: 'For businesses ready to replace legacy infrastructure completely.',
    traditionalRange: '$180k – $350k+',
    modernRange: '$65k – $120k',
    outcome: 'Enterprise-grade platform built to support growth for the next decade.',
    features: ['Complete Rebuild', 'Advanced Analytics', 'Multi-channel', 'Custom Integrations'],
    color: 'violet',
  },
];

export function ServiceTiers() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.tier-card');
    const triggers: ScrollTrigger[] = [];

    cards.forEach((card, index) => {
      const tl = gsap.fromTo(
        card,
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'power4.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          delay: index * 0.1,
        }
      );
      if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
    });

    return () => triggers.forEach(trigger => trigger.kill());
  }, []);

  const getColorClasses = (color: string) => {
    const colors: Record<string, { text: string; bg: string; border: string }> = {
      sky: { text: 'text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/30' },
      blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
      indigo: { text: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30' },
      violet: { text: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/30' },
    };
    return colors[color] || colors.sky;
  };

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 font-sans bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-12 border-b border-slate-800 pb-6">
          <h2 className="text-2xl font-semibold text-slate-100 mb-2 uppercase tracking-wide">
            Service Tiers
          </h2>
          <p className="text-sm text-slate-400 font-mono">
            // Engagement architectures and resource allocation
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 gap-0 border-t border-l border-slate-800">
          {tiers.map((tier, index) => {
            const theme = getColorClasses(tier.color);
            return (
              <div
                key={index}
                className="tier-card relative bg-transparent border-b border-r border-slate-800 p-8 hover:bg-slate-900/50 transition-none"
              >
                <div className={`w-12 h-12 border ${theme.border} ${theme.bg} flex items-center justify-center mb-6`}>
                  <tier.icon className={`h-5 w-5 ${theme.text}`} strokeWidth={1.5} />
                </div>

                <h3 className="text-sm font-mono tracking-widest text-slate-100 mb-2 uppercase">
                  {tier.name}
                </h3>

                <p className="text-slate-400 text-sm mb-8 min-h-[40px]">
                  {tier.description}
                </p>

                <div className="grid grid-cols-2 gap-0 mb-6 border border-slate-800">
                  <div className="p-3 border-r border-slate-800">
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Traditional</p>
                    <p className="text-sm font-mono text-slate-400">{tier.traditionalRange}</p>
                  </div>
                  <div className="p-3 bg-slate-900/50">
                    <p className="text-[10px] font-mono text-sky-500 uppercase tracking-widest mb-1">Modern_Arch</p>
                    <p className={`text-sm font-mono ${theme.text}`}>{tier.modernRange}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2 border-b border-slate-800 pb-2">Target_State</p>
                  <p className="text-sm text-slate-300">{tier.outcome}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {tier.features.map((feature, fIndex) => (
                    <span
                      key={fIndex}
                      className={`text-[10px] font-mono tracking-wide px-2 py-1 border ${theme.border} ${theme.text} uppercase`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs font-mono text-slate-500 mt-8 uppercase tracking-widest">
          &gt; Final scope computed post-diagnostic review.
        </p>
      </div>
    </section>
  );
}
