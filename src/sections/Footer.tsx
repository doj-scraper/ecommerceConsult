const navLinks = [
  { id: '01', label: 'APPROACH', href: '#approach' },
  { id: '02', label: 'MODERNIZATION', href: '#modernization' },
  { id: '03', label: 'DIAGNOSTIC', href: '#diagnostic' },
  { id: '04', label: 'PROCESS', href: '#process' },
  { id: '05', label: 'CONTACT', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800 bg-[#0B1120] font-mono">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 items-start md:items-center">
          
          {/* Logo - Synced with Navigation */}
          <div>
            <a 
              href="#" 
              className="inline-flex text-sm tracking-widest text-slate-100 items-center gap-2"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="text-slate-500">SYS.</span>
              PLATFORM<span className="text-sky-500">_MODERN</span>
            </a>
          </div>

          {/* Strict Grid Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-4 md:justify-center">
            {navLinks.map((link) => (
              <a 
                key={link.id} 
                href={link.href} 
                className="text-xs tracking-widest text-slate-500 hover:text-slate-100 transition-none uppercase flex items-center gap-2 group"
              >
                <span className="text-sky-500 opacity-0 group-hover:opacity-100 transition-none">
                  {'>'}
                </span>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Terminal-Style Copyright / System Status */}
          <div className="flex flex-col md:items-end gap-1 text-[10px] text-slate-600 uppercase tracking-widest">
            <span>SEQUENCE_COMPLETE // {currentYear}</span>
            <span>ALL_RIGHTS_RESERVED</span>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
