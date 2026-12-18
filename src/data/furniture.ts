// প্রতিটি ফার্নিচার আইটেমের TypeScript টাইপ নির্ধারণ করা হলো
export interface FurnitureItem {
                id: string;
                modelType: 'lounge-chair' | 'dining-table' | 'modular-sofa';
                name: string;
                category: 'Living Room' | 'Dining' | 'Lighting & Decor';
                price: number;
                dimensions: string;
                leadTime: string;
                tagline: string;
                description: string;
                imageUrl: string;
                badgeStyle: string;
              }
              
              // 3D ভিউয়ারে ব্যবহারের জন্য ফ্যাব্রিক/টপ মেটেরিয়াল সোয়াচ
              export interface MaterialOption {
                id: string;
                name: string;
                hex: string;
                roughness: number;
              }
              
              // 3D ভিউয়ারে ব্যবহারের জন্য কাঠ/ফ্রেম ফিনিশ সোয়াচ
              export interface FrameFinishOption {
                id: string;
                name: string;
                hex: string;
                metalness: number;
              }
              
              // ৩টি কাস্টমাইজেবল 3D ফার্নিচার মডেল ও প্রোডাক্ট ডেটা
              export const furnitureCatalog: FurnitureItem[] = [
                {
                  id: 'solis-lounge-chair',
                  modelType: 'lounge-chair',
                  name: 'Solis Sculpted Lounge Chair',
                  category: 'Living Room',
                  price: 1490,
                  dimensions: '32" W × 34" D × 30" H',
                  leadTime: 'Ships in 2 Weeks',
                  tagline: 'Hand-turned solid hardwood frame with deep bouclé cushioning',
                  description:
                    'Designed for sunlit reading corners and architectural living spaces, featuring angled joinery and high-resilience Italian upholstery.',
                  imageUrl:
                    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
                  badgeStyle: 'bg-amber-100 text-amber-900 border-amber-300',
                },
                {
                  id: 'monolith-dining-table',
                  modelType: 'dining-table',
                  name: 'Monolith Fluted Dining Table',
                  category: 'Dining',
                  price: 2650,
                  dimensions: '84" W × 40" D × 30" H',
                  leadTime: 'Made to Order • 3 Weeks',
                  tagline: 'Architectural pillar legs with satin-sealed natural timber slab',
                  description:
                    'Seats six to eight comfortably. Built with kiln-dried solid oak or walnut and reinforced hidden steel tension rods for lifetime stability.',
                  imageUrl:
                    'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
                  badgeStyle: 'bg-emerald-100 text-emerald-900 border-emerald-300',
                },
                {
                  id: 'aurelia-modular-sofa',
                  modelType: 'modular-sofa',
                  name: 'Vespera Low-Profile Sofa',
                  category: 'Living Room',
                  price: 3480,
                  dimensions: '96" W × 38" D × 28" H',
                  leadTime: 'White-Glove Delivery',
                  tagline: 'Deep feather-down seat cushions over a recessed plinth base',
                  description:
                    'Clean horizontal proportions tailored for open-plan homes, combining stain-resistant woven linen with solid timber plinth detailing.',
                  imageUrl:
                    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
                  badgeStyle: 'bg-indigo-100 text-indigo-900 border-indigo-300',
                },
              ];
              
              // ডেকোর ও অতিরিক্ত শোরুম কালেকশন কার্ডের ডেটা
              export const decorCollection: {
                id: string;
                title: string;
                category: 'Living Room' | 'Dining' | 'Lighting & Decor';
                price: string;
                material: string;
                imageUrl: string;
              }[] = [
                {
                  id: 'alabaster-pendant',
                  title: 'Halo Alabaster Pendant Light',
                  category: 'Lighting & Decor',
                  price: '$540',
                  material: 'Spanish Alabaster & Brushed Brass',
                  imageUrl:
                    'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
                },
                {
                  id: 'travertine-coffee',
                  title: 'Siena Honed Travertine Table',
                  category: 'Living Room',
                  price: '$1,180',
                  material: 'Vein-Cut Italian Travertine',
                  imageUrl:
                    'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=80',
                },
                {
                  id: 'ceramic-vessel-set',
                  title: 'Kyoto Matte Stoneware Trio',
                  category: 'Lighting & Decor',
                  price: '$220',
                  material: 'Hand-Thrown Terracotta & Glaze',
                  imageUrl:
                    'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80',
                },
              ];
              
              // 3D ভিউয়ারে ফ্যাব্রিক বা টেবিল-টপের রঙ বদলানোর অপশনসমূহ
              export const upholsteryOptions: MaterialOption[] = [
                { id: 'terracotta', name: 'Warm Terracotta', hex: '#C25934', roughness: 0.85 },
                { id: 'emerald', name: 'Deep Emerald', hex: '#0F5E4D', roughness: 0.8 },
                { id: 'oatmeal', name: 'Oatmeal Bouclé', hex: '#E7DEC8', roughness: 0.9 },
                { id: 'midnight', name: 'Midnight Navy', hex: '#1E293B', roughness: 0.78 },
                { id: 'ochre', name: 'Spiced Ochre', hex: '#D97706', roughness: 0.82 },
              ];
              
              // 3D ভিউয়ারে কাঠ বা পায়ার ফিনিশ বদলানোর অপশনসমূহ
              export const woodFinishOptions: FrameFinishOption[] = [
                { id: 'walnut', name: 'American Walnut', hex: '#5C3A21', metalness: 0.08 },
                { id: 'white-oak', name: 'Natural White Oak', hex: '#C69C6D', metalness: 0.05 },
                { id: 'ebonized-ash', name: 'Ebonized Ash', hex: '#232120', metalness: 0.12 },
                { id: 'brushed-brass', name: 'Brushed Brass', hex: '#C99E38', metalness: 0.75 },
              ];