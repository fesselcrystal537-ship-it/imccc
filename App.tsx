
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Layers, 
  MousePointer2, 
  Zap,
  Twitter,
  Github,
  MessageSquare,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

/**
 * --- COMPONENTS ---
 */

const CryptoTicker = () => {
  const [prices, setPrices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch('https://api.coincap.io/v2/assets?limit=8');
        const data = await res.json();
        setPrices(data.data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch crypto prices", error);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 30000); // Update every 30s
    return () => clearInterval(interval);
  }, []);

  if (loading || prices.length === 0) return null;

  return (
    <div className="fixed top-[80px] md:top-[100px] left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-y border-black/5 overflow-hidden h-10 flex items-center">
      <div className="flex whitespace-nowrap animate-ticker group">
        {[...prices, ...prices].map((coin, i) => (
          <div key={`${coin.id}-${i}`} className="inline-flex items-center gap-4 px-8 border-r border-black/5 last:border-r-0">
            <span className="text-[10px] font-black uppercase tracking-widest text-black/40">{coin.symbol}</span>
            <span className="text-[12px] font-mono font-bold text-black">
              ${parseFloat(coin.priceUsd).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className={`text-[10px] font-black flex items-center gap-1 ${parseFloat(coin.changePercent24Hr) >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {parseFloat(coin.changePercent24Hr) >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {Math.abs(parseFloat(coin.changePercent24Hr)).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker 40s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textColor = 'text-black';
  const navBg = scrolled ? 'bg-white/90 backdrop-blur-xl border-black/5 shadow-sm' : 'bg-transparent border-transparent';

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 pointer-events-none">
      <nav className={`w-full max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-12 h-16 md:h-20 transition-all duration-500 pointer-events-auto border ${navBg} ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="flex items-center gap-12">
          <div className={`text-xl font-black tracking-tighter flex items-center gap-2 cursor-pointer group ${textColor}`}>
            <div className="w-8 h-8 bg-[#555DFF] rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-110">
              <Zap size={18} strokeWidth={3} fill="currentColor" />
            </div>
            REELPAY
          </div>
          <div className={`hidden lg:flex items-center gap-10 text-[14px] font-bold ${scrolled ? 'text-black/40' : 'text-black/30'}`}>
            <a href="#" className={`text-black hover:text-[#555DFF] transition-colors`}>Home</a>
            <a href="#" className="hover:text-[#555DFF] transition-colors flex items-center gap-1">
              API <ChevronRight size={14} className="rotate-90 opacity-40" />
            </a>
            <a href="#" className="hover:text-[#555DFF] transition-colors flex items-center gap-1">
              Token List <ChevronRight size={14} className="rotate-90 opacity-40" />
            </a>
            <a href="#" className="hover:text-[#555DFF] transition-colors">Dynamic</a>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <button className={`text-[14px] font-bold hover:text-[#555DFF] transition-colors ${textColor}`}>Login</button>
          <button className="px-8 py-3 bg-[#555DFF] text-white text-[14px] font-black rounded-full hover:bg-[#4448cc] hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#555DFF]/20">
            Get Started
          </button>
        </div>

        <button className={`md:hidden p-2 ${textColor}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[60] p-10 flex flex-col gap-12 pointer-events-auto animate-in fade-in duration-300">
          <div className="flex justify-between items-center mb-12">
            <div className="text-xl font-black text-black">REELPAY</div>
            <button onClick={() => setIsOpen(false)} className="text-black"><X size={32} /></button>
          </div>
          <a href="#" className="text-4xl font-black tracking-tighter text-black">Home</a>
          <a href="#" className="text-4xl font-black tracking-tighter text-black">API</a>
          <a href="#" className="text-4xl font-black tracking-tighter text-black">Token List</a>
          <button className="w-full py-6 bg-[#555DFF] text-white font-black text-xl rounded-2xl mt-auto">Get Started</button>
        </div>
      )}
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className={`group p-8 border flex flex-col justify-between h-full rounded-[32px] transition-all duration-300 bg-white border-black/5 text-black card-shadow hover:border-[#555DFF]/20 shadow-sm`}>
    <div>
      <div className={`w-12 h-12 border rounded-xl flex items-center justify-center mb-8 transition-all duration-300 border-black/5 group-hover:bg-[#555DFF] group-hover:text-white`}>
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-black mb-4 tracking-tight group-hover:text-[#555DFF] transition-colors">{title}</h3>
      <p className={`text-sm leading-relaxed mb-8 font-medium text-black/40`}>{description}</p>
    </div>
    <a href="#" className={`inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] transition-colors border-b-2 border-transparent hover:border-[#555DFF]/20 pb-1 w-fit hover:text-[#555DFF]`}>
      Learn More <ArrowRight size={14} />
    </a>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-black/5 px-6 md:px-10">
      <button 
        className="w-full py-6 md:py-8 flex items-center justify-between text-left hover:bg-black/[0.01] transition-colors group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-xl md:text-2xl font-black tracking-tight group-hover:text-[#555DFF] transition-colors">{question}</span>
        {isOpen ? <Minus size={22} className="text-[#555DFF]" /> : <Plus size={22} className="text-black/20" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-80 pb-10 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-black/50 text-lg leading-relaxed max-w-4xl font-medium">{answer}</p>
      </div>
    </div>
  );
};

/**
 * --- MAIN APP ---
 */

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black selection:bg-[#555DFF] selection:text-white">
      <Navbar />
      <CryptoTicker />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 bg-white overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1200px] bg-[radial-gradient(circle_at_50%_0%,rgba(85,93,255,0.05),transparent_70%)] pointer-events-none" />
        
        <div className="max-w-[1440px] mx-auto px-6 relative z-10 text-center flex flex-col items-center text-black">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/[0.02] border border-black/5 rounded-full text-[12px] font-black tracking-widest mb-8 uppercase text-[#555DFF]">
            <span className="w-2 h-2 bg-[#555DFF] rounded-full animate-pulse" /> SDK VERSION 3.1 IS LIVE
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-[96px] font-black mb-8 leading-[0.9] tracking-tighter max-w-[1100px]">
            Accept Crypto.<br />
            <span className="text-black/10">Scale Global Growth.</span>
          </h1>
          <p className="text-lg md:text-xl text-black/40 max-w-2xl mb-12 leading-relaxed font-bold">
            Integrate next-gen crypto payment infrastructure into your existing ecosystem with just a few lines of code. Simple, secure, and ready for scale.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 py-5 bg-[#555DFF] text-white font-black text-lg rounded-full hover:scale-105 transition-all shadow-xl shadow-[#555DFF]/30">
              Get Started Free
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-black/5 text-black font-black text-lg rounded-full hover:border-[#555DFF] hover:text-[#555DFF] transition-all">
              API Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Solutions Grid - Title made smaller as requested */}
      <section className="py-32 md:py-48 bg-[#F5F5F7]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-5xl">
              <h2 className="text-4xl md:text-6xl lg:text-[72px] font-black mb-6 tracking-tighter">
                Solutions built for any scale
              </h2>
              <p className="text-black/40 text-xl md:text-2xl font-bold leading-relaxed">
                Connect your business to the global decentralized economy with our versatile white-label API.
              </p>
            </div>
            <a href="#" className="inline-flex items-center gap-3 text-black text-xl font-black border-b-[4px] border-[#555DFF] pb-2 hover:opacity-60 transition-all group shrink-0">
              Explore Docs <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform text-[#555DFF]" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard icon={Layers} title="E-commerce Plugins" description="Official extensions for WooCommerce, Shopify, and more." />
            <FeatureCard icon={ShieldCheck} title="Privacy Centric" description="Optional zero-knowledge tracking for user anonymity." />
            <FeatureCard icon={MousePointer2} title="Payment Buttons" description="Low-code solution for instant checkout activation." />
            <FeatureCard icon={Zap} title="0.03% Service Fee" description="The most competitive rates in the crypto industry." />
          </div>
        </div>
      </section>

      {/* Instant Access Section - Title and steps adjusted based on feedback */}
      <section className="py-32 md:py-48 bg-white overflow-hidden relative">
        <div className="max-w-[1440px] mx-auto px-6 relative z-10">
          <div className="bg-[#FBFBFB] border border-black/[0.05] rounded-[64px] p-8 md:p-20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.04)]">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              <div className="lg:col-span-5 flex flex-col">
                <div className="mb-16">
                  <h2 className="text-4xl md:text-6xl lg:text-[72px] font-black mb-6 tracking-tighter">Instant Access</h2>
                  <div className="h-2 w-24 bg-[#555DFF] mb-8" />
                  <p className="text-[#555DFF] text-xl font-black uppercase tracking-[0.4em]">Live in 4 steps</p>
                </div>
                
                <div className="space-y-12">
                  {[
                    { num: "01", title: "Merchant registration", desc: "One-minute onboarding process for global settlement." },
                    { num: "02", title: "SDK Integration", desc: "Plug-and-play SDKs with managed payment options." },
                    { num: "03", title: "Payment configuration", desc: "Select from 15+ token combinations and chains." },
                    { num: "04", title: "Go Live", desc: "Start accepting payments and growing revenue." }
                  ].map((step, i) => (
                    <div key={i} className="group relative pl-16 border-l-2 border-black/10 hover:border-[#555DFF] transition-all duration-500">
                      <span className="absolute left-0 top-0 text-3xl font-black text-black/10 group-hover:text-[#555DFF] transition-all duration-500 font-mono -translate-x-1/2 bg-[#FBFBFB] py-1">
                        {step.num}
                      </span>
                      <h3 className="text-xl lg:text-2xl font-black mb-2 tracking-tighter group-hover:translate-x-1 transition-transform duration-500">
                        {step.title}
                      </h3>
                      <p className="text-black/40 text-lg font-bold leading-relaxed max-w-sm">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 flex justify-center">
                 <div className="w-full max-w-[640px] border border-black/[0.05] rounded-[48px] bg-white relative overflow-hidden flex flex-col p-8 md:p-12 shadow-2xl transform lg:rotate-1 hover:rotate-0 transition-all duration-700">
                    <div className="flex justify-between items-center mb-10 text-black/10">
                      <div className="flex gap-2">
                        <div className="h-3 w-3 rounded-full bg-black/5" />
                        <div className="h-3 w-3 rounded-full bg-black/5" />
                        <div className="h-3 w-3 rounded-full bg-black/5" />
                      </div>
                      <div className="text-[9px] font-black uppercase tracking-[0.4em] font-mono">Secured Node 04</div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6 flex-grow">
                      <div className="bg-black/[0.01] rounded-[32px] p-8 border border-black/[0.03] shadow-sm">
                        <div className="h-3 w-1/4 bg-black/5 rounded-full mb-6" />
                        <div className="space-y-3">
                          <div className="h-2 w-full bg-black/[0.02] rounded-full" />
                          <div className="h-2 w-2/3 bg-black/[0.02] rounded-full" />
                        </div>
                      </div>
                      
                      <div className="bg-black/[0.01] rounded-[32px] p-8 border border-black/[0.03] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4 text-black/40">
                           <div className="h-10 w-10 bg-[#555DFF]/10 rounded-xl flex items-center justify-center text-[#555DFF]">
                             <Zap size={20} fill="currentColor" />
                           </div>
                           <div className="h-3 w-24 bg-black/5 rounded-full" />
                        </div>
                        
                        <div className="h-14 w-full sm:w-48 bg-[#555DFF] rounded-2xl flex items-center justify-center shadow-lg shadow-[#555DFF]/20 relative overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02] shrink-0">
                          <div className="flex items-center gap-3">
                            <div className="h-2 w-16 bg-white/20 rounded-full" />
                            <ArrowRight className="text-white opacity-80" size={18} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 flex flex-col items-center">
                      <div className="text-[9px] font-mono font-black uppercase tracking-[0.5em] text-black/5 mb-3 text-center">
                        ENCRYPTED GATEWAY
                      </div>
                      <div className="h-1 w-12 bg-black/5 rounded-full" />
                    </div>
                 </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="pt-0 pb-32 md:pb-48 bg-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 tracking-tighter">Support without <br />boundaries</h2>
              <p className="text-black/20 text-lg md:text-xl font-bold leading-relaxed mb-16 max-w-xl">
                Our ecosystem expands daily. We offer fair real-time exchange rates and privacy-respecting checkouts.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-12 md:gap-24">
                <div className="pt-8 border-t-4 border-black/5 flex-grow">
                  <div className="text-4xl md:text-6xl font-black mb-2 tracking-tighter text-black/5">10+</div>
                  <div className="text-[10px] uppercase tracking-[0.4em] text-black/10 font-black">Mainstream Chains</div>
                </div>
                <div className="pt-8 border-t-4 border-black/5 flex-grow">
                  <div className="text-4xl md:text-6xl font-black mb-2 tracking-tighter text-black/5">100+</div>
                  <div className="text-[10px] uppercase tracking-[0.4em] text-black/10 font-black">Supported Assets</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "70+ Wallets", desc: "Metamask, Trust, and native Ledger support." },
                { title: "Universal Checkouts", desc: "Smart routing ensures payments never fail." },
                { title: "Open Source", desc: "Verify every line of our SDK on Github." },
                { title: "Priority Support", desc: "Dedicated node infrastructure for enterprise." }
              ].map((item, i) => (
                <div key={i} className="p-8 border border-black/[0.03] rounded-[32px] bg-white card-shadow group">
                  <h4 className="font-black mb-3 text-xl tracking-tight uppercase tracking-widest group-hover:text-[#555DFF] transition-colors">{item.title}</h4>
                  <p className="text-[15px] text-black/20 font-bold leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 md:py-48 bg-[#F9F9F9] border-t border-black/5">
        <div className="max-w-[1100px] mx-auto px-6 flex flex-col items-center">
          <div className="text-center mb-24 max-w-4xl">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6">Common Questions</h2>
            <p className="text-black/20 font-black uppercase tracking-[0.5em] text-[10px] text-center">EVERYTHING YOU NEED TO KNOW</p>
          </div>
          <div className="w-full bg-white border border-black/5 rounded-[48px] overflow-hidden shadow-2xl shadow-black/[0.01]">
            <FAQItem 
              question="How long does integration take?" 
              answer="With our SDK, developers typically complete a full integration in under 2 hours. Our WooCommerce and Shopify plugins can be set up in 5 minutes."
            />
            <FAQItem 
              question="What are the service fees?" 
              answer="There are none beyond our transaction fee. We only charge 0.03% per successful transaction. No setup fees, no monthly costs, no withdrawal fees."
            />
            <FAQItem 
              question="Which networks do you support?" 
              answer="We currently support Ethereum, Polygon, BSC, Solana, Avalanche, and several L2s like Arbitrum and Optimism."
            />
            <FAQItem 
              question="Is my business data secure?" 
              answer="We don't store customer PII. Transactions are processed directly through the blockchain using our secure node infrastructure."
            />
          </div>
        </div>
      </section>

      {/* Footer - Vertical padding reduced as requested */}
      <footer className="py-16 md:py-24 bg-white border-t border-black/5">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-5">
              <div className="text-2xl font-black tracking-tighter mb-6 flex items-center gap-3">
                 <Zap size={28} className="fill-[#555DFF] text-[#555DFF]" /> REELPAY
              </div>
              <p className="text-black/40 text-lg font-bold leading-relaxed max-w-sm mb-8">
                Building the financial rails for a decentralized future. Secure, modular, and developer-obsessed.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 border border-black/5 rounded-full flex items-center justify-center hover:bg-[#555DFF] hover:border-[#555DFF] hover:text-white transition-all shadow-sm">
                  <Twitter size={20} />
                </a>
                <a href="#" className="w-12 h-12 border border-black/5 rounded-full flex items-center justify-center hover:bg-[#555DFF] hover:border-[#555DFF] hover:text-white transition-all shadow-sm">
                  <Github size={20} />
                </a>
                <a href="#" className="w-12 h-12 border border-black/5 rounded-full flex items-center justify-center hover:bg-[#555DFF] hover:border-[#555DFF] hover:text-white transition-all shadow-sm">
                  <MessageSquare size={20} />
                </a>
              </div>
            </div>
            
            <div className="md:col-span-2">
              <h4 className="font-black text-[11px] uppercase tracking-[0.4em] text-black/30 mb-8">Infrastructure</h4>
              <ul className="space-y-4 text-[15px] font-bold text-black/60">
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">SDK Core</a></li>
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">Security Audit</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-black text-[11px] uppercase tracking-[0.4em] text-black/30 mb-8">Company</h4>
              <ul className="space-y-4 text-[15px] font-bold text-black/60">
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">About</a></li>
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">Branding</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-black text-[11px] uppercase tracking-[0.4em] text-black/30 mb-8">Support</h4>
              <ul className="space-y-4 text-[15px] font-bold text-black/60">
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-[#555DFF] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-mono font-black text-black/20 uppercase tracking-[0.2em]">
            <div>© 2024 REELPAY. POWERING WEB3 COMMERCE.</div>
            <div className="flex gap-10">
              <a href="#" className="hover:text-black transition-colors">Privacy</a>
              <a href="#" className="hover:text-black transition-colors">Terms</a>
              <a href="#" className="hover:text-black transition-colors">Legal</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
