/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beef, 
  Ruler, 
  ChevronRight, 
  RotateCcw, 
  Info, 
  ArrowLeft,
  Scale,
  BadgeCheck,
  ChevronLeft
} from 'lucide-react';
import { cn } from './lib/utils';

type AnimalType = 'cattle' | 'sheep' | 'goat';

interface AnimalConfig {
  id: AnimalType;
  name: string;
  divisor: number;
  icon: React.ReactNode;
  description: string;
}

const ANIMALS: AnimalConfig[] = [
  {
    id: 'cattle',
    name: 'Livestock',
    divisor: 10838, // (Girth² * Length) / 10838 = Weight in kg
    icon: <Beef className="w-8 h-8" />,
    description: 'Perfect for cattle and larger bovine livestock.'
  },
  {
    id: 'sheep',
    name: 'Sheep',
    divisor: 11100, // Approximate for smaller ruminants
    icon: <div className="relative"><Scale className="w-8 h-8" /><div className="absolute -top-1 -right-1 w-3 h-3 bg-farm-clay rounded-full border border-farm-cream" /></div>,
    description: 'Calculated using standard ovine mass estimation.'
  },
  {
    id: 'goat',
    name: 'Goats',
    divisor: 11100,
    icon: <div className="relative"><Scale className="w-8 h-8" /><div className="absolute -bottom-1 -left-1 w-3 h-3 bg-farm-sage rounded-full border border-farm-cream" /></div>,
    description: 'Optimized for goat anatomy and density.'
  }
];

export default function App() {
  const [step, setStep] = useState(1);
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalConfig | null>(null);
  const [girth, setGirth] = useState<string>('');
  const [length, setLength] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  const calculateWeight = () => {
    if (!selectedAnimal || !girth || !length) return;
    const g = parseFloat(girth);
    const l = parseFloat(length);
    if (isNaN(g) || isNaN(l)) return;

    const weight = (g * g * l) / selectedAnimal.divisor;
    setResult(Math.round(weight * 10) / 10);
    setStep(3);
  };

  const reset = () => {
    setStep(1);
    setSelectedAnimal(null);
    setGirth('');
    setLength('');
    setResult(null);
  };

  const handleAnimalSelect = (animal: AnimalConfig) => {
    setSelectedAnimal(animal);
    setStep(2);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-farm-cream text-farm-green font-serif selection:bg-farm-clay selection:text-white flex flex-col relative">
      {/* Header Section - Simplified */}
      <header className="flex flex-col items-center px-6 py-8 md:py-12 border-b border-farm-grain bg-white/30 backdrop-blur-md shrink-0">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight uppercase text-center">
          WANHER<br className="md:hidden" /> FARMS
        </h1>
        <p className="mt-2 font-sans text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-farm-sage font-bold">
          Precision Weight Estimation
        </p>
      </header>

      {/* Top Ad Banner Slot */}
      <div className="w-full bg-farm-grain/5 border-b border-farm-grain flex justify-center py-2">
        <div className="w-full max-w-xl h-12 md:h-16 flex items-center justify-center border border-dashed border-farm-grain rounded-md">
          <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-farm-sage opacity-40">Advertising Space</span>
        </div>
      </div>

      {/* Main Content Area - Centered and Simple */}
      <main className="flex-1 flex flex-col items-center justify-start p-6 md:p-12 overflow-y-auto">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="home"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="text-center space-y-4">
                  <h3 className="text-4xl md:text-5xl leading-tight tracking-tighter italic font-light">
                    Select Animal
                  </h3>
                  <p className="text-farm-sage font-sans text-xs uppercase tracking-widest font-bold">
                    Choose a category to begin
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {ANIMALS.map(animal => (
                    <button 
                      key={animal.id}
                      onClick={() => handleAnimalSelect(animal)}
                      className="group text-left p-8 bg-white border border-farm-grain rounded-2xl hover:border-farm-clay hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                    >
                      <div className="relative z-10 flex items-center justify-between">
                         <div>
                            <h4 className="text-3xl font-medium tracking-tight group-hover:italic transition-all">{animal.name}</h4>
                            <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-farm-sage mt-2 font-bold">{animal.description}</p>
                         </div>
                         <ChevronRight className="w-6 h-6 text-farm-grain group-hover:text-farm-clay group-hover:translate-x-1 transition-all" />
                      </div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-farm-clay/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {(step === 2) && selectedAnimal && (
              <motion.div 
                key="inputs"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="flex justify-between items-center bg-white/50 p-4 rounded-xl border border-farm-grain">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-farm-green text-white rounded-lg">
                      {selectedAnimal.icon}
                    </div>
                    <span className="text-xl font-medium italic">{selectedAnimal.name}</span>
                  </div>
                  <button 
                    onClick={() => setStep(1)} 
                    className="text-[10px] font-sans font-bold uppercase tracking-widest text-farm-clay border-b border-farm-clay pb-0.5 hover:opacity-70 transition-opacity"
                  >
                    Change
                  </button>
                </div>
                
                <div className="space-y-10">
                  <div className="border-b border-farm-green pb-3 group transition-all duration-300">
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-farm-sage mb-2 font-bold group-focus-within:text-farm-clay transition-colors">
                      Heart Girth (cm)
                    </label>
                    <div className="flex justify-between items-end">
                      <input 
                        type="number" 
                        value={girth}
                        onChange={(e) => setGirth(e.target.value)}
                        className="bg-transparent text-5xl md:text-6xl w-full focus:outline-none font-medium tracking-tighter"
                        placeholder="000"
                        autoFocus
                      />
                      <span className="font-sans text-xs font-bold tracking-widest mb-2">CM</span>
                    </div>
                  </div>

                  <div className="border-b border-farm-green pb-3 group transition-all duration-300">
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-farm-sage mb-2 font-bold group-focus-within:text-farm-clay transition-colors">
                      Body Length (cm)
                    </label>
                    <div className="flex justify-between items-end">
                      <input 
                        type="number" 
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                        className="bg-transparent text-5xl md:text-6xl w-full focus:outline-none font-medium tracking-tighter"
                        placeholder="000"
                      />
                      <span className="font-sans text-xs font-bold tracking-widest mb-2">CM</span>
                    </div>
                  </div>

                  <button 
                    onClick={calculateWeight}
                    disabled={!girth || !length}
                    className="w-full bg-farm-clay text-white py-8 rounded-full font-sans uppercase text-[11px] tracking-[0.4em] font-bold shadow-2xl shadow-farm-clay/30 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-20 disabled:grayscale disabled:cursor-not-allowed"
                  >
                    Calculate Weight
                  </button>
                </div>

                <div className="bg-farm-grain/10 p-6 rounded-2xl border border-farm-grain flex gap-4">
                  <Info className="w-5 h-5 text-farm-sage shrink-0" />
                  <p className="text-[11px] leading-relaxed text-farm-sage font-sans font-medium uppercase tracking-wider">
                    Measure girth behind the front legs. Measure length from shoulder point to rump point for most accurate results.
                  </p>
                </div>
              </motion.div>
            )}

            {step === 3 && result && selectedAnimal && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-12 text-center"
              >
                <div className="bg-white p-12 md:p-16 rounded-[48px] border-2 border-farm-clay shadow-2xl space-y-4 relative overflow-hidden">
                  <div className="relative z-10">
                    <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-farm-sage font-bold mb-4">Estimated Mass</p>
                    <div className="flex items-baseline justify-center gap-3">
                      <span className="text-8xl md:text-9xl font-bold tracking-tighter text-farm-green leading-none">{result}</span>
                      <span className="text-3xl italic font-light text-farm-sage">kg</span>
                    </div>
                    <div className="mt-4 inline-block px-4 py-1.5 bg-farm-grain/30 rounded-full font-sans text-[10px] font-bold uppercase tracking-widest text-farm-green">
                      {(result * 2.20462).toFixed(1)} LBs
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-2 bg-farm-clay" />
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-3xl border border-farm-grain">
                      <p className="text-[10px] font-sans uppercase tracking-widest text-farm-sage font-bold mb-1">Heart Girth</p>
                      <p className="text-2xl font-medium italic">{girth}cm</p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-farm-grain">
                      <p className="text-[10px] font-sans uppercase tracking-widest text-farm-sage font-bold mb-1">Body Length</p>
                      <p className="text-2xl font-medium italic">{length}cm</p>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setStep(2)} 
                      className="flex-1 py-6 bg-white border border-farm-green rounded-full font-sans text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-farm-green hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      Modify
                    </button>
                    <button 
                      onClick={reset} 
                      className="flex-1 py-6 bg-farm-green text-white rounded-full font-sans text-[10px] uppercase tracking-[0.3em] font-bold shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-3 h-3" />
                      New Entry
                    </button>
                  </div>
                </div>

                <p className="text-[9px] font-sans text-farm-sage uppercase tracking-[0.2em] font-bold opacity-50 px-12 leading-relaxed">
                  Calculations derived from the Schaeffer relavitity formula. Individual variance may apply.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Ad Slot */}
      <div className="w-full bg-farm-grain/5 border-t border-farm-grain flex justify-center py-4">
        <div className="w-full max-w-xl h-24 md:h-32 flex items-center justify-center border border-dashed border-farm-grain rounded-xl bg-white/20">
          <div className="text-center">
            <span className="block text-[10px] font-sans font-bold uppercase tracking-widest text-farm-sage opacity-40">Section Sponsor</span>
            <div className="mt-2 w-full h-[1px] bg-farm-grain mx-auto w-8" />
          </div>
        </div>
      </div>

      {/* Bottom Branding Bar */}
      <footer className="bg-white px-8 py-4 flex justify-between items-center border-t border-farm-grain shrink-0">
        <div className="flex items-center gap-6">
          <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-farm-sage font-bold opacity-60">
            &copy; 2026 WANHER FARMS
          </p>
        </div>
        <div className="flex gap-1.5 grayscale opacity-30">
           <BadgeCheck className="w-4 h-4" />
        </div>
      </footer>
    </div>
  );

}
