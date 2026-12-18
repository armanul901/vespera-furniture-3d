import { useState } from 'react';
// Three.js ক্যানভাস ও লাইটিং/কন্ট্রোল কম্পোনেন্ট ইমপোর্ট করা হলো
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  ContactShadows,
  Environment,
  RoundedBox,
} from '@react-three/drei';
// আইকনসমূহ
import { RotateCw, Sparkles, Box, Check, ShoppingBag } from 'lucide-react';
// ডেটা ফাইল থেকে ফার্নিচার ও মেটেরিয়াল অপশন আনা হলো
import {
  furnitureCatalog,
  upholsteryOptions,
  woodFinishOptions,
  type FurnitureItem,
} from '../data/furniture';

// ১. 3D লাউঞ্জ চেয়ার মডেল (RoundedBox ও Cylinder দিয়ে নিখুঁত কাঠামো)
function LoungeChairMesh({
  fabricHex,
  fabricRoughness,
  woodHex,
  woodMetalness,
}: {
  fabricHex: string;
  fabricRoughness: number;
  woodHex: string;
  woodMetalness: number;
}) {
  return (
    <group position={[0, -0.35, 0]}>
      {/* সিট কুশন */}
      <RoundedBox args={[1.5, 0.28, 1.4]} radius={0.1} smoothness={4} position={[0, 0.48, 0.05]} castShadow>
        <meshStandardMaterial color={fabricHex} roughness={fabricRoughness} />
      </RoundedBox>

      {/* পেছনের হেলান দেওয়ার কুশন (সামান্য বাঁকানো) */}
      <RoundedBox
        args={[1.5, 0.95, 0.26]}
        radius={0.1}
        smoothness={4}
        position={[0, 0.98, -0.54]}
        rotation={[-0.18, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color={fabricHex} roughness={fabricRoughness} />
      </RoundedBox>

      {/* বাম ও ডান হাতল (Armrests) */}
      <RoundedBox args={[0.16, 0.52, 1.35]} radius={0.05} position={[-0.82, 0.62, 0]} castShadow>
        <meshStandardMaterial color={woodHex} roughness={0.35} metalness={woodMetalness} />
      </RoundedBox>
      <RoundedBox args={[0.16, 0.52, 1.35]} radius={0.05} position={[0.82, 0.62, 0]} castShadow>
        <meshStandardMaterial color={woodHex} roughness={0.35} metalness={woodMetalness} />
      </RoundedBox>

      {/* নিচের কাঠের ফ্রেম ও ৪টি পায়া */}
      <RoundedBox args={[1.65, 0.12, 1.42]} radius={0.04} position={[0, 0.3, 0]} castShadow>
        <meshStandardMaterial color={woodHex} roughness={0.35} metalness={woodMetalness} />
      </RoundedBox>
      {[
        [-0.72, 0.14, 0.58],
        [0.72, 0.14, 0.58],
        [-0.72, 0.14, -0.58],
        [0.72, 0.14, -0.58],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.055, 0.04, 0.32, 20]} />
          <meshStandardMaterial color={woodHex} roughness={0.35} metalness={woodMetalness} />
        </mesh>
      ))}
    </group>
  );
}

// ২. 3D আর্কিটেকচারাল ডাইনিং টেবিল মডেল
function DiningTableMesh({
  topHex,
  topRoughness,
  baseHex,
  baseMetalness,
}: {
  topHex: string;
  topRoughness: number;
  baseHex: string;
  baseMetalness: number;
}) {
  return (
    <group position={[0, -0.35, 0]}>
      {/* প্রশস্ত টেবিল টপ */}
      <RoundedBox args={[2.7, 0.14, 1.35]} radius={0.05} smoothness={4} position={[0, 0.92, 0]} castShadow>
        <meshStandardMaterial color={topHex} roughness={topRoughness * 0.6} />
      </RoundedBox>

      {/* নিচের সাপোর্ট বিম */}
      <RoundedBox args={[1.9, 0.08, 0.45]} radius={0.03} position={[0, 0.82, 0]} castShadow>
        <meshStandardMaterial color={baseHex} roughness={0.35} metalness={baseMetalness} />
      </RoundedBox>

      {/* দুটি ভাস্কর্যময় পিলার পায়া */}
      <mesh position={[-0.85, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.28, 0.84, 32]} />
        <meshStandardMaterial color={baseHex} roughness={0.35} metalness={baseMetalness} />
      </mesh>
      <mesh position={[0.85, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.28, 0.84, 32]} />
        <meshStandardMaterial color={baseHex} roughness={0.35} metalness={baseMetalness} />
      </mesh>
    </group>
  );
}

// ৩. 3D মডুলার সোফা মডেল
function ModularSofaMesh({
  fabricHex,
  fabricRoughness,
  plinthHex,
  plinthMetalness,
}: {
  fabricHex: string;
  fabricRoughness: number;
  plinthHex: string;
  plinthMetalness: number;
}) {
  return (
    <group position={[0, -0.35, 0]}>
      {/* নিচের কাঠের প্লিন্থ বেস */}
      <RoundedBox args={[2.8, 0.16, 1.25]} radius={0.04} position={[0, 0.12, 0]} castShadow>
        <meshStandardMaterial color={plinthHex} roughness={0.35} metalness={plinthMetalness} />
      </RoundedBox>

      {/* বাম ও ডান সিট কুশন */}
      <RoundedBox args={[1.32, 0.34, 1.2]} radius={0.09} smoothness={4} position={[-0.67, 0.36, 0.04]} castShadow>
        <meshStandardMaterial color={fabricHex} roughness={fabricRoughness} />
      </RoundedBox>
      <RoundedBox args={[1.32, 0.34, 1.2]} radius={0.09} smoothness={4} position={[0.67, 0.36, 0.04]} castShadow>
        <meshStandardMaterial color={fabricHex} roughness={fabricRoughness} />
      </RoundedBox>

      {/* পেছনের ব্যাকরেস্ট ও দুই পাশের চওড়া আর্মরেস্ট */}
      <RoundedBox args={[2.84, 0.62, 0.28]} radius={0.09} smoothness={4} position={[0, 0.68, -0.48]} castShadow>
        <meshStandardMaterial color={fabricHex} roughness={fabricRoughness} />
      </RoundedBox>
      <RoundedBox args={[0.26, 0.48, 1.24]} radius={0.08} position={[-1.34, 0.56, 0.02]} castShadow>
        <meshStandardMaterial color={fabricHex} roughness={fabricRoughness} />
      </RoundedBox>
      <RoundedBox args={[0.26, 0.48, 1.24]} radius={0.08} position={[1.34, 0.56, 0.02]} castShadow>
        <meshStandardMaterial color={fabricHex} roughness={fabricRoughness} />
      </RoundedBox>
    </group>
  );
}

interface Furniture3DViewerProps {
  // সিলেক্ট করা প্রোডাক্ট কার্টে বা ইনকোয়ারিতে পাঠানোর কলব্যাক
  onSelectForOrder?: (item: FurnitureItem, upholstery: string, finish: string) => void;
}

export default function Furniture3DViewer({ onSelectForOrder }: Furniture3DViewerProps) {
  // বর্তমানে কোন ফার্নিচার মডেলটি 3D-তে দেখা যাচ্ছে
  const [selectedItem, setSelectedItem] = useState<FurnitureItem>(furnitureCatalog[0]);
  // নির্বাচিত ফ্যাব্রিক/টপ রঙ
  const [upholstery, setUpholstery] = useState(upholsteryOptions[0]);
  // নির্বাচিত কাঠ/ফ্রেম ফিনিশ
  const [woodFinish, setWoodFinish] = useState(woodFinishOptions[0]);
  // অটো-রোটেশন চালু বা বন্ধ রাখার স্টেট
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  // কনফিগারেশন সেভ হওয়ার ফিডব্যাক ব্যাজ
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  const handleSaveBuild = () => {
    setAddedFeedback(true);
    onSelectForOrder?.(selectedItem, upholstery.name, woodFinish.name);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <section
      id="studio-3d"
      className="py-20 bg-gradient-to-br from-stone-950 via-amber-950/35 to-emerald-950/60 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* সেকশন হেডার */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Box className="w-3.5 h-3.5" />
              <span>Interactive 3D Material Studio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Inspect every angle in{' '}
              <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-teal-300 bg-clip-text text-transparent">
                real-time 3D
              </span>
            </h2>
          </div>

          {/* প্রোডাক্ট মডেল সুইচার বাটন */}
          <div className="flex flex-wrap gap-2">
            {furnitureCatalog.map((item) => {
              const isSelected = selectedItem.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-lg'
                      : 'bg-white/10 text-stone-200 hover:bg-white/20 border border-white/10'
                  }`}
                >
                  {item.name.split(' ')[0]} {item.modelType === 'lounge-chair' ? 'Chair' : item.modelType === 'dining-table' ? 'Table' : 'Sofa'}
                </button>
              );
            })}
          </div>
        </div>

        {/* মূল ৩ডি ক্যানভাস + কাস্টমাইজেশন প্যানেল */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* বাম পাশ (৭ কলাম): Three.js Interactive 3D Canvas */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-gradient-to-b from-stone-900 to-stone-950 border border-white/15 shadow-2xl min-h-[400px] sm:min-h-[490px]">
            {/* উপরের কন্ট্রোল ব্যাজ ও Auto-Rotate বাটন */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
              <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-black/50 backdrop-blur-md border border-white/15 text-stone-200">
                Drag to rotate 360° • Scroll to zoom
              </span>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className={`pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  autoRotate
                    ? 'bg-amber-400/20 border-amber-400/50 text-amber-300'
                    : 'bg-black/50 border-white/15 text-stone-300 hover:bg-white/10'
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
                <span>{autoRotate ? 'Auto-Spin On' : 'Auto-Spin Off'}</span>
              </button>
            </div>

            {/* Three.js ক্যানভাস */}
            <Canvas shadows camera={{ position: [2.8, 1.9, 3.2], fov: 42 }}>
              <ambientLight intensity={0.7} />
              <directionalLight position={[4, 6, 4]} intensity={1.4} castShadow />
              <pointLight position={[-4, 3, -3]} intensity={0.6} color="#fbbf24" />
              <Environment preset="city" />

              {selectedItem.modelType === 'lounge-chair' && (
                <LoungeChairMesh
                  fabricHex={upholstery.hex}
                  fabricRoughness={upholstery.roughness}
                  woodHex={woodFinish.hex}
                  woodMetalness={woodFinish.metalness}
                />
              )}
              {selectedItem.modelType === 'dining-table' && (
                <DiningTableMesh
                  topHex={upholstery.hex}
                  topRoughness={upholstery.roughness}
                  baseHex={woodFinish.hex}
                  baseMetalness={woodFinish.metalness}
                />
              )}
              {selectedItem.modelType === 'modular-sofa' && (
                <ModularSofaMesh
                  fabricHex={upholstery.hex}
                  fabricRoughness={upholstery.roughness}
                  plinthHex={woodFinish.hex}
                  plinthMetalness={woodFinish.metalness}
                />
              )}

              {/* ফার্নিচারের নিচে নরম বাস্তবসম্মত ছায়া */}
              <ContactShadows
                position={[0, -0.36, 0]}
                opacity={0.55}
                scale={7}
                blur={2.2}
                far={3}
              />

              {/* মাউস/টাচ দিয়ে ৩৬০ ডিগ্রি ঘোরানোর কন্ট্রোল */}
              <OrbitControls
                enablePan={false}
                minDistance={2.2}
                maxDistance={5.8}
                maxPolarAngle={Math.PI / 2}
                autoRotate={autoRotate}
                autoRotateSpeed={1.6}
              />
            </Canvas>
          </div>

          {/* ডান পাশ (৫ কলাম): লাইভ ফিনিশ সিলেক্টর ও প্রাইস কার্ড */}
          <div className="lg:col-span-5 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                    {selectedItem.category}
                  </span>
                  <span className="text-xs text-stone-300">{selectedItem.leadTime}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {selectedItem.name}
                </h3>
                <p className="text-2xl font-extrabold text-amber-300 mt-1">
                  ${selectedItem.price.toLocaleString()}
                </p>
                <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              {/* ১. ফ্যাব্রিক / সারফেস কালার সিলেক্টর */}
              <div className="space-y-2.5 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-stone-300">
                    Upholstery / Surface Tone
                  </span>
                  <span className="font-bold text-amber-300">{upholstery.name}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {upholsteryOptions.map((option) => {
                    const active = upholstery.id === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setUpholstery(option)}
                        title={option.name}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-transform cursor-pointer ${
                          active
                            ? 'border-amber-300 scale-110 shadow-md'
                            : 'border-white/30 hover:scale-105'
                        }`}
                        style={{ backgroundColor: option.hex }}
                      >
                        {active && <Check className="w-4 h-4 text-white drop-shadow" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ২. কাঠ / ফ্রেম ফিনিশ সিলেক্টর */}
              <div className="space-y-2.5 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-stone-300">
                    Timber &amp; Base Finish
                  </span>
                  <span className="font-bold text-teal-300">{woodFinish.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {woodFinishOptions.map((finish) => {
                    const active = woodFinish.id === finish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setWoodFinish(finish)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition cursor-pointer ${
                          active
                            ? 'bg-white text-slate-950 border-white shadow'
                            : 'bg-black/30 text-stone-200 border-white/15 hover:border-amber-400/50'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full shrink-0 border border-black/20"
                          style={{ backgroundColor: finish.hex }}
                        />
                        <span className="truncate">{finish.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* নিচের অ্যাকশন বাটন */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <p className="text-xs text-stone-400">
                Dimensions: <strong className="text-stone-200">{selectedItem.dimensions}</strong>
              </p>
              <button
                type="button"
                onClick={handleSaveBuild}
                className="w-full py-3.5 px-5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-teal-300 hover:brightness-105 transition flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Custom Build Added to Inquiry!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Reserve This Custom Finish</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}