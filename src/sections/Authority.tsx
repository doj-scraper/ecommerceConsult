import { useEffect, useRef } from 'react';
import { Workflow, Puzzle, Settings2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const differentiators = [
  {
    icon: Workflow,
    title: 'WORKFLOW_FIRST_ANALYSIS',
    description: 'Understanding how your business operates before designing solutions.',
  },
  {
    icon: Puzzle,
    title: 'CUSTOM_ARCHITECTURE',
    description: 'Every platform is built around your specific operational requirements. No generic templates.',
  },
  {
    icon: Settings2,
    title: 'OPERATION_DRIVEN_DESIGN',
    description: 'Technology that supports your workflow, not the other way around.',
  },
];

const targetSectors = [
  'Parts distribution platforms',
  'Repair shop supply businesses',
  'Large catalog compatibility systems',
  'B2B repeat ordering platforms',
  'Aging ordering system modernization'
];

export function Authority() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const triggers: ScrollTrigger[] = [];

    // Snappy, rigid entrance replacing the soft slide-up
    const tl = gsap.fromTo(
      contentRef.current,
      { opacity: 0, scale: 0.98 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'power4.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);

    return () => {
      triggers.forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-[#0B1120] font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={contentRef} className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="mb-12 border-b border-slate-800 pb-6">
            <h2 className="text-2xl font-semibold text-slate-100 mb-2 uppercase tracking-wide">
              Domain_Authority
            </h2>
            <p className="text-sm text-slate-400 font-mono">
              // Built for complex ordering workflows
            </p>
          </div>

          {/* Main Statement */}
          <div className="mb-16">
            <p className="text-lg text-slate-400 leading-relaxed font-mono max-w-3xl">
              This architecture is designed specifically for parts distributors, repair suppliers, and operationally 
              complex commerce businesses whose legacy platforms have become maintenance liabilities.
            </p>
          </div>

          {/* Differentiators Grid - Rigid Ledger */}
          <div className="grid md:grid-cols-3 gap-0 border-t border-l border-slate-800 mb-16">
            {differentiators.map((item, index) => (
              <div
                key={index}
                className="p-8 border-b border-r border-slate-800 bg-[#0B1120] hover:bg-slate-900/50 transition-none"
              >
                <div className="w-10 h-10 border border-sky-500/30 bg-sky-500/10 flex items-center justify-center mb-6">
                  <item.icon className="h-5 w-5 text-sky-400" strokeWidth={1.5} />
                </div>
                <h3 className="font-mono text-xs tracking-widest text-slate-100 mb-3 uppercase">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Industry Focus & Quote Grid */}
          <div className="grid md:grid-cols-2 gap-0 border border-slate-800">
            
            {/* Target Sectors */}
            <div className="p-8 lg:p-12 border-b md:border-b-0 md:border-r border-slate-800 bg-[#0B1120]">
              <h3 className="text-sm font-mono tracking-widest text-slate-100 mb-8 uppercase flex items-center gap-3">
                <span className="w-2 h-2 bg-sky-500" />
                Target_Sectors
              </h3>
              <ul className="space-y-4">
                {targetSectors.map((item, index) => (
                  <li key={index} className="flex items-start gap-4 text-slate-400">
                    <div className="w-1.5 h-1.5 bg-sky-500 flex-shrink-0 mt-1.5" />
                    <span className="text-sm font-mono">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Architectural Philosophy / Quote */}
            <div className="p-8 lg:p-12 bg-slate-900/30 flex flex-col justify-center">
              <div className="border-l-2 border-sky-500 pl-6">
                <blockquote className="text-slate-300 leading-relaxed font-mono text-sm">
                  "Most companies in the repair supply industry have built their systems gradually over many years. 
                  Modernizing them requires careful attention to both software architecture and operational workflow. 
                  When done correctly, the result is not just a new website, but infrastructure designed to support 
                  the business for the next decade."
                </blockquote>
                <p className="text-[10px] text-sky-400 font-mono mt-6 uppercase tracking-widest">
                  // Architectural Philosophy
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
