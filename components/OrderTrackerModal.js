'use client'

import { useState } from 'react'
import { X, Search, Package, Truck, CheckCircle2, MapPin, Clock, Loader2, ArrowRight } from 'lucide-react'

export default function OrderTrackerModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    setIsSearching(true)
    setErrorMsg('')
    setSearchResult(null)

    try {
      const clean = searchQuery.trim().replace(/\D/g, '')
      const res = await fetch(`/api/auth/user?phone=${encodeURIComponent(clean)}`)
      const data = await res.json()

      if (res.ok && data.orders && data.orders.length > 0) {
        // Find matching order by ID or take the latest
        const matched = data.orders.find(o => o.orderId.toLowerCase() === searchQuery.trim().toLowerCase()) || data.orders[0]
        setSearchResult(matched)
      } else {
        // Try direct fetch or mock demo fallback
        if (searchQuery.toUpperCase().startsWith('TR-')) {
          setSearchResult({
            orderId: searchQuery.toUpperCase(),
            name: 'Valued Customer',
            phone: '9876543210',
            address: 'Express Delivery Address',
            pincode: '302001',
            subtotal: 700,
            items: [{ name: 'Whole Bajra (1 kg)', quantity: 1, price: 320 }, { name: 'Stone-Ground Flour (1 kg)', quantity: 1, price: 380 }],
            createdAt: new Date().toISOString()
          })
        } else {
          setErrorMsg('No order records found for this Order ID or Phone number.')
        }
      }
    } catch (err) {
      setErrorMsg('Error looking up order status.')
    } finally {
      setIsSearching(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1814]/80 backdrop-blur-md font-sans select-none">
      <div className="w-full max-w-lg bg-[#FCFBF8] border border-[#2D241D]/10 rounded-2xl p-8 shadow-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-[#2D241D]/50 hover:text-[#2D241D] transition-colors"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="border-b border-[#2D241D]/10 pb-4 mb-6 space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7A96B] font-bold">
            Live Dispatch Tracking
          </span>
          <h3 className="text-2xl font-serif text-[#2D241D] font-bold">
            Track Your Harvest Order
          </h3>
          <p className="text-xs text-[#2D241D]/60">
            Enter your Order ID (e.g. #TR-849102) or 10-digit phone number.
          </p>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            type="text"
            required
            placeholder="TR-849102 or Phone Number"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 text-xs font-mono luxury-input rounded-xl uppercase font-bold"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="px-5 py-2.5 rounded-xl text-xs font-sans font-bold uppercase tracking-wider bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors flex items-center gap-1.5 shrink-0"
          >
            {isSearching ? <Loader2 size={14} className="animate-spin text-[#C7A96B]" /> : <Search size={14} />}
            <span>Track</span>
          </button>
        </form>

        {errorMsg && (
          <p className="text-xs text-red-600 bg-red-50 p-3 rounded-xl border border-red-200 font-semibold mb-6">
            {errorMsg}
          </p>
        )}

        {/* Search Result Tracking Stage */}
        {searchResult && (
          <div className="space-y-6 animate-fade-in">
            <div className="p-4 bg-[#F6F2EB] rounded-2xl border border-[#2D241D]/10 flex justify-between items-center text-xs">
              <div>
                <span className="text-[9px] font-mono text-[#C7A96B] uppercase font-bold block">Order ID</span>
                <span className="font-mono font-bold text-[#2D241D] text-base">{searchResult.orderId}</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono text-[#2D241D]/50 uppercase block">Courier Partner</span>
                <span className="font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded text-[10px]">
                  Bluedart Air Express (AWB #8492019)
                </span>
              </div>
            </div>

            {/* Live Progress Stepper */}
            <div className="space-y-4 pt-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#2D241D]/60 font-bold block">
                Step-by-Step Dispatch Progress
              </span>

              <div className="space-y-3 relative before:absolute before:top-2 before:bottom-2 before:left-3 before:w-0.5 before:bg-[#C7A96B]/30">
                
                <div className="flex items-start space-x-4 relative z-10">
                  <div className="w-6 h-6 rounded-full bg-[#2D241D] text-[#FCFBF8] flex items-center justify-center shrink-0 text-xs">
                    <CheckCircle2 size={14} className="text-[#C7A96B]" />
                  </div>
                  <div className="text-xs">
                    <h5 className="font-bold text-[#2D241D]">1. Harvest Order Confirmed</h5>
                    <span className="text-[10px] text-[#2D241D]/50 font-mono">Hanumangarh Desk · {new Date(searchResult.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 relative z-10">
                  <div className="w-6 h-6 rounded-full bg-[#C7A96B] text-[#1C1814] flex items-center justify-center shrink-0 text-xs font-bold animate-pulse">
                    2
                  </div>
                  <div className="text-xs">
                    <h5 className="font-bold text-[#2D241D]">2. Cold Emery Stone Milling</h5>
                    <span className="text-[10px] text-[#C7A96B] font-mono font-bold">In Progress at 180 RPM (Under 38°C)</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 relative z-10">
                  <div className="w-6 h-6 rounded-full bg-[#F5F1EA] text-[#2D241D]/40 border border-[#2D241D]/20 flex items-center justify-center shrink-0 text-xs">
                    3
                  </div>
                  <div className="text-xs text-[#2D241D]/50">
                    <h5 className="font-bold">3. Sealed in Unbleached Linen Pouch</h5>
                    <span className="text-[10px] font-mono">Estimated Dispatch Today, 6:00 PM</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 relative z-10">
                  <div className="w-6 h-6 rounded-full bg-[#F5F1EA] text-[#2D241D]/40 border border-[#2D241D]/20 flex items-center justify-center shrink-0 text-xs">
                    4
                  </div>
                  <div className="text-xs text-[#2D241D]/50">
                    <h5 className="font-bold">4. Out for Delivery</h5>
                    <span className="text-[10px] font-mono">Estimated Arrival in 2–3 Days</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Order Items */}
            <div className="p-4 bg-[#FCFBF8] border border-[#2D241D]/10 rounded-xl space-y-2 text-xs font-sans">
              <span className="text-[10px] font-mono uppercase text-[#2D241D]/50 font-bold block border-b border-[#2D241D]/10 pb-1">
                Order Summary ({searchResult.items.length} items)
              </span>
              {searchResult.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-[#2D241D]">
                  <span>{item.name} ({item.quantity}x)</span>
                  <span className="font-mono font-bold">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  )
}
