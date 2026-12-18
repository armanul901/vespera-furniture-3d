import { useMemo, useState, type FormEvent } from 'react';
// স্মুথ অ্যানিমেশনের জন্য framer-motion
import { motion } from 'framer-motion';
// আইকনসমূহ
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
// ফার্নিচার ও ডেকোর ডেটা এবং টাইপগুলো ইমপোর্ট করা হলো
import {
  furnitureCatalog,
  decorCollection,
  type FurnitureItem,
} from '../data/furniture';
// আমাদের ইন্টারেক্টিভ 3D ফার্নিচার স্টুডিও কম্পোনেন্ট
import Furniture3DViewer from '../components/Furniture3DViewer';
// রুম লুকবুক ও ভেরিফায়েড বায়ার রিভিউ কম্পোনেন্ট
import ShowroomStories from '../components/ShowroomStories';

// ক্যাটালগ ফিল্টার ক্যাটাগরি
type CatalogFilter = 'All' | FurnitureItem['category'];

// রুম প্যাকেজ অপশনগুলো
const roomPackages = [
  { id: 'reading-nook', name: 'Cozy Lounge & Accent', basePrice: 2250, items: 'Lounge Chair + Side & Lighting' },
  { id: 'dining-suite', name: 'Architectural Dining Suite', basePrice: 4100, items: 'Fluted Table + 6 Chairs + Pendant' },
  { id: 'full-living', name: 'Complete Living Room Edit', basePrice: 6450, items: 'Low Sofa + Lounge + Travertine Table' },
];

export default function Home() {
  // ক্যাটালগ ফিল্টার স্টেট
  const [selectedCategory, setSelectedCategory] = useState<CatalogFilter>('All');

  // রুম বান্ডেল ক্যালকুলেটর স্টেট
  const [selectedPackageId, setSelectedPackageId] = useState<string>(roomPackages[2].id);
  const [extraPieces, setExtraPieces] = useState<number>(1);

  // ইনকোয়ারি ফর্মের স্টেট
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    city: '',
    selectedPiece: 'Solis Sculpted Lounge Chair',
    customFinishNote: '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const filterCategories: CatalogFilter[] = [
    'All',
    'Living Room',
    'Dining',
    'Lighting & Decor',
  ];

  // ফার্নিচার ও ডেকোর আইটেমগুলো একত্র করে ফিল্টার করা হচ্ছে
  const combinedItems = useMemo(() => {
    const mappedFurniture = furnitureCatalog.map((item) => ({
      id: item.id,
      title: item.name,
      category: item.category,
      priceLabel: `$${item.price.toLocaleString()}`,
      meta: item.dimensions,
      subtitle: item.tagline,
      imageUrl: item.imageUrl,
    }));

    const mappedDecor = decorCollection.map((decor) => ({
      id: decor.id,
      title: decor.title,
      category: decor.category,
      priceLabel: decor.price,
      meta: decor.material,
      subtitle: `Crafted in ${decor.material.toLowerCase()}`,
      imageUrl: decor.imageUrl,
    }));

    const all = [...mappedFurniture, ...mappedDecor];
    if (selectedCategory === 'All') return all;
    return all.filter((entry) => entry.category === selectedCategory);
  }, [selectedCategory]);

  // নির্বাচিত রুম প্যাকেজ ও মোট আনুমানিক মূল্য হিসাব
  const activePackage = useMemo(
    () => roomPackages.find((p) => p.id === selectedPackageId) ?? roomPackages[0],
    [selectedPackageId]
  );
  const bundleTotal = activePackage.basePrice + extraPieces * 320;

  // 3D ভিউয়ার থেকে কোনো কাস্টম ফিনিশ সিলেক্ট করলে ফর্মে স্বয়ংক্রিয়ভাবে যুক্ত হবে
  const handleSelectFrom3D = (
    item: FurnitureItem,
    upholsteryName: string,
    woodFinishName: string
  ) => {
    setFormState((prev) => ({
      ...prev,
      selectedPiece: item.name,
      customFinishNote: `3D Studio Selection: ${upholsteryName} with ${woodFinishName}`,
    }));
  };

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-400 selection:text-stone-950">
      {/* ১. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-br from-amber-950/75 via-stone-950 to-emerald-950/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sculptural Furniture &amp; 3D Finish Studio</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
                Furniture crafted with{' '}
                <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-teal-300 bg-clip-text text-transparent">
                  warm depth
                </span>{' '}
                and 3D clarity.
              </h1>

              <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed">
                Explore solid hardwood pieces, natural stone surfaces, and tactile
                upholstery. Rotate models in 360° and test finishes before ordering.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#studio-3d"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-105 transition shadow-lg"
                >
                  <Box className="w-4 h-4" />
                  <span>Open 3D Viewer</span>
                </a>
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition"
                >
                  <span>Browse Collection</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-white">Solid Joinery</p>
                    <p className="text-xs text-stone-400">Kiln-dried timber</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Truck className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-white">White-Glove</p>
                    <p className="text-xs text-stone-400">In-room placement</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-5 h-5 text-orange-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-white">Free Swatches</p>
                    <p className="text-xs text-stone-400">Fabric &amp; wood kits</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl overflow-hidden bg-stone-900 border border-white/15 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1100&q=85"
                  alt="Vespera Low-Profile Sofa in warm living room"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
                <div className="p-5 bg-gradient-to-r from-stone-900 via-amber-950/40 to-stone-900 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Studio Spotlight
                    </p>
                    <p className="text-base font-bold text-white mt-0.5">
                      Vespera Low-Profile Sofa
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-teal-400/20 text-teal-200 border border-teal-400/40">
                    $3,480
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ২. ইন্টারেক্টিভ ৩ডি ম্যাটেরিয়াল ও ফার্নিচার স্টুডিও */}
      <Furniture3DViewer onSelectForOrder={handleSelectFrom3D} />

      {/* ৩. ক্যাটাগরি ফিল্টারসহ ফার্নিচার ও ডেকোর ক্যাটালগ */}
      <section id="collection" className="py-20 bg-stone-900 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                <Layers className="w-4 h-4" />
                <span>Curated Catalog</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Shop by room &amp; category
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 shadow'
                        : 'bg-white/10 text-stone-200 hover:bg-white/20 border border-white/10'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {combinedItems.map((entry) => (
              <article
                key={entry.id}
                className="group rounded-2xl bg-stone-950/90 border border-white/10 overflow-hidden hover:border-amber-400/60 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-stone-800">
                  <img
                    src={entry.imageUrl}
                    alt={entry.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-stone-950/85 text-amber-300 border border-white/15">
                    {entry.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                        {entry.title}
                      </h3>
                      <span className="text-sm font-extrabold text-teal-300 shrink-0">
                        {entry.priceLabel}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400">{entry.meta}</p>
                    <p className="text-sm text-stone-300 pt-1 leading-relaxed">
                      {entry.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <a
                      href="#studio-3d"
                      className="text-xs font-semibold text-amber-300 hover:underline"
                    >
                      Preview Finishes
                    </a>
                    <a
                      href="#inquiry"
                      onClick={() =>
                        setFormState((prev) => ({ ...prev, selectedPiece: entry.title }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-amber-300 transition"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ৪. রুম বান্ডেল ও এক্সট্রা ডেকোর বাজেট ক্যালকুলেটর */}
      <section
        id="bundles"
        className="py-20 bg-gradient-to-br from-emerald-950/75 via-stone-950 to-indigo-950/75"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 p-6 sm:p-10 shadow-2xl">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-300">
                Room Bundle Planner
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
                Build a coordinated room set
              </h2>
              <p className="text-sm text-stone-300 mt-1.5">
                Combine a room package with extra accent stools, pillows, or lighting.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {roomPackages.map((pkg) => {
                    const active = selectedPackageId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                          active
                            ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-stone-950 border-amber-300 shadow-lg'
                            : 'bg-stone-900/80 text-stone-200 border-white/10 hover:border-amber-400/50'
                        }`}
                      >
                        <p className="text-sm font-bold">{pkg.name}</p>
                        <p
                          className={`text-xs mt-1 ${
                            active ? 'text-stone-900/85 font-medium' : 'text-stone-400'
                          }`}
                        >
                          {pkg.items}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-stone-200">
                      Extra Accent Pieces ($320 each)
                    </span>
                    <span className="font-bold text-amber-300">{extraPieces} pieces</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={6}
                    value={extraPieces}
                    onChange={(e) => setExtraPieces(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-stone-950/80 border border-white/15 p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Estimated Set Total
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  ${bundleTotal.toLocaleString()}
                </p>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Includes <strong className="text-white">{activePackage.name}</strong> plus{' '}
                  <strong className="text-teal-300">{extraPieces}</strong> extra accent
                  piece(s).
                </p>
                <a
                  href="#inquiry"
                  className="w-full py-3 px-4 rounded-xl text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-300 to-teal-300 hover:brightness-105 transition flex items-center justify-center gap-2"
                >
                  <span>Request Bundle Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ৫. নতুন যুক্ত করা রুম লুকবুক ও ভেরিফায়েড বায়ার রিভিউ */}
      <ShowroomStories />

      {/* ৬. সোয়াচ ও কাস্টম অর্ডার ইনকোয়ারি ফর্ম */}
      <section id="inquiry" className="py-20 bg-stone-900 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-stone-950 border border-white/15 p-7 sm:p-10 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <h2 className="text-3xl font-bold text-white">
                Order free swatches or custom build
              </h2>
              <p className="text-sm text-stone-300 mt-2">
                Test real fabric and wood samples in your home lighting before placing an
                order.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-emerald-950/70 border border-emerald-500/40 p-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold text-white">Inquiry Received</h3>
                <p className="text-sm text-emerald-200">
                  Thank you, {formState.fullName}! We noted your interest in{' '}
                  <span className="font-semibold">{formState.selectedPiece}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 rounded-full text-xs font-bold bg-amber-400 text-stone-950 hover:bg-amber-300 transition cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState({ ...formState, fullName: e.target.value })
                      }
                      placeholder="Claire Bennett"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-white/15 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="claire@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-white/15 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                      City / Delivery Region
                    </label>
                    <input
                      type="text"
                      value={formState.city}
                      onChange={(e) =>
                        setFormState({ ...formState, city: e.target.value })
                      }
                      placeholder="Chicago, IL"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-white/15 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                      Selected Piece
                    </label>
                    <input
                      type="text"
                      value={formState.selectedPiece}
                      onChange={(e) =>
                        setFormState({ ...formState, selectedPiece: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-white/15 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                    Finish or Custom Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formState.customFinishNote}
                    onChange={(e) =>
                      setFormState({ ...formState, customFinishNote: e.target.value })
                    }
                    placeholder="Mention preferred fabric swatches, room dimensions, or trade inquiry..."
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-white/15 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-orange-400 to-teal-300 hover:brightness-105 transition shadow-lg cursor-pointer"
                >
                  Send Swatch &amp; Order Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}