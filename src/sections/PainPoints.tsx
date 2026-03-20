import { useEffect, useRef } from 'react';
import { Search, Clock, FileSpreadsheet, CreditCard, Link2, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const painPoints = [
  {
    sysCode: 'ERR_CATALOG_IDX',
    icon: Search,
    title: 'SLOW_CATALOG_SEARCH',
    description: 'Customers struggle to find compatible parts quickly, leading to frustration and abandoned searches.',
  },
  {
    sysCode: 'ERR_DEV_VELOCITY',
    icon: Clock,
    title: 'BLOCKED_DEPLOYMENTS',
    description: 'Simple changes require extensive development time, delaying critical business improvements.',
  },
  {
    sysCode: 'ERR_MANUAL_STATE',
    icon: FileSpreadsheet,
    title: 'SPREADSHEET_WORKAROUNDS',
    description: 'Internal teams rely on external tools and manual entry to compensate for platform limitations.',
  },
  {
    sysCode: 'ERR_UI_FRICTION',
    icon: CreditCard,
    title: 'OUTDATED_CHECKOUT_FLOW',
    description: 'Customer portals feel dated and create unnecessary friction in the ordering and payment process.',
  },
  {
    sysCode: 'ERR_FRAGILE_LINK',
    icon: Link2,
    title: 'FRAGILE_INTEGRATIONS',
    description: 'System connections break unexpectedly due to tight coupling, causing operational disruptions.',
  },
  {
    sysCode: 'ERR_TECH_DEBT',
    icon: TrendingUp,
    title: 'RISING_MAINTENANCE_LOAD',
    description: 'Technical debt accumulates, making the monolithic platform increasingly difficult to manage.',
  },
];

export function PainPoints() {
  const sectionRef = useRef<HTMLElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ledgerRef.current) return;

    const cards = ledgerRef.current.querySelectorAll('.pain-card');
    const triggers: ScrollTrigger[] = [];

    // Snappy, rigid entrance replacing the soft slide-up
    cards.forEach((card, index) => {
      const tl = gsap.fromTo(
        card,
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'power4.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          delay: index * 0.05,
        }
      );
      if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
    });

    return () => {
      triggers.forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative py-24 lg:py-32 bg-[#0B1120] font-sans"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Strict Header Block */}
        <div className="mb-16 border-b border-slate-800 pb-6 max-w-3xl">
          <div className="mb-4 inline-block border border-red-500/30 bg-red-500/10 px-3 py-1">
            <p className="text-red-400 font-mono text-xs tracking-widest uppercase">
              SYSTEM_WARNING // Debt Accumulation
            </p>
          </div>
          <h2 className="text-2xl lg:text-3xl font-semibold text-slate-100 mb-4 uppercase tracking-wide">
            Legacy Systems Rarely Fail All at Once
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed font-mono">
            Older ordering platforms usually continue functioning long after they become difficult to evolve. 
            The result is growing operational friction across catalog search, pricing workflows, checkout, and internal administration.
          </p>
        </div>

        {/* High-Density Ledger Grid */}
        <div ref={ledgerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-800">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="pain-card relative bg-[#0B1120] border-b border-r border-slate-800 p-8 hover:bg-slate-900/80 transition-none group"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-slate-800 group-hover:bg-red-500/50 transition-none" />

              <div className="flex items-center justify-between mb-6">
                {/* Strict Icon Container */}
                <div className="w-10 h-10 border border-slate-700 bg-slate-800/50 flex items-center justify-center group-hover:border-red-500/50 group-hover:bg-red-500/10 transition-none">
                  <point.icon className="h-5 w-5 text-slate-400 group-hover:text-red-400 transition-none" strokeWidth={1.5} />
                </div>
                <span className="text-[10px] font-mono text-slate-600 tracking-widest uppercase">
                  {point.sysCode}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-sm font-mono tracking-widest text-slate-200 mb-3 uppercase">
                {point.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
