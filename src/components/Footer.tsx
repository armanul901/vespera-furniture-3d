import { useState, type FormEvent } from 'react';
// আইকনসমূহ
import { Armchair, ArrowUp, Check, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  // নিউজলেটার ইমেইল ও সাবস্ক্রাইব স্টেট
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  // পেজের একদম উপরে স্মুথ স্ক্রল করে নিয়ে যাওয়ার ফাংশন
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* ১ম কলাম (৪ কলাম): ব্র্যান্ড ও শোরুম পরিচিতি */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-stone-950 flex items-center justify-center shadow">
                <Armchair className="w-5 h-5" />
              </span>
              <span>
                Vespera<span className="text-amber-400">.</span>
              </span>
            </a>

            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              Architectural hardwood furniture, natural stone tables, and bespoke
              upholstery—crafted to order with real-time 3D finish customization.
            </p>

            <div className="space-y-2 pt-1 text-xs text-stone-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>418 Mercer Street, SoHo, New York, NY 10013</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>+1 (212) 555-0194 • Mon–Sat, 10am–6pm EST</span>
              </p>
            </div>
          </div>

          {/* ২য় কলাম (২ কলাম): দ্রুত নেভিগেশন */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#studio-3d" className="hover:text-amber-300 transition-colors">
                  3D Finish Studio
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-amber-300 transition-colors">
                  Furniture Catalog
                </a>
              </li>
              <li>
                <a href="#bundles" className="hover:text-amber-300 transition-colors">
                  Room Bundles
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-amber-300 transition-colors">
                  Free Swatch Kit
                </a>
              </li>
            </ul>
          </div>

          {/* ৩য় কলাম (২ কলাম): ক্লায়েন্ট কেয়ার ও গ্যারান্টি */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>White-Glove Delivery</li>
              <li>10-Year Frame Warranty</li>
              <li>Interior Trade Program</li>
              <li>Care &amp; Wood Guide</li>
            </ul>
          </div>

          {/* ৪র্থ কলাম (৪ কলাম): নিউজলেটার ও লুকবুক */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Seasonal Lookbook &amp; Trade Notes
            </h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              Receive new 3D material releases, limited wood editions, and studio
              lookbooks.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                <Check className="w-4 h-4" />
                <span>You are on the Vespera lookbook list!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 pt-1">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-stone-900 border border-white/15 text-sm text-white placeholder:text-stone-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 hover:brightness-105 transition shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* নিচের কপিরাইট ও Back to Top বাটন */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Vespera Living Studio. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-stone-300 hover:text-amber-300 transition cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}