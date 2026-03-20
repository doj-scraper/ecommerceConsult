import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail, MessageSquare } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    if (!contentRef.current) return;

    const triggers: ScrollTrigger[] = [];

    // Swapped the soft float for a rigid opacity snap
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
    <section ref={sectionRef} id="contact" className="relative py-24 lg:py-32 font-sans bg-[#0B1120]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div
          ref={contentRef}
          className="relative bg-[#0B1120] border border-slate-800 p-8 lg:p-16 text-center"
        >
          {/* Top-left terminal accent */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-sky-500" />
          {/* Bottom-right terminal accent */}
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-sky-500" />

          <div className="relative z-10">
            <div className="mb-6 inline-block border border-sky-500/30 bg-sky-500/10 px-3 py-1">
              <p className="text-sky-400 font-mono text-xs tracking-widest uppercase">
                ENGAGEMENT_PROTOCOL
              </p>
            </div>

            <h2 className="text-2xl lg:text-3xl font-semibold text-slate-100 mb-6 uppercase tracking-wide">
              Start With a Platform Review
            </h2>
            <p className="text-base text-slate-400 leading-relaxed max-w-2xl mx-auto mb-8 font-mono">
              If your current ordering platform has become difficult to maintain or is beginning 
              to limit how your business operates, a structured review can identify where 
              modernization would create the most value.
            </p>

            <div className="flex justify-center mb-8">
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-sm tracking-widest uppercase px-8 py-6 h-auto rounded-none transition-colors group"
              >
                INITIATE_REVIEW
                <ArrowRight className="ml-3 h-4 w-4 transition-none group-hover:translate-x-1" />
              </Button>
            </div>

            <p className="text-xs font-mono text-slate-500 max-w-xl mx-auto uppercase tracking-widest">
              &gt; Review output identifies targeted improvements vs full rebuild requirements.
            </p>

            {/* Terminal-style Contact Options */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12 pt-8 border-t border-slate-800">
              <a
                href="mailto:hello@platformmodern.com"
                className="flex items-center gap-3 text-slate-500 hover:text-sky-400 transition-none group"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                <span className="text-xs font-mono tracking-widest uppercase">
                  <span className="text-sky-500 opacity-0 group-hover:opacity-100 transition-none mr-2">{'>'}</span>
                  hello@platformmodern.com
                </span>
              </a>
              <span className="hidden sm:block text-slate-800">|</span>
              <div className="flex items-center gap-3 text-slate-500">
                <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                <span className="text-xs font-mono tracking-widest uppercase">Response &lt; 24h</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strict Form Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-[#0B1120] border-slate-800 text-slate-100 max-w-lg rounded-none p-0">
          
          {/* Header block with solid background separation */}
          <DialogHeader className="bg-slate-900 border-b border-slate-800 p-6">
            <DialogTitle className="text-lg font-mono tracking-widest uppercase text-slate-100">
              Request_Review
            </DialogTitle>
            <DialogDescription className="text-xs font-mono tracking-widest uppercase text-slate-500 mt-2">
              Input current platform parameters below.
            </DialogDescription>
          </DialogHeader>

          <form className="space-y-6 p-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  className="bg-transparent border-slate-700 text-slate-100 placeholder:text-slate-600 rounded-none focus-visible:ring-1 focus-visible:ring-sky-500 font-mono text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Company</Label>
                <Input
                  id="company"
                  placeholder="Company name"
                  className="bg-transparent border-slate-700 text-slate-100 placeholder:text-slate-600 rounded-none focus-visible:ring-1 focus-visible:ring-sky-500 font-mono text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                className="bg-transparent border-slate-700 text-slate-100 placeholder:text-slate-600 rounded-none focus-visible:ring-1 focus-visible:ring-sky-500 font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Current_Platform</Label>
              <Input
                id="platform"
                placeholder="e.g., Custom PHP, Magento, Shopify Plus"
                className="bg-transparent border-slate-700 text-slate-100 placeholder:text-slate-600 rounded-none focus-visible:ring-1 focus-visible:ring-sky-500 font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Operational_Friction</Label>
              <Textarea
                id="message"
                placeholder="What issues are you experiencing with your current platform?"
                rows={4}
                className="bg-transparent border-slate-700 text-slate-100 placeholder:text-slate-600 rounded-none focus-visible:ring-1 focus-visible:ring-sky-500 resize-none font-mono text-sm"
              />
            </div>

            <Button
              type="button"
              onClick={() => setIsDialogOpen(false)}
              className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs tracking-widest uppercase py-6 h-auto rounded-none transition-colors"
            >
              EXECUTE_SUBMIT
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
