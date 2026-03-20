import { useEffect, useRef } from 'react';
import { X, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Strict, Orthogonal Legacy Architecture Diagram
function LegacyDiagram() {
  return (
    <svg viewBox="0 0 280 200" className="w-full h-auto font-mono">
      {/* Erratic but orthogonal tangled lines representing technical debt */}
      <path d="M 60 100 L 80 100 L 80 47 L 100 47" fill="none" stroke="#EF4444" strokeWidth="1" />
      <path d="M 60 100 L 125 100 L 125 147 L 180 147 L 180 105" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.6" />
      <path d="M 150 47 L 150 20 L 240 20 L 240 140" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.4" />
      <path d="M 145 147 L 145 180 L 240 180 L 240 175" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.5" />
      <path d="M 225 87 L 260 87 L 260 157 L 220 157" fill="none" stroke="#EF4444" strokeWidth="1" strokeDasharray="4 2" />
      <path d="M 125 47 L 125 70 L 180 70 L 180 87" fill="none" stroke="#EF4444" strokeWidth="1" />
      <path d="M 40 120 L 40 180 L 120 180 L 120 165" fill="none" stroke="#EF4444" strokeWidth="1" opacity="0.5" />

      {/* Nodes - Zero Border Radius, Solid Borders */}
      <rect x="20" y="80" width="40" height="40" fill="#2A1015" stroke="#EF4444" strokeWidth="1" />
      <text x="40" y="103" textAnchor="middle" fill="#FCA5A5" fontSize="8" fontWeight="bold">DB</text>
      
      <rect x="100" y="30" width="50" height="35" fill="#2A1015" stroke="#EF4444" strokeWidth="1" />
      <text x="125" y="50" textAnchor="middle" fill="#FCA5A5" fontSize="8">APP</text>
      
      <rect x="180" y="70" width="45" height="35" fill="#2A1015" stroke="#EF4444" strokeWidth="1" />
      <text x="202" y="90" textAnchor="middle" fill="#FCA5A5" fontSize="8">API</text>
      
      <rect x="120" y="130" width="50" height="35" fill="#2A1015" stroke="#EF4444" strokeWidth="1" />
      <text x="145" y="150" textAnchor="middle" fill="#FCA5A5" fontSize="8">UI</text>
      
      <rect x="220" y="140" width="40" height="35" fill="#2A1015" stroke="#EF4444" strokeWidth="1" />
      <text x="240" y="160" textAnchor="middle" fill="#FCA5A5" fontSize="8">EXT</text>

      {/* Hard Failure Indicators */}
      <rect x="65" y="45" width="10" height="10" fill="#EF4444" />
      <text x="70" y="53" textAnchor="middle" fill="#0B1120" fontSize="8" fontWeight="bold">!</text>
      
      <rect x="165" y="25" width="10" height="10" fill="#EF4444" />
      <text x="170" y="33" textAnchor="middle" fill="#0B1120" fontSize="8" fontWeight="bold">!</text>
    </svg>
  );
}

// Strict, Orthogonal Modern Architecture Diagram
function ModernDiagram() {
  return (
    <svg viewBox="0 0 280 200" className="w-full h-auto font-mono">
      <defs>
        <marker id="arrowBlue" markerWidth="4" markerHeight="4" refX="4" refY="2" orient="auto">
          <path d="M0,0 L4,2 L0,4 Z" fill="#0EA5E9" />
        </marker>
      </defs>

      {/* Clean, decoupled orthogonal routing */}
      {/* Gateway to Services */}
      <path d="M 140 65 L 140 85 L 80 85 L 80 100" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowBlue)" />
      <path d="M 140 65 L 140 100" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowBlue)" />
      <path d="M 140 65 L 140 85 L 200 85 L 200 100" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowBlue)" />
      
      {/* Services to Data Layer */}
      <path d="M 80 145 L 80 160 L 100 160 L 100 170" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowBlue)" />
      <path d="M 140 145 L 140 170" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowBlue)" />
      <path d="M 200 145 L 200 160 L 180 160 L 180 170" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowBlue)" />

      {/* API Gateway */}
      <rect x="110" y="35" width="60" height="30" fill="#0B1120" stroke="#0EA5E9" strokeWidth="2" />
      <rect x="110" y="35" width="60" height="8" fill="#0EA5E9" />
      <text x="140" y="42" textAnchor="middle" fill="#0B1120" fontSize="6" fontWeight="bold">GATEWAY</text>
      <text x="140" y="55" textAnchor="middle" fill="#F8FAFC" fontSize="7">API</text>

      {/* Service Layer */}
      <rect x="50" y="100" width="60" height="45" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
      <text x="80" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="8">CATALOG</text>
      <text x="80" y="132" textAnchor="middle" fill="#64748B" fontSize="6">SERVICE</text>

      <rect x="110" y="100" width="60" height="45" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
      <text x="140" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="8">ORDER</text>
      <text x="140" y="132" textAnchor="middle" fill="#64748B" fontSize="6">SERVICE</text>

      <rect x="170" y="100" width="60" height="45" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
      <text x="200" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="8">PAYMENT</text>
      <text x="200" y="132" textAnchor="middle" fill="#64748B" fontSize="6">SERVICE</text>

      {/* Data Layer */}
      <rect x="80" y="170" width="40" height="25" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
      <text x="100" y="186" textAnchor="middle" fill="#C4B5FD" fontSize="8">DB</text>

      <rect x="130" y="170" width="40" height="25" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
      <text x="150" y="186" textAnchor="middle" fill="#C4B5FD" fontSize="8">CACHE</text>

      <rect x="180" y="170" width="40" height="25" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
      <text x="200" y="186" textAnchor="middle" fill="#C4B5FD" fontSize="8">STORE</text>

      {/* Status indicators (Squared off) */}
      <rect x="63" y="108" width="4" height="4" fill="#22C55E" />
      <rect x="123" y="108" width="4" height="4" fill="#22C55E" />
      <rect x="183" y="108" width="4" height="4" fill="#22C55E" />
    </svg>
  );
}

export function Comparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const triggers: ScrollTrigger[] = [];

    // Snappy, rigid entrance replacing the soft slide-up
    const tl = gsap.fromTo(
      containerRef.current,
      { opacity: 0, scale: 0.98 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'power4.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: containerRef.current,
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

  const legacyIssues = [
    'TIGHTLY_COUPLED_SYSTEMS',
    'FRAGILE_DEPLOYMENTS',
    'MANUAL_WORKAROUNDS_REQUIRED',
    'HIGH_MAINTENANCE_BURDEN',
  ];

  const modernBenefits = [
    'DECOUPLED_ARCHITECTURE',
    'ISOLATED_FEATURE_DEV',
    'HIGH_SYSTEM_OBSERVABILITY',
    'DETERMINISTIC_SCALABILITY',
  ];

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-[#0B1120] font-sans">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b border-slate-800 pb-6">
          <h2 className="text-2xl font-semibold text-slate-100 mb-2 uppercase tracking-wide">
            Infrastructure Evolution
          </h2>
          <p className="text-sm text-slate-400 font-mono">
            // Transitioning from monolithic constraints to modular capability
          </p>
        </div>

        {/* High-Density Comparison Grid */}
        <div ref={containerRef} className="grid lg:grid-cols-2 gap-0 border border-slate-800">
          
          {/* Legacy Panel */}
          <div className="relative bg-[#0B1120] p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-800">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-500" />
            
            <h3 className="text-sm font-mono tracking-widest text-red-400 mb-8 uppercase flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500" />
              Legacy_Platform
            </h3>

            <div className="mb-10 p-4 border border-slate-800 bg-[#0B1120]">
              <LegacyDiagram />
            </div>

            <ul className="space-y-0 border-t border-slate-800">
              {legacyIssues.map((issue, index) => (
                <li key={index} className="flex items-center gap-4 text-slate-400 border-b border-slate-800 py-3">
                  <X className="h-4 w-4 text-red-500 flex-shrink-0" strokeWidth={2} />
                  <span className="text-xs font-mono uppercase tracking-wide">{issue}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Modern Panel */}
          <div className="relative bg-[#0B1120] p-8 lg:p-12">
            <div className="absolute top-0 left-0 w-full h-1 bg-sky-500" />
            
            <h3 className="text-sm font-mono tracking-widest text-sky-400 mb-8 uppercase flex items-center gap-3">
              <span className="w-2 h-2 bg-sky-500" />
              Modern_Platform
            </h3>

            <div className="mb-10 p-4 border border-slate-800 bg-[#0B1120]">
              <ModernDiagram />
            </div>

            <ul className="space-y-0 border-t border-slate-800">
              {modernBenefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-4 text-slate-300 border-b border-slate-800 py-3">
                  <Check className="h-4 w-4 text-sky-500 flex-shrink-0" strokeWidth={2} />
                  <span className="text-xs font-mono uppercase tracking-wide">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
