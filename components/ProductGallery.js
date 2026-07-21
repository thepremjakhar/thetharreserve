'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Heart } from 'lucide-react'

const products = [
  {
    id: 'whole-bajra',
    code: '001',
    name: 'Whole Bajra',
    weight: '1 kg',
    price: 320,
    tagline: 'The grain in its most primal form.',
    detail: 'Density-sorted by hand. Harvested once each winter from dryland fields in Hanumangarh.',
    image: '/images/bajra_product_box.jpg',
    lifestyle: '/images/grain_linen.jpg',
    provenance: 'Hanumangarh · Rajasthan · Harvest #2024',
  },
  {
    id: 'flour',
    code: '002',
    name: 'Stone-Ground Flour',
    weight: '1 kg',
    price: 380,
    tagline: 'Milled slow. Kept alive.',
    detail: 'Cold-ground between natural Emery stones under 38°C to preserve every living enzyme.',
    image: '/images/flour_product_box.jpg',
    lifestyle: '/images/milling_process.jpg',
    provenance: 'Cold Emery Mill · Rajasthan · Small Batch',
  },
  {
    id: 'cookies',
    code: '003',
    name: 'Almond & Jaggery Cookies',
    weight: '220 g',
    price: 460,
    tagline: 'Desert grain. Wild sweetness.',
    detail: 'Slow-baked in small batches with cold-pressed almond oil and unrefined desert jaggery.',
    image: '/images/cookies_product_box.jpg',
    lifestyle: '/images/cookie_bite.jpg',
    provenance: 'Small Batch · Artisan Baked · No Preservatives',
  },
]

export default function ProductGallery({ onAddToCart, wishlist, onToggleWishlist }) {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section id="reserve" className="bg-[#FCFBF8]">

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-lg">
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#C7A96B]">
            The Reserve · Collection
          </span>
          <h2 className="font-serif text-[#1C1814] leading-none" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.02em' }}>
            Three objects.<br />One grain.
          </h2>
        </div>
        <p className="text-sm font-sans text-[#1C1814]/60 max-w-xs leading-relaxed">
          Single-origin. Cold-milled to order.<br />Express dispatched across India in 2–4 days.
        </p>
      </div>

      <hr className="hairline mx-6 lg:mx-12" />

      {/* Product Rows — Aesop-style alternating layout */}
      {products.map((product, idx) => {
        const isSaved = wishlist?.includes(product.id)
        const isHovered = hoveredId === product.id
        const isEven = idx % 2 === 0

        return (
          <div
            key={product.id}
            className="border-b border-[#1C1814]/8"
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 ${isEven ? '' : 'lg:direction-rtl'}`}>

              {/* Image Panel */}
              <div className={`relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden ${!isEven ? 'lg:order-2' : ''}`}>
                {/* Lifestyle image fades in on hover */}
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={`object-cover transition-all duration-1000 ${isHovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <Image
                  src={product.lifestyle}
                  alt={`${product.name} lifestyle`}
                  fill
                  className={`object-cover transition-all duration-1000 absolute inset-0 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />

                {/* Product Code Overlay */}
                <div className="absolute top-6 left-6 z-10">
                  <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-[#FCFBF8]/50 bg-[#1C1814]/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {product.code} · {product.provenance}
                  </span>
                </div>

                {/* Wishlist */}
                <button
                  onClick={() => onToggleWishlist?.(product.id)}
                  className={`absolute top-6 right-6 z-10 p-3 rounded-full backdrop-blur-md border transition-all duration-300 ${
                    isSaved
                      ? 'bg-[#1C1814] border-[#C7A96B] text-[#C7A96B]'
                      : 'bg-[#FCFBF8]/70 border-transparent text-[#1C1814]/50 hover:text-[#1C1814]'
                  }`}
                >
                  <Heart size={16} fill={isSaved ? '#C7A96B' : 'none'} />
                </button>
              </div>

              {/* Content Panel */}
              <div className={`flex flex-col justify-center px-8 lg:px-16 py-14 lg:py-20 space-y-8 bg-[#FCFBF8] ${!isEven ? 'lg:order-1' : ''}`}>

                {/* Number */}
                <span className="text-[80px] lg:text-[120px] font-serif text-[#1C1814]/05 leading-none select-none" style={{ fontSize: 'clamp(5rem, 9vw, 9rem)', color: 'rgba(28,24,20,0.04)' }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="space-y-4 -mt-8">
                  <h3 className="font-serif text-[#1C1814] leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}>
                    {product.name}
                  </h3>
                  <p className="font-serif italic text-[#C7A96B] text-lg">
                    {product.tagline}
                  </p>
                  <p className="text-sm font-sans text-[#1C1814]/65 leading-relaxed max-w-sm">
                    {product.detail}
                  </p>
                </div>

                <hr className="hairline" />

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-mono font-bold text-[#1C1814]">₹{product.price}</span>
                    <span className="text-xs font-mono text-[#1C1814]/40 ml-2">/ {product.weight}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onAddToCart?.(product)}
                      className="btn-primary group"
                    >
                      <span>Acquire</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#1C1814]/35">
                  In Stock · Express Ships 2–4 Days Across India
                </p>

              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
