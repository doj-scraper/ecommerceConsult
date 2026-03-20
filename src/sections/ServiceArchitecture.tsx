import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ServiceArchitecture() {
  return <ComprehensiveArchitectureDiagram />;
}

export function ComprehensiveArchitectureDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Isolate lines for a distinct drawing animation
    const paths = svgRef.current.querySelectorAll('.flow-line');
    const nodes = svgRef.current.querySelectorAll('.system-node');
    const triggers: ScrollTrigger[] = [];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: svgRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      }
    });

    // Sharp, terminal-style boot-up sequence
    tl.fromTo(nodes, 
      { opacity: 0, scale: 0.98 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: 'power4.out', clearProps: "all" }
    ).fromTo(paths,
      { strokeDasharray: "0 1000" },
      { strokeDasharray: "1000 0", duration: 1.2, ease: 'power2.inOut', stagger: 0.1 },
      "-=0.2"
    );

    if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);

    return () => triggers.forEach(trigger => trigger.kill());
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 900 400" className="w-full h-auto font-mono">
      <defs>
        {/* Sharp, angular marker instead of a soft triangle */}
        <marker id="arrowStrict" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#0EA5E9" />
        </marker>
        
        <pattern id="dotGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill="#334155" />
        </pattern>
      </defs>

      {/* Grid Background */}
      <rect width="900" height="400" fill="url(#dotGrid)" className="system-node" />
      <rect width="900" height="400" fill="none" stroke="#1E293B" strokeWidth="1" className="system-node" />

      {/* --- CLIENT LAYER --- */}
      <text x="50" y="30" fill="#94A3B8" fontSize="10" letterSpacing="2">CLIENT_LAYER</text>
      
      <g className="system-node">
        <rect x="50" y="45" width="100" height="50" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="100" y="68" textAnchor="middle" fill="#F8FAFC" fontSize="10">WEB_APP</text>
        <text x="100" y="83" textAnchor="middle" fill="#64748B" fontSize="8">REACT/NEXT</text>
      </g>

      <g className="system-node">
        <rect x="170" y="45" width="100" height="50" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="220" y="68" textAnchor="middle" fill="#F8FAFC" fontSize="10">MOBILE</text>
        <text x="220" y="83" textAnchor="middle" fill="#64748B" fontSize="8">RESPONSIVE</text>
      </g>

      <g className="system-node">
        <rect x="290" y="45" width="100" height="50" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="340" y="68" textAnchor="middle" fill="#F8FAFC" fontSize="10">ADMIN_DASH</text>
        <text x="340" y="83" textAnchor="middle" fill="#64748B" fontSize="8">INTERNAL</text>
      </g>

      {/* API Gateway */}
      <g className="system-node">
        <rect x="450" y="40" width="120" height="60" fill="#0B1120" stroke="#38BDF8" strokeWidth="2" />
        <rect x="450" y="40" width="120" height="15" fill="#38BDF8" />
        <text x="510" y="51" textAnchor="middle" fill="#0B1120" fontSize="9" fontWeight="bold">API_GATEWAY</text>
        <text x="510" y="75" textAnchor="middle" fill="#94A3B8" fontSize="8">AUTH / LIMIT</text>
      </g>

      {/* Orthogonal Connection lines to gateway */}
      <path d="M 150 70 L 450 70" className="flow-line" stroke="#0EA5E9" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />
      <path d="M 270 70 L 450 70" className="flow-line" stroke="#0EA5E9" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />
      <path d="M 390 70 L 450 70" className="flow-line" stroke="#0EA5E9" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />

      {/* --- MICROSERVICES LAYER --- */}
      <text x="50" y="140" fill="#94A3B8" fontSize="10" letterSpacing="2">CORE_SERVICES</text>

      {/* Services with strict rectangular framing */}
      <g className="system-node">
        <rect x="50" y="155" width="130" height="70" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="115" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="10">SVC_CATALOG</text>
        <line x1="55" y1="185" x2="175" y2="185" stroke="#1E293B" strokeWidth="1" />
        <text x="115" y="200" textAnchor="middle" fill="#64748B" fontSize="8">SEARCH/COMPAT</text>
      </g>

      <g className="system-node">
        <rect x="200" y="155" width="130" height="70" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="265" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="10">SVC_PRICING</text>
        <line x1="205" y1="185" x2="325" y2="185" stroke="#1E293B" strokeWidth="1" />
        <text x="265" y="200" textAnchor="middle" fill="#64748B" fontSize="8">TIERS/LOGIC</text>
      </g>

      <g className="system-node">
        <rect x="350" y="155" width="130" height="70" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="415" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="10">SVC_ORDERS</text>
        <line x1="355" y1="185" x2="475" y2="185" stroke="#1E293B" strokeWidth="1" />
        <text x="415" y="200" textAnchor="middle" fill="#64748B" fontSize="8">CART/HISTORY</text>
      </g>

      <g className="system-node">
        <rect x="500" y="155" width="130" height="70" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="565" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="10">SVC_PAYMENT</text>
        <line x1="505" y1="185" x2="625" y2="185" stroke="#1E293B" strokeWidth="1" />
        <text x="565" y="200" textAnchor="middle" fill="#64748B" fontSize="8">INVOICE/LEDGER</text>
      </g>

      <g className="system-node">
        <rect x="650" y="155" width="130" height="70" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="715" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="10">SVC_INVENTORY</text>
        <line x1="655" y1="185" x2="775" y2="185" stroke="#1E293B" strokeWidth="1" />
        <text x="715" y="200" textAnchor="middle" fill="#64748B" fontSize="8">STOCK/ALERTS</text>
      </g>

      <g className="system-node">
        <rect x="800" y="155" width="90" height="70" fill="#0B1120" stroke="#0EA5E9" strokeWidth="1" />
        <text x="845" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="10">SVC_FULFILL</text>
        <line x1="805" y1="185" x2="885" y2="185" stroke="#1E293B" strokeWidth="1" />
        <text x="845" y="200" textAnchor="middle" fill="#64748B" fontSize="8">SHIP/RETURN</text>
      </g>

      {/* Orthogonal routing from Gateway down to services */}
      <path d="M 510 100 L 510 130 L 115 130 L 115 155" className="flow-line" stroke="#1E293B" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />
      <path d="M 510 100 L 510 130 L 265 130 L 265 155" className="flow-line" stroke="#1E293B" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />
      <path d="M 510 100 L 510 130 L 415 130 L 415 155" className="flow-line" stroke="#1E293B" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />
      <path d="M 510 100 L 510 130 L 565 130 L 565 155" className="flow-line" stroke="#1E293B" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />
      <path d="M 510 100 L 510 130 L 715 130 L 715 155" className="flow-line" stroke="#1E293B" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />
      <path d="M 510 100 L 510 130 L 845 130 L 845 155" className="flow-line" stroke="#1E293B" strokeWidth="1" fill="none" markerEnd="url(#arrowStrict)" />

      {/* --- DATA LAYER --- */}
      <text x="50" y="270" fill="#94A3B8" fontSize="10" letterSpacing="2">DATA_INFRASTRUCTURE</text>

      <g className="system-node">
        <rect x="50" y="285" width="100" height="50" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
        <text x="100" y="308" textAnchor="middle" fill="#C4B5FD" fontSize="10">POSTGRES_DB</text>
        <text x="100" y="323" textAnchor="middle" fill="#64748B" fontSize="8">STATE</text>
      </g>

      <g className="system-node">
        <rect x="170" y="285" width="100" height="50" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
        <text x="220" y="308" textAnchor="middle" fill="#C4B5FD" fontSize="10">REDIS_CACHE</text>
        <text x="220" y="323" textAnchor="middle" fill="#64748B" fontSize="8">MEMORY</text>
      </g>

      <g className="system-node">
        <rect x="290" y="285" width="100" height="50" fill="#0B1120" stroke="#8B5CF6" strokeWidth="1" />
        <text x="340" y="308" textAnchor="middle" fill="#C4B5FD" fontSize="10">ELASTIC_IDX</text>
        <text x="340" y="323" textAnchor="middle" fill="#64748B" fontSize="8">SEARCH</text>
      </g>

      {/* Orthogonal routing from Services to DBs */}
      <path d="M 115 225 L 115 255 L 100 255 L 100 285" className="flow-line" stroke="#4C1D95" strokeWidth="1" fill="none" />
      <path d="M 265 225 L 265 255 L 100 255 L 100 285" className="flow-line" stroke="#4C1D95" strokeWidth="1" fill="none" />
      <path d="M 415 225 L 415 260 L 220 260 L 220 285" className="flow-line" stroke="#4C1D95" strokeWidth="1" fill="none" />
      <path d="M 715 225 L 715 255 L 340 255 L 340 285" className="flow-line" stroke="#4C1D95" strokeWidth="1" fill="none" />

    </svg>
  );
}
