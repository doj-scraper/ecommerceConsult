import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';

// Service Architecture Diagram SVG Component
function ServiceArchitectureDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    
    const paths = svgRef.current.querySelectorAll('path, line, circle, rect');
    gsap.fromTo(
      paths,
      { opacity: 0, strokeDashoffset: 200 },
      {
        opacity: 1,
        strokeDashoffset: 0,
        duration: 1.5,
        stagger: 0.05,
        ease: 'power2.out',
        delay: 0.5,
      }
    );
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 300"
      className="w-full h-auto"
      style={{ filter: 'drop-shadow(0 0 20px rgba(56, 189, 248, 0.1))' }}
    >
      {/* Background grid */}
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(56, 189, 248, 0.05)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#grid)" />

      {/* Central Hub */}
      <circle cx="200" cy="150" r="30" fill="none" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="200" cy="150" r="20" fill="rgba(56, 189, 248, 0.1)" stroke="#38BDF8" strokeWidth="1" />
      <text x="200" y="155" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="500">API</text>

      {/* Service Nodes */}
      {/* Catalog Service */}
      <rect x="80" y="60" width="70" height="40" rx="4" fill="rgba(56, 189, 248, 0.05)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="115" y="80" textAnchor="middle" fill="#94A3B8" fontSize="9">Catalog</text>
      <text x="115" y="92" textAnchor="middle" fill="#64748B" fontSize="7">Service</text>
      <line x1="150" y1="80" x2="170" y2="130" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 2" />

      {/* Pricing Service */}
      <rect x="80" y="200" width="70" height="40" rx="4" fill="rgba(56, 189, 248, 0.05)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="115" y="220" textAnchor="middle" fill="#94A3B8" fontSize="9">Pricing</text>
      <text x="115" y="232" textAnchor="middle" fill="#64748B" fontSize="7">Service</text>
      <line x1="150" y1="220" x2="170" y2="170" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 2" />

      {/* Order Service */}
      <rect x="250" y="60" width="70" height="40" rx="4" fill="rgba(56, 189, 248, 0.05)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="285" y="80" textAnchor="middle" fill="#94A3B8" fontSize="9">Order</text>
      <text x="285" y="92" textAnchor="middle" fill="#64748B" fontSize="7">Service</text>
      <line x1="250" y1="80" x2="230" y2="130" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 2" />

      {/* Payment Service */}
      <rect x="250" y="200" width="70" height="40" rx="4" fill="rgba(56, 189, 248, 0.05)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="285" y="220" textAnchor="middle" fill="#94A3B8" fontSize="9">Payment</text>
      <text x="285" y="232" textAnchor="middle" fill="#64748B" fontSize="7">Service</text>
      <line x1="250" y1="220" x2="230" y2="170" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 2" />

      {/* Inventory Service */}
      <rect x="165" y="20" width="70" height="40" rx="4" fill="rgba(56, 189, 248, 0.05)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="200" y="40" textAnchor="middle" fill="#94A3B8" fontSize="9">Inventory</text>
      <text x="200" y="52" textAnchor="middle" fill="#64748B" fontSize="7">Service</text>
      <line x1="200" y1="60" x2="200" y2="120" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 2" />

      {/* Fulfillment Service */}
      <rect x="165" y="240" width="70" height="40" rx="4" fill="rgba(56, 189, 248, 0.05)" stroke="#38BDF8" strokeWidth="1.5" />
      <text x="200" y="260" textAnchor="middle" fill="#94A3B8" fontSize="9">Fulfillment</text>
      <text x="200" y="272" textAnchor="middle" fill="#64748B" fontSize="7">Service</text>
      <line x1="200" y1="240" x2="200" y2="180" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 2" />

      {/* Data Flow Indicators */}
      <circle cx="160" cy="105" r="3" fill="#38BDF8" opacity="0.6" />
      <circle cx="240" cy="105" r="3" fill="#38BDF8" opacity="0.6" />
      <circle cx="160" cy="195" r="3" fill="#38BDF8" opacity="0.6" />
      <circle cx="240" cy="195" r="3" fill="#38BDF8" opacity="0.6" />
      <circle cx="200" cy="90" r="3" fill="#38BDF8" opacity="0.6" />
      <circle cx="200" cy="210" r="3" fill="#38BDF8" opacity="0.6" />
    </svg>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const elements = textRef.current.querySelectorAll('.animate-in');
    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2,
      }
    );
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#0f172a] to-[#0B1120]" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-sky-500/5 to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div ref={textRef} className="space-y-6 lg:space-y-8">
            <p className="animate-in text-sky-400 text-sm font-medium tracking-wider uppercase">
              Modernization for Parts Distributors & Repair Suppliers
            </p>

            <h1 className="animate-in text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-semibold text-slate-100 leading-tight tracking-tight">
              Modern Ordering Platforms for Distribution Businesses Running on Legacy Systems
            </h1>

            <p className="animate-in text-lg text-slate-400 leading-relaxed max-w-xl">
              Replace aging ordering infrastructure with a modern platform designed around catalog logic, 
              pricing workflows, customer accounts, and fulfillment operations.
            </p>

            <div className="animate-in flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                onClick={() => scrollToSection('#contact')}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-medium px-6 py-3 h-auto text-base transition-all duration-300 group"
              >
                Request Platform Review
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection('#modernization')}
                className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-100 px-6 py-3 h-auto text-base transition-all duration-300"
              >
                See How Modernization Works
              </Button>
            </div>
          </div>

          {/* Right Column - Diagram */}
          <div className="relative">
            <div className="relative bg-slate-900/50 border border-slate-800 rounded-xl p-6 lg:p-8 backdrop-blur-sm">
              <ServiceArchitectureDiagram />
            </div>

            {/* Micro Cards */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-500 mb-1">Issue</p>
                <p className="text-xs text-slate-300 font-medium">Legacy platforms create operational drag</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-500 mb-1">Solution</p>
                <p className="text-xs text-slate-300 font-medium">Modern architecture reduces maintenance risk</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-500 mb-1">Approach</p>
                <p className="text-xs text-slate-300 font-medium">Rebuilds can be done incrementally</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-slate-500">
        <span className="text-xs">Scroll to explore</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}
