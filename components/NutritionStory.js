'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Activity, Zap, Shield, HeartPulse, Sparkles, Dna } from 'lucide-react'

const nutrients = [
  {
    id: 'carbs',
    name: 'Complex Carbohydrates',
    symbol: 'Cn(H₂O)n',
    formula: 'Low-GI Amylase Complex',
    score: 100,
    unit: '67g / 100g',
    benefit: 'Sustains 6+ hours of slow-release cellular energy without glucose or insulin spikes.',
    icon: Zap,
    color: '#C7A96B'
  },
  {
    id: 'protein',
    name: 'Gluten-Free Bio-Protein',
    symbol: 'NH₂-CHR-COOH',
    formula: 'Lysine & Methionine Chain',
    score: 88,
    unit: '11.6g / 100g',
    benefit: 'Rebuilds lean muscle tissue and supports cellular repair without inflammatory gut response.',
    icon: Dna,
    color: '#D8C3A5'
  },
  {
    id: 'magnesium',
    name: 'Elemental Magnesium',
    symbol: 'Mg²⁺',
    formula: 'Neuromuscular Regulator',
    score: 82,
    unit: '137mg / 100g',
    benefit: 'Relaxes arterial vessel walls, reduces stress hormones, and regulates cardiac rhythm.',
    icon: HeartPulse,
    color: '#E8D4A6'
  },
  {
    id: 'fiber',
    name: 'Prebiotic Dietary Fiber',
    symbol: '(C₆H₁₀O₅)n',
    formula: 'Insoluble Lignin & Hemicellulose',
    score: 72,
    unit: '8.5g / 100g',
    benefit: 'Fuels beneficial gut microbiome flora and accelerates metabolic waste elimination.',
    icon: Activity,
    color: '#B89B5E'
  },
  {
    id: 'iron',
    name: 'Bioavailable Iron',
    symbol: 'Fe²⁺ / Fe³⁺',
    formula: 'Heme-Synergistic Mineral',
    score: 60,
    unit: '8.0mg / 100g',
    benefit: 'Restores red blood cell hemoglobin density and combats chronic fatigue.',
    icon: Shield,
    color: '#A6884C'
  }
]

export default function NutritionStory() {
  const [selectedNutrient, setSelectedNutrient] = useState(nutrients[0])

  return (
    <div className="relative w-full bg-[#1C1814] text-[#FCFBF8] rounded-3xl p-8 sm:p-12 my-8 shadow-2xl overflow-hidden font-sans border border-[#FCFBF8]/10 select-none">
      
      {/* Low Fade Macro Bajra Seed Background Image */}
      <div className="absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-1000">
        <Image
          src="/images/macro_seed_background.jpg"
          alt="Macro Bajra Seed Grain Texture"
          fill
          className="object-cover scale-105"
          sizes="100vw"
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814] via-[#1C1814]/75 to-transparent z-10 pointer-events-none" />

      {/* Content Header */}
      <div className="relative z-20 max-w-2xl mb-12 space-y-3">
        <div className="inline-flex items-center space-x-2 bg-[#C7A96B]/20 border border-[#C7A96B]/30 px-3.5 py-1 rounded-full">
          <Sparkles size={12} className="text-[#C7A96B]" />
          <span className="text-[10px] font-mono tracking-widest text-[#C7A96B] uppercase font-bold">
            05 — Composition & Bio-Availability
          </span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif text-[#FCFBF8] leading-tight">
          A naturally balanced cellular nutrition matrix.
        </h2>
        <p className="text-xs sm:text-sm font-sans text-[#FCFBF8]/70 leading-relaxed font-light">
          Click any nutrient below to inspect its chemical formulation and direct physiological benefit on the human body.
        </p>
      </div>

      {/* Active Featured Nutrient Spotlight Card */}
      <div className="relative z-20 p-6 sm:p-8 rounded-2xl bg-[#2D241D]/90 border border-[#C7A96B]/40 shadow-xl mb-10 backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-md bg-[#C7A96B] text-[#1C1814] font-mono text-xs font-bold">
              {selectedNutrient.symbol}
            </span>
            <span className="text-xs font-mono text-[#C7A96B] uppercase tracking-wider font-bold">
              Formula: {selectedNutrient.formula}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif text-[#FCFBF8] font-bold">
            {selectedNutrient.name}
          </h3>

          {/* Single-line physiological benefit */}
          <div className="p-4 bg-[#1C1814]/80 rounded-xl border border-[#FCFBF8]/10 text-xs sm:text-sm text-[#D8C3A5] font-sans leading-relaxed flex items-start space-x-3">
            <Sparkles size={18} className="text-[#C7A96B] shrink-0 mt-0.5" />
            <span><strong>How it helps your body:</strong> {selectedNutrient.benefit}</span>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-[#1C1814]/60 rounded-xl border border-[#FCFBF8]/5 text-center space-y-2">
          <span className="text-4xl sm:text-5xl font-serif font-bold text-[#C7A96B]">
            {selectedNutrient.score}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#FCFBF8]/60">
            Density Rating / 100
          </span>
          <span className="text-xs font-mono text-[#D8C3A5] font-semibold bg-[#2D241D] px-3 py-1 rounded-full border border-[#C7A96B]/20">
            {selectedNutrient.unit}
          </span>
        </div>
      </div>

      {/* Nutrients Grid Selector */}
      <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {nutrients.map((item) => {
          const isSelected = item.id === selectedNutrient.id
          const ItemIcon = item.icon

          return (
            <div
              key={item.id}
              onClick={() => setSelectedNutrient(item)}
              className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border flex flex-col justify-between space-y-4 ${
                isSelected 
                  ? 'bg-[#C7A96B] text-[#1C1814] border-[#C7A96B] shadow-lg -translate-y-1' 
                  : 'bg-[#2D241D]/70 text-[#FCFBF8] border-[#FCFBF8]/10 hover:border-[#C7A96B]/50 hover:bg-[#2D241D]'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  isSelected ? 'bg-[#1C1814] text-[#C7A96B]' : 'bg-[#1C1814]/60 text-[#C7A96B]'
                }`}>
                  {item.symbol}
                </span>
                <ItemIcon size={16} className={isSelected ? 'text-[#1C1814]' : 'text-[#C7A96B]'} />
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-serif font-bold leading-tight">{item.name}</h4>
                <span className={`text-[10px] font-mono block ${isSelected ? 'text-[#1C1814]/80' : 'text-[#FCFBF8]/50'}`}>
                  {item.unit}
                </span>
              </div>

              {/* Mini Animated Progress Bar */}
              <div className={`w-full rounded-full h-1 overflow-hidden ${isSelected ? 'bg-[#1C1814]/20' : 'bg-[#FCFBF8]/10'}`}>
                <div 
                  className={`h-full rounded-full transition-all duration-700 ${isSelected ? 'bg-[#1C1814]' : 'bg-[#C7A96B]'}`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}
