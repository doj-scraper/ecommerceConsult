import { useEffect, useRef } from 'react';
import { Zap, Users, Code2, Shield } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const outcomes = [
  {
    icon: Zap,
    title: 'FASTER_SEARCH_&_ORDERING',
    description: 'Customers find compatible parts quickly with optimized search and streamlined checkout flows. Reduced friction leads to higher conversion rates.',
    metric: 'UP_TO_60%',
    metricLabel: 'SPEED_INCREASE',
  },
  {
    icon: Users,
    title: 'REDUCED_INTERNAL_FRICTION',
    description: 'Internal teams spend less time on manual workarounds and spreadsheet management. Automated workflows free up staff for higher-value activities.',
    metric: '40-70%',
    metricLabel: 'MANUAL_WORK_REDUCTION',
  },
  {
    icon: Code2,
    title: 'ACCELERATED_DEV_VELOCITY',
    description: 'New features and improvements can be deployed in days or weeks instead of months. Modular architecture enables independent component development.',
    metric: '3-5x',
    metricLabel: 'RELEASE_FREQUENCY',
  },
  {
    icon: Shield,
    title: 'LONG_TERM_PLATFORM_CONTROL',
    description: 'Clear system architecture and strict tooling give your team visibility and control. Technical debt is minimized, making future changes predictable.',
    metric: '50-80%',
    metricLabel: 'MAINTENANCE_OVERHEAD_DROP',
  },
];

export function Outcomes() {
  const sectionRef = useRef<HTMLElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ledgerRef.current) return;

    const cards = ledgerRef.current.querySelectorAll('.outcome-card');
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
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-[#0B1120] font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Strict Header Block */}
        <div className="mb-16 border-b border-slate-800 pb-6 max-w-3xl">
          <div className="mb-4 inline-block border border-sky-500/30 bg-sky-500/10 px-3 py-1">
            <p className="text-sky-400 font-mono text-xs tracking-widest uppercase">
              PROJECT_YIELD // Performance Metrics
            </p>
          </div>
          <h2 className="text-2xl lg:text-3xl font-semibold text-slate-100 mb-4 uppercase tracking-wide">
            What Companies Gain From Modern Infrastructure
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed font-mono">
            The shift from legacy monolithic systems to decoupled architecture delivers measurable, deterministic improvements across customer experience, operational efficiency, and development velocity.
          </p>
        </div>

        {/* High-Density Ledger Grid */}
        <div ref={ledgerRef} className="grid md:grid-cols-2 gap-0 border-t border-l border-slate-800">
          {outcomes.map((outcome, index) => (
            <div
              key={index}
              className="outcome-card relative bg-[#0B1120] border-b border-r border-slate-800 p-8 hover:bg-slate-900/80 transition-none group flex flex-col justify-between"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-slate-800 group-hover:bg-sky-500/50 transition-none" />

              <div>
                {/* Strict Icon Container */}
                <div className="w-10 h-10 border border-slate-700 bg-slate-800/50 flex items-center justify-center mb-6 group-hover:border-sky-500/50 group-hover:bg-sky-500/10 transition-none">
                  <outcome.icon className="h-5 w-5 text-slate-400 group-hover:text-sky-400 transition-none" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="text-sm font-mono tracking-widest text-slate-200 mb-3 uppercase">
                  {outcome.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-8">
                  {outcome.description}
                </p>
              </div>

              {/* Data Readout Metric */}
              <div className="flex flex-col gap-2 pt-4 border-t border-slate-800 bg-[#0B1120] p-4 group-hover:bg-slate-900 transition-none">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  {outcome.metricLabel}
                </span>
                <span className="text-2xl font-mono font-bold text-sky-400 tracking-tight">
                  {outcome.metric}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
