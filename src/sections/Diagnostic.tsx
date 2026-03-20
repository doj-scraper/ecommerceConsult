import { useState, useEffect, useRef } from 'react';
import { Check, AlertTriangle, AlertCircle, XCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const diagnosticItems = [
  { id: 1, label: 'Catalog search is slow or inaccurate' },
  { id: 2, label: 'Adding new features requires major effort' },
  { id: 3, label: 'Inventory updates require manual work' },
  { id: 4, label: 'Pricing tiers are difficult to manage' },
  { id: 5, label: 'Checkout or payment experience feels outdated' },
  { id: 6, label: 'Internal tools rely on spreadsheets' },
  { id: 7, label: 'Developers say rebuilding is "too complex"' },
  { id: 8, label: 'Platform is built on aging frameworks' },
];

interface ResultTier {
  title: string;
  description: string;
  solution: string;
  traditionalRange: string;
  modernRange: string;
  details: string;
  icon: React.ElementType;
  color: string;
}

const resultTiers: Record<string, ResultTier> = {
  healthy: {
    title: 'SYSTEM_HEALTHY',
    description: 'No major structural issues detected in the ordering flow.',
    solution: 'NO_ACTION_REQUIRED',
    traditionalRange: 'N/A',
    modernRange: 'N/A',
    details: 'Continue monitoring telemetry and user feedback.',
    icon: Check,
    color: 'green',
  },
  early: {
    title: 'FRICTION_DETECTED',
    description: 'System showing early signs of operational drag.',
    solution: 'TARGETED_REFACTOR',
    traditionalRange: '$15k – $40k',
    modernRange: '$8k – $20k',
    details: 'Isolate and upgrade specific microservices (e.g., catalog, pricing) to resolve bottlenecks.',
    icon: AlertTriangle,
    color: 'yellow',
  },
  strain: {
    title: 'PLATFORM_STRAIN',
    description: 'Legacy infrastructure is actively slowing business operations.',
    solution: 'PARTIAL_REBUILD',
    traditionalRange: '$40k – $90k',
    modernRange: '$20k – $45k',
    details: 'Requires architectural shift for customer accounts, search, and internal toolsets.',
    icon: AlertCircle,
    color: 'orange',
  },
  legacy: {
    title: 'CRITICAL_DEBT',
    description: 'System architecture requires complete modernization.',
    solution: 'FULL_REBUILD',
    traditionalRange: '$90k – $250k+',
    modernRange: '$35k – $80k',
    details: 'Deploying a modern, decoupled architecture will immediately reduce maintenance overhead.',
    icon: XCircle,
    color: 'red',
  },
};

export function Diagnostic() {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const triggers: ScrollTrigger[] = [];

    // Snappier, less floaty animation
    const tl = gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);

    return () => {
      triggers.forEach(trigger => trigger.kill());
    };
  }, []);

  const toggleItem = (id: number) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checkedCount = checkedItems.length;
  const progressPercentage = (checkedCount / diagnosticItems.length) * 100;

  const getResultTier = (): ResultTier => {
    if (checkedCount <= 1) return resultTiers.healthy;
    if (checkedCount <= 3) return resultTiers.early;
    if (checkedCount <= 5) return resultTiers.strain;
    return resultTiers.legacy;
  };

  const currentResult = getResultTier();
  const ResultIcon = currentResult.icon;

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'green':
        return { border: 'border-green-500', text: 'text-green-500', bg: 'bg-green-500' };
      case 'yellow':
        return { border: 'border-yellow-500', text: 'text-yellow-500', bg: 'bg-yellow-500' };
      case 'orange':
        return { border: 'border-orange-500', text: 'text-orange-500', bg: 'bg-orange-500' };
      case 'red':
        return { border: 'border-red-500', text: 'text-red-500', bg: 'bg-red-500' };
      default:
        return { border: 'border-slate-500', text: 'text-slate-500', bg: 'bg-slate-500' };
    }
  };

  const colors = getColorClasses(currentResult.color);

  return (
    <section ref={sectionRef} id="diagnostic" className="relative py-24 lg:py-32 font-sans">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div ref={contentRef}>
          {/* Header */}
          <div className="mb-12 border-b border-slate-800 pb-6">
            <h2 className="text-2xl font-semibold text-slate-100 mb-2 uppercase tracking-wide">
              System Telemetry & Diagnostic
            </h2>
            <p className="text-sm text-slate-400 font-mono">
              // Identify operational strain in legacy infrastructure
            </p>
          </div>

          {/* Diagnostic Container */}
          <div className="grid lg:grid-cols-2 gap-0 border border-slate-800 bg-[#0B1120]">
            
            {/* Left Panel: Checklist */}
            <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-slate-800">
              <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-6">
                Parameters_To_Check
              </h3>
              <div className="space-y-0 border-t border-slate-800">
                {diagnosticItems.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-4 p-4 border-b border-slate-800 hover:bg-slate-900 transition-colors cursor-pointer group"
                  >
                    <div className="relative flex items-center mt-0.5">
                      <input
                        type="checkbox"
                        checked={checkedItems.includes(item.id)}
                        onChange={() => toggleItem(item.id)}
                        className="peer sr-only"
                      />
                      {/* Hard, square checkbox */}
                      <div className="w-4 h-4 border border-slate-600 peer-checked:bg-sky-500 peer-checked:border-sky-500 transition-none flex items-center justify-center">
                        <Check className="w-3 h-3 text-[#0B1120] opacity-0 peer-checked:opacity-100 stroke-[3]" />
                      </div>
                    </div>
                    <span className="text-slate-300 text-sm group-hover:text-slate-100 transition-colors">
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Right Panel: Results */}
            <div className="p-6 lg:p-8 bg-[#0B1120]">
              <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-6">
                Assessment_Output
              </h3>

              {/* Progress Bar / Telemetry */}
              <div className="mb-8 font-mono">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-500">FAULTS_DETECTED</span>
                  <span className="text-slate-300">
                    [{checkedCount}/{diagnosticItems.length}]
                  </span>
                </div>
                {/* Sharp edged container */}
                <div className="h-2 w-full border border-slate-700 bg-transparent">
                  <div
                    className={`h-full ${colors.bg} transition-all duration-300 ease-out`}
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Strict Result Card */}
              <div className={`border ${colors.border} bg-transparent p-6`}>
                <div className="flex items-start gap-4 mb-6">
                  <ResultIcon className={`h-5 w-5 ${colors.text} flex-shrink-0 mt-1`} />
                  <div>
                    <h4 className={`font-mono text-sm tracking-wide ${colors.text} mb-2`}>
                      {currentResult.title}
                    </h4>
                    <p className="text-sm text-slate-400">{currentResult.description}</p>
                  </div>
                </div>

                {checkedCount > 1 && (
                  <div className="space-y-6 pt-6 border-t border-slate-800">
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">
                        Recommended_Solution
                      </span>
                      <p className="text-sm text-slate-200">{currentResult.solution}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border border-slate-800 p-4">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">
                          Trad_Estimate
                        </span>
                        <p className="text-sm font-mono text-slate-400">{currentResult.traditionalRange}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-sky-500 uppercase tracking-widest block mb-1">
                          Modern_Arch
                        </span>
                        <p className="text-sm font-mono text-slate-200">{currentResult.modernRange}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">{currentResult.details}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
