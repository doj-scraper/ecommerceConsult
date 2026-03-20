import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Strict, Orthogonal Workflow Diagram
function WorkflowDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const lines = svgRef.current.querySelectorAll('.flow-line');
    const nodes = svgRef.current.querySelectorAll('.sys-node');
    const labels = svgRef.current.querySelectorAll('.sys-label');
    const triggers: ScrollTrigger[] = [];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: svgRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      }
    });

    // Mechanical boot-up sequence
    tl.fromTo(nodes,
      { opacity: 0, scale: 0.98 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: 'power4.out', clearProps: 'all' }
    ).fromTo(labels,
      { opacity: 0 },
      { opacity: 1, duration: 0.2, stagger: 0.05 },
      "-=0.2"
    ).fromTo(lines,
      { strokeDasharray: "0 500" },
      { strokeDasharray: "500 0", duration: 1.2, stagger: 0.1, ease: 'power2.inOut' },
      "-=0.2"
    );

    if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
    return () => triggers.forEach(trigger => trigger.kill());
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 500 350" className="w-full h-auto font-mono">
      <defs>
        <pattern id="workGrid" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#1E293B" />
        </pattern>
        <marker id="arrowCyan" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#0EA5E9" />
        </marker>
        <marker id="arrowPurple" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#8B5CF6" />
        </marker>
      </defs>

      {/* Grid Background */}
      <rect width="500" height="350" fill="url(#workGrid)" />
      <rect width="500" height="350" fill="none" stroke="#1E293B" strokeWidth="1" />

      {/* Top label */}
      <text x="250" y="50" textAnchor="middle" fill="#94A3B8" fontSize="10" letterSpacing="2" className="sys-label">BACKEND_OPERATIONS</text>
      <line x1="160" y1="60" x2="340" y2="60" stroke="#1E293B" strokeWidth="1" className="sys-label" />

      {/* Bottom label */}
      <text x="250" y="330" textAnchor="middle" fill="#94A3B8" fontSize="10" letterSpacing="2" className="sys-label">CUSTOMER_WORKFLOW</text>
      <line x1="160" y1="320" x2="340" y2="320" stroke="#1E293B" strokeWidth="1" className="sys-label" />

      {/* --- BACKEND NODES --- */}
      <g className="sys-node">
        <rect x="30" y="145" width="80" height="50" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <rect x="30" y="145" width="80" height="8" fill="#0EA5E9" />
        <text x="70" y="151" textAnchor="middle" fill="#0B1120" fontSize="5" fontWeight="bold">MODULE_01</text>
        <text x="70" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="9">INVENTORY</text>
        <text x="70" y="182" textAnchor="middle" fill="#64748B" fontSize="6">MANAGEMENT</text>
      </g>

      <g className="sys-node">
        <rect x="150" y="145" width="80" height="50" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <rect x="150" y="145" width="80" height="8" fill="#0EA5E9" />
        <text x="190" y="151" textAnchor="middle" fill="#0B1120" fontSize="5" fontWeight="bold">MODULE_02</text>
        <text x="190" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="9">CATALOG</text>
        <text x="190" y="182" textAnchor="middle" fill="#64748B" fontSize="6">SEARCH/IDX</text>
      </g>

      <g className="sys-node">
        <rect x="270" y="145" width="80" height="50" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <rect x="270" y="145" width="80" height="8" fill="#0EA5E9" />
        <text x="310" y="151" textAnchor="middle" fill="#0B1120" fontSize="5" fontWeight="bold">MODULE_03</text>
        <text x="310" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="9">DEVICE</text>
        <text x="310" y="182" textAnchor="middle" fill="#64748B" fontSize="6">COMPATIBILITY</text>
      </g>

      <g className="sys-node">
        <rect x="390" y="145" width="80" height="50" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <rect x="390" y="145" width="80" height="8" fill="#0EA5E9" />
        <text x="430" y="151" textAnchor="middle" fill="#0B1120" fontSize="5" fontWeight="bold">MODULE_04</text>
        <text x="430" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="9">PRICING</text>
        <text x="430" y="182" textAnchor="middle" fill="#64748B" fontSize="6">TIERS/LOGIC</text>
      </g>

      {/* Backend Flow Lines */}
      <path d="M 110 170 L 145 170" className="flow-line" stroke="#0EA5E9" strokeWidth="1" fill="none" markerEnd="url(#arrowCyan)" />
      <path d="M 230 170 L 265 170" className="flow-line" stroke="#0EA5E9" strokeWidth="1" fill="none" markerEnd="url(#arrowCyan)" />
      <path d="M 350 170 L 385 170" className="flow-line" stroke="#0EA5E9" strokeWidth="1" fill="none" markerEnd="url(#arrowCyan)" />

      {/* --- CUSTOMER WORKFLOW NODES --- */}
      <g className="sys-node">
        <rect x="30" y="240" width="100" height="45" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
        <text x="80" y="260" textAnchor="middle" fill="#C4B5FD" fontSize="9">CUSTOMER_UI</text>
        <text x="80" y="274" textAnchor="middle" fill="#64748B" fontSize="6">ACCOUNT PORTAL</text>
      </g>

      <g className="sys-node">
        <rect x="160" y="240" width="100" height="45" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
        <text x="210" y="260" textAnchor="middle" fill="#C4B5FD" fontSize="9">ORDER_ENGINE</text>
        <text x="210" y="274" textAnchor="middle" fill="#64748B" fontSize="6">PROCESSING</text>
      </g>

      <g className="sys-node">
        <rect x="290" y="240" width="100" height="45" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
        <text x="340" y="260" textAnchor="middle" fill="#C4B5FD" fontSize="9">PAYMENT_GATE</text>
        <text x="340" y="274" textAnchor="middle" fill="#64748B" fontSize="6">INVOICING/AUTH</text>
      </g>

      <g className="sys-node">
        <rect x="420" y="240" width="60" height="45" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
        <text x="450" y="260" textAnchor="middle" fill="#C4B5FD" fontSize="9">FULFILL</text>
        <text x="450" y="274" textAnchor="middle" fill="#64748B" fontSize="6">ROUTING</text>
      </g>

      {/* Customer Flow Lines */}
      <path d="M 130 262 L 155 262" className="flow-line" stroke="#8B5CF6" strokeWidth="1" fill="none" markerEnd="url(#arrowPurple)" />
      <path d="M 260 262 L 285 262" className="flow-line" stroke="#8B5CF6" strokeWidth="1" fill="none" markerEnd="url(#arrowPurple)" />
      <path d="M 390 262 L 415 262" className="flow-line" stroke="#8B5CF6" strokeWidth="1" fill="none" markerEnd="url(#arrowPurple)" />

      {/* Vertical connectors (Bridging frontend/backend) */}
      <path d="M 70 195 L 70 235" className="flow-line" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <path d="M 190 195 L 190 235" className="flow-line" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <path d="M 310 195 L 310 235" className="flow-line" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <path d="M 430 195 L 430 235" className="flow-line" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" fill="none" />

    </svg>
  );
}

export function Workflow() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const triggers: ScrollTrigger[] = [];

    // Snappy, rigid entrance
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

    return () => triggers.forEach(trigger => trigger.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      id="modernization"
      className="relative py-24 lg:py-32 font-sans bg-[#0B1120] border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={contentRef}>
        
        <div className="mb-12 border-b border-slate-800 pb-6">
          <h2 className="text-2xl font-semibold text-slate-100 mb-2 uppercase tracking-wide">
            Workflow_Topology
          </h2>
          <p className="text-sm text-slate-400 font-mono">
            // Abstracting business logic into isolated services
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-0 border border-slate-800">
          
          {/* Left Column - Text */}
          <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#0B1120]">
            <h3 className="text-sm font-mono tracking-widest text-sky-400 mb-8 uppercase flex items-center gap-3">
              <span className="w-2 h-2 bg-sky-500" />
              Operational_Complexity
            </h3>
            
            <p className="text-sm text-slate-300 leading-relaxed font-mono mb-6">
              These are not simple ecommerce sites. They support structured workflows across inventory, 
              catalog search, compatibility logic, customer accounts, ordering, payment, fulfillment, and returns.
            </p>
            
            <p className="text-sm text-slate-500 leading-relaxed font-mono mb-8">
              Over the years, these systems accumulate thousands of small operational rules. 
              This is why companies hesitate to modernize—the business logic behind the platform 
              is critical to daily operations.
            </p>
            
            <div className="pt-6 border-t border-slate-800">
              <p className="text-xs text-sky-500 font-mono uppercase tracking-widest leading-relaxed">
                &gt; Most platforms in this market differ in appearance, but share highly similar backend workflows.
              </p>
            </div>
          </div>

          {/* Right Column - Diagram */}
          <div className="relative p-6 lg:p-8 bg-slate-900/30 flex items-center justify-center">
            <WorkflowDiagram />
          </div>
        </div>
        
      </div>
    </section>
  );
}
