'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import LuxuryHero from '@/components/LuxuryHero'
import GlobalScroll3DCanvas from '@/components/GlobalScroll3DCanvas'
import ProductGallery from '@/components/ProductGallery'
import ProvenanceTimeline from '@/components/ProvenanceTimeline'
import NutritionStory from '@/components/NutritionStory'
import GrainExploration from '@/components/GrainExploration'
import DesertVideoSection from '@/components/DesertVideoSection'
import MarqueeTicker from '@/components/MarqueeTicker'
import CartDrawer from '@/components/CartDrawer'
import UserProfileDrawer from '@/components/UserProfileDrawer'
import FooterModal from '@/components/FooterModal'
import OrderTrackerModal from '@/components/OrderTrackerModal'
import { ArrowRight, Check, User, Search, Instagram, Menu, X, ChevronDown } from 'lucide-react'
import confetti from 'canvas-confetti'

const productsData = [
  { id: 'whole-bajra', code: '001', name: 'Whole Bajra', weight: '1 kg', price: 320, tagline: 'The grain in its most primal form.', detail: 'Density-sorted by hand. Harvested once each winter.', image: '/images/bajra_product_box.jpg', lifestyle: '/images/grain_linen.jpg', provenance: 'Hanumangarh · Rajasthan · Harvest #2024' },
  { id: 'flour', code: '002', name: 'Stone-Ground Flour', weight: '1 kg', price: 380, tagline: 'Milled slow. Kept alive.', detail: 'Cold-ground between natural Emery stones under 38°C.', image: '/images/flour_product_box.jpg', lifestyle: '/images/milling_process.jpg', provenance: 'Cold Emery Mill · Rajasthan · Small Batch' },
  { id: 'cookies', code: '003', name: 'Almond & Jaggery Cookies', weight: '220 g', price: 460, tagline: 'Desert grain. Wild sweetness.', detail: 'Slow-baked with cold-pressed almond oil and unrefined jaggery.', image: '/images/cookies_product_box.jpg', lifestyle: '/images/cookie_bite.jpg', provenance: 'Small Batch · Artisan Baked · No Preservatives' },
]

export default function Home() {
  const [email, setEmail] = useState('')
  const [formState, setFormState] = useState({ status: 'idle', message: '' })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [isBagOpen, setIsBagOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isTrackerOpen, setIsTrackerOpen] = useState(false)
  const [activeFooterModal, setActiveFooterModal] = useState(null)
  const [toastMessage, setToastMessage] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const savedUser = localStorage.getItem('thar_reserve_user')
    if (savedUser) {
      try { setCurrentUser(JSON.parse(savedUser)) } catch (e) {}
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(''), 3000)
  }

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...prev, { ...product, quantity: 1 }]
    })
    showToast(`${product.name} added to your reserve`)
    setIsBagOpen(true)
  }

  const handleToggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast('Removed from saved items')
        return prev.filter(id => id !== productId)
      }
      showToast('Saved to your collection')
      return [...prev, productId]
    })
  }

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) return setCartItems(prev => prev.filter(item => item.id !== id))
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item))
  }

  const handleRemoveItem = (id) => setCartItems(prev => prev.filter(item => item.id !== id))
  const handleClearCart = () => setCartItems([])

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setFormState({ status: 'submitting', message: '' })
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok) {
        setFormState({ status: 'success', message: 'Welcome to the inner circle.' })
        setEmail('')
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.8 }, colors: ['#C7A96B', '#D8C3A5'] })
      } else {
        setFormState({ status: 'error', message: data.error || 'Something went wrong.' })
      }
    } catch {
      setFormState({ status: 'error', message: 'Something went wrong. Try again.' })
    }
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#1B1A18] relative overflow-x-hidden">

      {/* Ambient WebGL Canvas */}
      <GlobalScroll3DCanvas />

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-[#1C1814] text-[#FCFBF8] px-6 py-3 rounded-full text-[11px] font-mono tracking-wider shadow-2xl flex items-center gap-2 animate-fade-in">
          <Check size={14} className="text-[#C7A96B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ─── NAVIGATION ─────────────────────────────── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#FCFBF8]/95 backdrop-blur-xl border-b border-[#1C1814]/8 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="relative w-52 sm:w-64 h-12 flex-shrink-0">
            <Image
              src={isScrolled ? '/images/logo-transparent.svg' : '/images/logo-dark.svg'}
              alt="The Thar Reserve"
              fill
              className="object-contain object-left transition-all duration-500"
              priority
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-[10px] font-mono tracking-[0.2em] uppercase">
            {[
              { label: 'Terroir', id: 'terroir' },
              { label: 'Stewardship', id: 'stewardship' },
              { label: 'The Craft', id: 'provenance' },
              { label: 'Collection', id: 'reserve' },
              { label: 'Composition', id: 'composition' },
            ].map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`transition-colors hover:text-[#C7A96B] ${isScrolled ? 'text-[#1C1814]/70' : 'text-[#FCFBF8]/70'}`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsTrackerOpen(true)}
              className={`hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full border text-[10px] font-mono tracking-wider uppercase transition-all ${
                isScrolled
                  ? 'border-[#1C1814]/20 text-[#1C1814]/70 hover:bg-[#F0EBE1]'
                  : 'border-[#FCFBF8]/25 text-[#FCFBF8]/60 hover:border-[#FCFBF8]/50'
              }`}
            >
              <Search size={12} />
              <span>Track</span>
            </button>

            <button
              onClick={() => setIsProfileOpen(true)}
              className={`p-2.5 rounded-full border transition-all ${
                currentUser
                  ? 'border-[#C7A96B] bg-[#C7A96B]/20 text-[#1C1814]'
                  : isScrolled
                    ? 'border-[#1C1814]/20 text-[#1C1814]/70 hover:bg-[#F0EBE1]'
                    : 'border-[#FCFBF8]/25 text-[#FCFBF8]/70 hover:border-[#FCFBF8]/50'
              }`}
            >
              <User size={15} />
            </button>

            <button
              onClick={() => setIsBagOpen(true)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-mono tracking-[0.2em] uppercase font-bold transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#1C1814] text-[#FCFBF8] hover:bg-[#C7A96B] hover:text-[#1C1814]'
                  : 'bg-[#FCFBF8] text-[#1C1814] hover:bg-[#C7A96B]'
              }`}
            >
              <span>Reserve Bag</span>
              {totalCartCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#C7A96B] text-[#1C1814] text-[9px] flex items-center justify-center font-bold">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors ${isScrolled ? 'text-[#1C1814]' : 'text-[#FCFBF8]'}`}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FCFBF8] border-t border-[#1C1814]/8 px-6 py-8 space-y-5 animate-fade-in">
            {[
              { label: 'Terroir', id: 'terroir' },
              { label: 'Stewardship', id: 'stewardship' },
              { label: 'The Craft', id: 'provenance' },
              { label: 'Collection', id: 'reserve' },
              { label: 'Composition', id: 'composition' },
              { label: 'Track Order', action: () => { setIsTrackerOpen(true); setMobileMenuOpen(false) } },
              { label: currentUser ? `Account · ${currentUser.name?.split(' ')[0] || 'Member'}` : 'Sign In (OTP)', action: () => { setIsProfileOpen(true); setMobileMenuOpen(false) } },
            ].map(({ label, id, action }) => (
              <button
                key={label}
                onClick={action || (() => scrollTo(id))}
                className="block w-full text-left text-sm font-mono tracking-[0.2em] uppercase text-[#1C1814]/80 hover:text-[#C7A96B] transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ─── 1. HERO ────────────────────────────────── */}
      <LuxuryHero onDiscoverClick={() => scrollTo('terroir')} />

      {/* ─── MARQUEE ────────────────────────────────── */}
      <MarqueeTicker />

      {/* ─── 2. TERROIR ─────────────────────────────── */}
      <section id="terroir" className="py-28 lg:py-40 bg-[#FCFBF8]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Image — takes 7 cols */}
            <div className="lg:col-span-7 relative aspect-[4/3] rounded-2xl overflow-hidden img-zoom-wrap shadow-2xl">
              <Image
                src="/images/desert_dunes.jpg"
                alt="Golden-hour Thar Desert dunes, Rajasthan"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1814]/30 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-[#FCFBF8]/70 bg-[#1C1814]/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  Thar Desert · 28°N · Golden Hour
                </span>
              </div>
            </div>

            {/* Text — 5 cols */}
            <div className="lg:col-span-5 space-y-8">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#C7A96B]">
                01 — Terroir
              </span>

              <h2 className="font-serif text-[#1C1814] leading-none" style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4rem)', letterSpacing: '-0.02em' }}>
                Where scarcity<br />creates purity.
              </h2>

              <p className="text-base font-sans text-[#1C1814]/70 leading-relaxed">
                Thar Reserve Bajra grows in mineral-dense desert sand where rain is measured in weeks, not months. The struggle is the point.
              </p>

              <p className="font-serif italic text-[#C7A96B] text-lg">
                "1% of the water required by commercial white rice."
              </p>

              {/* Proof Stats */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#1C1814]/8">
                {[
                  { stat: '48°C', label: 'Growing heat' },
                  { stat: '1%', label: 'Water vs rice' },
                  { stat: '1×', label: 'Annual harvest' },
                ].map(({ stat, label }) => (
                  <div key={label} className="space-y-1">
                    <span className="block font-serif text-2xl font-medium text-[#1C1814]">{stat}</span>
                    <span className="text-[10px] font-mono tracking-[0.15em] uppercase text-[#1C1814]/45">{label}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                {[
                  'Harvested only once each winter',
                  'Naturally drought-grown — zero irrigation',
                  'Stone-cleaned, never chemically polished',
                  'Traceable to local farming families',
                ].map(proof => (
                  <div key={proof} className="flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-[#C7A96B] flex-shrink-0" />
                    <span className="text-xs font-sans text-[#1C1814]/65">{proof}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. STEWARDSHIP — Full-width editorial spread ── */}
      <section id="stewardship" className="relative overflow-hidden bg-[#F0EBE1]">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">

          {/* Portrait Image — full bleed */}
          <div className="relative aspect-[4/3] lg:aspect-auto img-zoom-wrap">
            <Image
              src="/images/prem_kumar_field.jpg"
              alt="Prem Kumar in Hanumangarh Bajra Fields"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#F0EBE1]/20 lg:to-[#F0EBE1]/60" />
          </div>

          {/* Text Panel */}
          <div className="flex flex-col justify-center px-8 lg:px-16 py-16 lg:py-24 space-y-8">
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#C7A96B]">
              02 — Stewardship
            </span>

            <h2 className="font-serif text-[#1C1814] leading-tight" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}>
              From the Fields<br />of Hanumangarh.
            </h2>

            <div className="space-y-4 text-sm font-sans text-[#1C1814]/70 leading-relaxed">
              <p>
                Prem Kumar's family has farmed these drylands for three generations. What began as subsistence farming became a quiet act of preservation.
              </p>
              <p>
                No chemicals enter the soil. No foreign seed varieties. Just native Rajasthani strains, adapted over centuries to this specific microclimate.
              </p>
            </div>

            <blockquote className="border-l-2 border-[#C7A96B] pl-5 py-1">
              <p className="font-serif italic text-[#1C1814] text-xl leading-relaxed">
                "We measure what we keep<br />by what we refuse to add."
              </p>
            </blockquote>

            <div className="flex items-center gap-4 pt-4 border-t border-[#1C1814]/10">
              <div className="w-10 h-10 rounded-full bg-[#1C1814] text-[#C7A96B] flex items-center justify-center font-serif font-bold">
                PK
              </div>
              <div>
                <span className="block text-sm font-sans font-bold text-[#1C1814]">Prem Kumar</span>
                <span className="text-[10px] font-mono tracking-[0.15em] uppercase text-[#1C1814]/45">Founder · Land Steward · Hanumangarh</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE DARK ───────────────────────────── */}
      <MarqueeTicker dark />

      {/* ─── 4. PROVENANCE TIMELINE ─────────────────── */}
      <ProvenanceTimeline />

      {/* ─── 5. VIDEO SECTION ───────────────────────── */}
      <DesertVideoSection />

      {/* ─── 6. COLLECTION — Luxury Product Objects ──── */}
      <ProductGallery
        onAddToCart={handleAddToCart}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* ─── 7. COMPOSITION ─────────────────────────── */}
      <section id="composition" className="py-16 bg-[#FCFBF8]">
        <div className="max-w-7xl mx-auto px-6">
          <NutritionStory />
        </div>
      </section>

      {/* ─── 8. GRAIN ANATOMY ───────────────────────── */}
      <section className="py-16 bg-[#F0EBE1]">
        <div className="max-w-7xl mx-auto px-6">
          <GrainExploration />
        </div>
      </section>

      {/* ─── 9. MANIFESTO ───────────────────────────── */}
      <section className="relative py-40 bg-[#1C1814] text-[#FCFBF8] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src="/images/macro_grain.jpg" alt="" fill className="object-cover" sizes="100vw" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-10">
          <div className="relative w-56 h-14 mx-auto">
            <Image src="/images/logo-dark.svg" alt="The Thar Reserve" fill className="object-contain" />
          </div>

          <span className="block text-[10px] font-mono tracking-[0.3em] uppercase text-[#C7A96B]">
            Manifesto
          </span>

          <h2 className="font-serif text-[#FCFBF8] font-light leading-relaxed text-balance" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.01em' }}>
            We don't believe every new food is better.<br />
            <em className="text-[#C7A96B]">Sometimes the oldest grains deserve the finest presentation.</em>
          </h2>

          <div className="w-12 h-px bg-[#C7A96B] mx-auto" />

          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#FCFBF8]/40 max-w-xl mx-auto leading-relaxed">
            Thar Reserve is our commitment to Rajasthan's heritage — preserving ancient dryland grain as a modern luxury standard.
          </p>

          <button
            onClick={() => scrollTo('reserve')}
            className="btn-ghost-light mx-auto group"
          >
            <span>Discover The Collection</span>
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* ─── 10. NEWSLETTER ─────────────────────────── */}
      <section id="newsletter" className="py-28 bg-[#FCFBF8] border-t border-[#1C1814]/5">
        <div className="max-w-lg mx-auto px-6 text-center space-y-8">
          <div>
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#C7A96B] block mb-4">
              Field Dispatches
            </span>
            <h2 className="font-serif text-[#1C1814] leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>
              Notes from the<br />Hanumangarh harvest.
            </h2>
          </div>

          <p className="text-sm font-sans text-[#1C1814]/60 leading-relaxed">
            Seasonal dispatches on single-origin farming, stone milling, and small-batch production.
            Follow{' '}
            <a href="https://instagram.com/tharreserveofficial" target="_blank" rel="noopener noreferrer" className="text-[#C7A96B] hover:underline">
              @tharreserveofficial
            </a>
            {' '}on Instagram.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow px-5 py-3.5 text-sm font-sans luxury-input rounded-full"
            />
            <button
              type="submit"
              disabled={formState.status === 'submitting'}
              className="btn-primary flex-shrink-0"
            >
              {formState.status === 'submitting' ? 'Sending…' : 'Subscribe'}
            </button>
          </form>

          {formState.message && (
            <p className={`text-xs font-mono ${formState.status === 'success' ? 'text-[#C7A96B]' : 'text-red-500'}`}>
              {formState.message}
            </p>
          )}
        </div>
      </section>

      {/* ─── FOOTER ─────────────────────────────────── */}
      <footer className="bg-[#1C1814] text-[#FCFBF8]/60 py-16 border-t border-[#FCFBF8]/5">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-[#FCFBF8]/8">

            {/* Brand */}
            <div className="col-span-2 md:col-span-1 space-y-4">
              <div className="relative w-48 h-11">
                <Image src="/images/logo-dark.svg" alt="The Thar Reserve" fill className="object-contain object-left" />
              </div>
              <p className="text-xs font-sans leading-relaxed text-[#FCFBF8]/45">
                Single-origin Bajra from Hanumangarh, Rajasthan. Founded by Prem Kumar.
              </p>
              <a
                href="https://instagram.com/tharreserveofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] font-mono tracking-wider uppercase text-[#C7A96B] hover:underline"
              >
                <Instagram size={12} />
                @tharreserveofficial
              </a>
            </div>

            {/* Explore */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#C7A96B]">Explore</h5>
              <ul className="space-y-2 text-xs font-sans text-[#FCFBF8]/55">
                {[['Collection', 'reserve'], ['Terroir', 'terroir'], ['Stewardship', 'stewardship'], ['Provenance', 'provenance'], ['Composition', 'composition']].map(([label, id]) => (
                  <li key={id}><button onClick={() => scrollTo(id)} className="hover:text-[#FCFBF8] transition-colors">{label}</button></li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#C7A96B]">Company</h5>
              <ul className="space-y-2 text-xs font-sans text-[#FCFBF8]/55">
                <li><button onClick={() => setIsTrackerOpen(true)} className="hover:text-[#C7A96B] transition-colors text-[#C7A96B]">Track Order</button></li>
                {[['FAQs', 'faqs'], ['Contact', 'contact'], ['Journal', 'journal'], ['Delivery Terms', 'terms']].map(([label, modal]) => (
                  <li key={modal}><button onClick={() => setActiveFooterModal(modal)} className="hover:text-[#FCFBF8] transition-colors">{label}</button></li>
                ))}
              </ul>
            </div>

            {/* Admin */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#C7A96B]">Admin Exports</h5>
              <div className="space-y-2">
                {[
                  ['/api/orders/export?format=csv', 'Orders CSV'],
                  ['/api/waitlist/export?format=csv', 'Subscribers CSV'],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2 rounded bg-[#2D241D] hover:bg-[#C7A96B] hover:text-[#1C1814] text-[10px] font-mono uppercase tracking-wider border border-[#FCFBF8]/8 transition-colors"
                  >
                    <span>{label}</span>
                    <span>→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono tracking-wider uppercase text-[#FCFBF8]/30">
            <span>© 2026 Thar Reserve · Hanumangarh, Rajasthan, India</span>
            <span className="text-[#C7A96B]/60">Selected · One harvest at a time</span>
          </div>
        </div>
      </footer>

      {/* ─── OVERLAYS & DRAWERS ──────────────────────── */}
      <CartDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        currentUser={currentUser}
      />
      <UserProfileDrawer
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onUserChange={setCurrentUser}
      />
      <OrderTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
      />
      <FooterModal
        isOpen={!!activeFooterModal}
        modalContent={activeFooterModal}
        onClose={() => setActiveFooterModal(null)}
      />
    </div>
  )
}
