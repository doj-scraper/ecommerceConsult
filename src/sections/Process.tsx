import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  { number: '01', title: 'SYS_ANALYSIS', description: 'Deep dive into current platform architecture, workflows, and pain points.' },
  { number: '02', title: 'ARCH_DESIGN', description: 'Design modern system architecture addressing specific business needs.' },
  { number: '03', title: 'INC_REBUILD', description: 'Develop new components alongside existing systems to minimize disruption.' },
  { number: '04', title: 'DATA_MIGRATE', description: 'Safely transfer data from legacy systems with strict validation.' },
  { number: '05', title: 'DEPLOYMENT', description: 'Launch new systems with telemetry, support, and optimization loops.' },
];

function ProcessDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const lines = svgRef.current.querySelectorAll('.flow-line');
    const nodes = svgRef.current.querySelectorAll('.sys-node');
    const triggers: ScrollTrigger[] = [];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: svgRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      }
    });

    tl.fromTo(nodes,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: 'power4.out' }
    ).fromTo(lines,
      { strokeDasharray: "0 500" },
      { strokeDasharray: "500 0", duration: 1.2, stagger: 0.1, ease: 'power2.inOut' },
      "-=0.2"
    );

    if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
    return () => triggers.forEach(trigger => trigger.kill());
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 400 400" className="w-full h-auto font-mono">
      <defs>
        <pattern id="procGrid" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#1E293B" />
        </pattern>
        <marker id="arrowProc" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#0EA5E9" />
        </marker>
        <marker id="arrowAlert" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#EF4444" />
        </marker>
      </defs>

      <rect width="400" height="400" fill="url(#procGrid)" />
      <rect width="400" height="400" fill="none" stroke="#1E293B" strokeWidth="1" />

      {/* Legacy System */}
      <g className="sys-node">
        <rect x="50" y="40" width="100" height="40" fill="#2A1015" stroke="#EF4444" strokeWidth="1" />
        <text x="100" y="63" textAnchor="middle" fill="#FCA5A5" fontSize="10">LEGACY_SYS</text>
      </g>

      {/* Process Nodes (Vertical Cascade) */}
      <g className="sys-node">
        <rect x="50" y="120" width="100" height="40" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="100" y="143" textAnchor="middle" fill="#F8FAFC" fontSize="9">[01] ANALYSIS</text>
      </g>

      <g className="sys-node">
        <rect x="50" y="200" width="100" height="40" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="100" y="223" textAnchor="middle" fill="#F8FAFC" fontSize="9">[02] DESIGN</text>
      </g>

      <g className="sys-node">
        <rect x="50" y="280" width="100" height="40" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="100" y="303" textAnchor="middle" fill="#F8FAFC" fontSize="9">[03] BUILD</text>
      </g>

      <g className="sys-node">
        <rect x="250" y="280" width="100" height="40" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="300" y="303" textAnchor="middle" fill="#F8FAFC" fontSize="9">[04] MIGRATE</text>
      </g>

      <g className="sys-node">
        <rect x="250" y="200" width="100" height="40" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="300" y="223" textAnchor="middle" fill="#F8FAFC" fontSize="9">[05] DEPLOY</text>
      </g>

      {/* Modern Platform Target */}
      <g className="sys-node">
        <rect x="250" y="120" width="100" height="40" fill="#062135" stroke="#38BDF8" strokeWidth="2" />
        <text x="300" y="143" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">MODERN_ENV</text>
      </g>

      {/* Orthogonal Routing Lines */}
      {/* Legacy to Analysis */}
      <path d="M 100 80 L 100 120" className="flow-line" fill="none" stroke="#EF4444" strokeWidth="1" markerEnd="url(#arrowAlert)" />
      
      {/* Legacy Data Extract to Migrate */}
      <path d="M 150 60 L 200 60 L 200 300 L 250 300" className="flow-line" fill="none" stroke="#EF4444" strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#arrowAlert)" />

      {/* The Cascade */}
      <path d="M 100 160 L 100 200" className="flow-line" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowProc)" />
      <path d="M 100 240 L 100 280" className="flow-line" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowProc)" />
      <path d="M 150 300 L 250 300" className="flow-line" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowProc)" />
      <path d="M 300 280 L 300 240" className="flow-line" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowProc)" />
      <path d="M 300 200 L 300 160" className="flow-line" fill="none" stroke="#0EA5E9" strokeWidth="1" markerEnd="url(#arrowProc)" />

    </svg>
  );
}

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stepsRef.current) return;

    const steps = stepsRef.current.querySelectorAll('.process-step');
    const triggers: ScrollTrigger[] = [];

    steps.forEach((step, index) => {
      const tl = gsap.fromTo(
        step,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: step,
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

  return (
    <section ref={sectionRef} id="process" className="relative py-24 lg:py-32 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-12 border-b border-slate-800 pb-6">
          <h2 className="text-2xl font-semibold text-slate-100 mb-2 uppercase tracking-wide">
            Execution_Protocol
          </h2>
          <p className="text-sm text-slate-400 font-mono">
            // Non-disruptive modernization sequence
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="text-base text-slate-400 leading-relaxed mb-10">
              Modernization is executed via state-driven component replacement. The workflow is structured to map the existing environment, engineer isolated modules, and execute seamless data transfers.
            </p>

            <div ref={stepsRef} className="space-y-0 border-l border-slate-800 ml-3">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="process-step relative pl-8 pb-10 last:pb-0"
                >
                  <div className="absolute left-[-5px] top-1 w-[9px] h-[9px] bg-[#0B1120] border border-sky-500" />
                  
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-xs text-sky-500 font-mono tracking-widest">[{step.number}]</span>
                    <h3 className="font-mono text-sm tracking-widest text-slate-200 uppercase">{step.title}</h3>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative bg-[#0B1120] border border-slate-800 p-6 lg:p-8">
            <ProcessDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
