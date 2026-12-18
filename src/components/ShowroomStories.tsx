import { useState } from 'react';
// আইকনসমূহ
import { Sparkles, Star, Eye, CheckCircle2 } from 'lucide-react';

// রুম লুকবুক ডেটা কাঠামো
interface RoomLook {
  id: string;
  roomTitle: string;
  city: string;
  featuredProduct: string;
  finishUsed: string;
  price: string;
  imageUrl: string;
}

const roomLooks: RoomLook[] = [
  {
    id: 'soho-loft',
    roomTitle: 'Sunlit SoHo Loft Lounge',
    city: 'New York, NY',
    featuredProduct: 'Vespera Low-Profile Sofa',
    finishUsed: 'Oatmeal Bouclé • American Walnut',
    price: '$3,480',
    imageUrl:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'austin-dining',
    roomTitle: 'Warm Terracotta Dining Room',
    city: 'Austin, TX',
    featuredProduct: 'Monolith Fluted Dining Table',
    finishUsed: 'Warm Terracotta • Natural White Oak',
    price: '$2,650',
    imageUrl:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'seattle-study',
    roomTitle: 'Quiet Corner Reading Nook',
    city: 'Seattle, WA',
    featuredProduct: 'Solis Sculpted Lounge Chair',
    finishUsed: 'Deep Emerald • Brushed Brass',
    price: '$1,490',
    imageUrl:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
  },
];

// কাস্টমার রিভিউ ডেটা
const buyerReviews = [
  {
    id: 'rev-1',
    name: 'Hannah Brooks',
    location: 'Brooklyn, NY',
    item: 'Solis Sculpted Lounge Chair',
    quote:
      'Being able to rotate the chair in 3D and compare walnut vs. oak made ordering online effortless. The joinery feels heirloom-grade.',
  },
  {
    id: 'rev-2',
    name: 'David Morales',
    location: 'Austin, TX',
    item: 'Monolith Fluted Dining Table',
    quote:
      'Free swatches arrived in three days, and the final table matched our dining lighting down to the grain. Worth every dollar.',
  },
  {
    id: 'rev-3',
    name: 'Elena Lindqvist',
    location: 'Chicago, IL',
    item: 'Vespera Low-Profile Sofa',
    quote:
      'The white-glove crew assembled everything in twenty minutes and took all packaging away. Easily the centerpiece of our living room.',
  },
];

export default function ShowroomStories() {
  // কোন রুম লুকবুক কার্ডে ট্যাগ/ডিটেইল খোলা আছে তা রাখার স্টেট
  const [activeLookId, setActiveLookId] = useState<string>(roomLooks[0].id);

  return (
    <section className="py-20 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* অংশ ১: ইন্টারেক্টিভ "Shop The Room" লুকবুক */}
        <div>
          <div className="max-w-2xl mb-10 space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-400/15 border border-teal-400/35 text-teal-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Styled Client Spaces</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              See how Vespera lives in real homes
            </h2>
            <p className="text-sm sm:text-base text-stone-300">
              Click any room card below to inspect the exact finish combination used by
              our interior clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {roomLooks.map((look) => {
              const isSelected = activeLookId === look.id;
              return (
                <div
                  key={look.id}
                  onClick={() => setActiveLookId(look.id)}
                  className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.18)]'
                      : 'border-white/15 hover:border-white/35'
                  }`}
                >
                  <div className="relative h-80 overflow-hidden bg-stone-800">
                    <img
                      src={look.imageUrl}
                      alt={look.roomTitle}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-transparent" />

                    {/* উপরের ডানদিকে ট্যাগ ব্যাজ */}
                    <span
                      className={`absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border ${
                        isSelected
                          ? 'bg-amber-400 text-stone-950 border-amber-300'
                          : 'bg-black/60 text-white border-white/20'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{isSelected ? 'Selected Spec' : 'Tap to Inspect'}</span>
                    </span>

                    {/* ছবির নিচে প্রোডাক্ট ও ফিনিশ বিবরণ */}
                    <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                      <p className="text-xs font-semibold text-amber-300">{look.city}</p>
                      <h3 className="text-lg font-bold text-white">{look.roomTitle}</h3>

                      {isSelected && (
                        <div className="mt-2 p-3 rounded-2xl bg-black/75 backdrop-blur-md border border-amber-400/40 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-white">
                              {look.featuredProduct}
                            </span>
                            <span className="font-extrabold text-teal-300">
                              {look.price}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-300">{look.finishUsed}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* অংশ ২: ভেরিফায়েড বায়ার রিভিউ */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">
            Rated 4.9/5 by homeowners &amp; interior stylists
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {buyerReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-stone-200 leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-white">{review.name}</p>
                    <p className="text-xs text-stone-400">
                      {review.item} • {review.location}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-300 bg-teal-400/10 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}