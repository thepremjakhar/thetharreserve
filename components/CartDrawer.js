'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { X, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Loader2, UserCheck, QrCode, CreditCard, Landmark, Truck, Mail, Phone, MapPin } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currentUser
}) {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState('address') // 'address' | 'payment'
  const [checkoutForm, setCheckoutForm] = useState({ name: '', phone: '', email: '', address: '', pincode: '' })
  const [paymentMethod, setPaymentMethod] = useState('upi') // 'upi' | 'card' | 'netbanking' | 'cod'
  const [cardForm, setCardForm] = useState({ number: '', expiry: '', cvv: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  // Auto-fill checkout form if user is logged in
  useEffect(() => {
    if (currentUser) {
      setCheckoutForm({
        name: currentUser.name || '',
        phone: currentUser.phone || '',
        email: currentUser.email || '',
        address: currentUser.address || '',
        pincode: currentUser.pincode || ''
      })
    }
  }, [currentUser])

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const upiId = '9680131232@ybl'
  const upiUrl = `upi://pay?pa=${upiId}&pn=Thar%20Reserve&am=${subtotal}&cu=INR&tn=Order%20Reservation`
  const qrCodeImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiUrl)}`

  const handleProceedToPayment = (e) => {
    e.preventDefault()
    if (!checkoutForm.name || (!checkoutForm.phone && !checkoutForm.email) || !checkoutForm.address) {
      setErrorMessage('Please provide your name, contact phone or email, and delivery address.')
      return
    }
    setErrorMessage('')
    setCheckoutStep('payment')
  }

  const handleFinalOrderSubmit = async () => {
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: checkoutForm.name,
          phone: checkoutForm.phone,
          email: checkoutForm.email,
          address: checkoutForm.address,
          pincode: checkoutForm.pincode,
          items: cartItems,
          subtotal,
          paymentMethod,
          upiId: paymentMethod === 'upi' ? upiId : null
        })
      })

      const data = await res.json()
      if (res.ok) {
        setConfirmedOrder(data.order)
        confetti({
          particleCount: 180,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#C7A96B', '#D8C3A5', '#2D241D']
        })
      } else {
        setErrorMessage(data.error || 'Failed to record payment order. Please try again.')
      }
    } catch (err) {
      console.error(err)
      setErrorMessage('Network error completing payment. Please check connection.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetOrder = () => {
    onClearCart()
    setConfirmedOrder(null)
    setCheckoutStep('address')
    setIsCheckoutOpen(false)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1814]/65 backdrop-blur-sm transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FCFBF8] border-l border-[#2D241D]/10 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-[#2D241D]/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag size={20} className="text-[#C7A96B]" />
              <h2 className="text-xl font-serif text-[#2D241D] font-bold">Your Reserve Bag</h2>
            </div>
            <button 
              onClick={onClose}
              className="text-[#2D241D]/50 hover:text-[#2D241D] transition-colors p-1"
            >
              <X size={22} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-3">
                <p className="text-base font-serif text-[#2D241D]/70">Your reserve bag is currently empty.</p>
                <button 
                  onClick={onClose}
                  className="text-xs font-sans uppercase tracking-widest text-[#C7A96B] font-bold hover:underline"
                >
                  Explore Collection →
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 pb-4 border-b border-[#2D241D]/5">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#F5F1EA] shrink-0 border border-[#2D241D]/10">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-serif text-[#2D241D] font-bold truncate">{item.name}</h4>
                    <p className="text-xs font-mono text-[#2D241D]/60 mb-2">{item.weight}</p>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center border border-[#2D241D]/20 rounded-full px-2.5 py-1">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="text-xs text-[#2D241D]/70 hover:text-[#2D241D]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-xs font-mono font-bold text-[#2D241D]">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="text-xs text-[#2D241D]/70 hover:text-[#2D241D]"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="text-xs font-mono text-red-700/70 hover:text-red-700 font-bold uppercase"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-mono font-bold text-[#2D241D]">₹{item.price * item.quantity}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Action */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-[#F6F2EB]/60 border-t border-[#2D241D]/10 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-base font-serif text-[#2D241D]/80 font-medium">Subtotal</span>
                <span className="text-xl font-mono font-bold text-[#2D241D]">₹{subtotal}</span>
              </div>

              <button
                onClick={() => { setIsCheckoutOpen(true); setCheckoutStep('address'); }}
                className="w-full py-4 rounded-full text-xs font-sans tracking-widest uppercase font-bold bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                Proceed to Checkout →
              </button>

              <p className="text-xs text-center text-[#2D241D]/60 font-mono font-bold">
                Express Delivery Across India in 2–4 Days
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Checkout Modal (Guest or Logged In) */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1814]/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#FCFBF8] border border-[#2D241D]/10 rounded-2xl p-8 shadow-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-6 right-6 text-[#2D241D]/50 hover:text-[#2D241D]"
            >
              <X size={22} />
            </button>

            {!confirmedOrder ? (
              checkoutStep === 'address' ? (
                /* STEP 1: SHIPPING ADDRESS & CONTACT */
                <form onSubmit={handleProceedToPayment} className="space-y-5">
                  <div className="border-b border-[#2D241D]/10 pb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#C7A96B] font-bold">Step 1 of 2</span>
                      {currentUser ? (
                        <span className="text-xs font-mono text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                          <UserCheck size={12} /> Logged In Member
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-[#2D241D]/50 bg-[#F5F1EA] px-2.5 py-0.5 rounded-full font-bold">
                          Guest Express Checkout
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-serif text-[#2D241D] mt-1 font-bold">Delivery & Contact</h3>
                  </div>

                  {errorMessage && (
                    <p className="text-xs text-red-600 font-semibold bg-red-50 p-3 rounded-xl border border-red-200">
                      {errorMessage}
                    </p>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Prem Kumar"
                        value={checkoutForm.name}
                        onChange={e => setCheckoutForm({...checkoutForm, name: e.target.value})}
                        className="w-full px-4 py-3 text-xs font-sans luxury-input rounded-xl"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">Phone Number</label>
                        <input
                          type="tel"
                          placeholder="98765 43210"
                          value={checkoutForm.phone}
                          onChange={e => setCheckoutForm({...checkoutForm, phone: e.target.value})}
                          className="w-full px-4 py-3 text-xs font-sans luxury-input rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          placeholder="prem@example.com"
                          value={checkoutForm.email}
                          onChange={e => setCheckoutForm({...checkoutForm, email: e.target.value})}
                          className="w-full px-4 py-3 text-xs font-sans luxury-input rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2">
                        <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">Delivery Address</label>
                        <textarea
                          required
                          rows={2}
                          placeholder="House No., Street, City, State"
                          value={checkoutForm.address}
                          onChange={e => setCheckoutForm({...checkoutForm, address: e.target.value})}
                          className="w-full px-4 py-2.5 text-xs font-sans luxury-input rounded-xl resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">Pincode</label>
                        <input
                          type="text"
                          required
                          placeholder="335512"
                          value={checkoutForm.pincode}
                          onChange={e => setCheckoutForm({...checkoutForm, pincode: e.target.value})}
                          className="w-full px-4 py-3 text-xs font-sans luxury-input rounded-xl"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full text-xs font-sans tracking-widest uppercase font-bold bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Continue to Payment (₹{subtotal}) →</span>
                  </button>
                </form>
              ) : (
                /* STEP 2: PAYMENT GATEWAY */
                <div className="space-y-6">
                  <div className="border-b border-[#2D241D]/10 pb-4 flex justify-between items-center">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#C7A96B] font-bold">Step 2 of 2</span>
                      <h3 className="text-2xl font-serif text-[#2D241D] font-bold">Select Payment Method</h3>
                    </div>
                    <button
                      onClick={() => setCheckoutStep('address')}
                      className="text-xs font-mono text-[#C7A96B] underline font-bold"
                    >
                      ← Edit Contact
                    </button>
                  </div>

                  {errorMessage && (
                    <p className="text-xs text-red-600 font-semibold bg-red-50 p-3 rounded-xl border border-red-200">
                      {errorMessage}
                    </p>
                  )}

                  {/* Payment Method Selector Tabs */}
                  <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono uppercase font-bold">
                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                        paymentMethod === 'upi' ? 'bg-[#2D241D] text-[#FCFBF8] border-[#2D241D]' : 'bg-[#F6F2EB] text-[#2D241D]/70 border-[#2D241D]/10'
                      }`}
                    >
                      <QrCode size={18} className={paymentMethod === 'upi' ? 'text-[#C7A96B]' : 'text-[#2D241D]/60'} />
                      <span>UPI QR</span>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                        paymentMethod === 'card' ? 'bg-[#2D241D] text-[#FCFBF8] border-[#2D241D]' : 'bg-[#F6F2EB] text-[#2D241D]/70 border-[#2D241D]/10'
                      }`}
                    >
                      <CreditCard size={18} className={paymentMethod === 'card' ? 'text-[#C7A96B]' : 'text-[#2D241D]/60'} />
                      <span>Cards</span>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('netbanking')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                        paymentMethod === 'netbanking' ? 'bg-[#2D241D] text-[#FCFBF8] border-[#2D241D]' : 'bg-[#F6F2EB] text-[#2D241D]/70 border-[#2D241D]/10'
                      }`}
                    >
                      <Landmark size={18} className={paymentMethod === 'netbanking' ? 'text-[#C7A96B]' : 'text-[#2D241D]/60'} />
                      <span>Net Banking</span>
                    </button>

                    <button
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                        paymentMethod === 'cod' ? 'bg-[#2D241D] text-[#FCFBF8] border-[#2D241D]' : 'bg-[#F6F2EB] text-[#2D241D]/70 border-[#2D241D]/10'
                      }`}
                    >
                      <Truck size={18} className={paymentMethod === 'cod' ? 'text-[#C7A96B]' : 'text-[#2D241D]/60'} />
                      <span>COD</span>
                    </button>
                  </div>

                  {/* Payment Body */}
                  {paymentMethod === 'upi' && (
                    <div className="p-5 bg-[#F6F2EB] rounded-2xl border border-[#2D241D]/10 text-center space-y-4">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#C7A96B] font-bold block">
                        Scan & Pay via GPay / PhonePe / Paytm / BHIM
                      </span>

                      {/* Auto Generated Live QR Code */}
                      <div className="relative w-48 h-48 mx-auto bg-white p-2 rounded-2xl shadow-md border border-[#2D241D]/10 flex items-center justify-center">
                        <img
                          src={qrCodeImgUrl}
                          alt="Thar Reserve UPI QR Code"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="p-3 bg-[#FCFBF8] rounded-xl border border-[#2D241D]/10 text-xs font-mono font-bold text-[#2D241D] space-y-1">
                        <div className="flex justify-between">
                          <span className="text-[#2D241D]/60">Merchant VPA:</span>
                          <span className="text-[#C7A96B]">{upiId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#2D241D]/60">Order Amount:</span>
                          <span>₹{subtotal}</span>
                        </div>
                      </div>

                      <a
                        href={upiUrl}
                        className="inline-block px-6 py-2.5 rounded-full bg-[#2D241D] text-[#FCFBF8] text-xs font-mono uppercase font-bold tracking-widest hover:bg-[#C7A96B] transition-colors"
                      >
                        Open Installed UPI App →
                      </a>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">Card Number</label>
                        <input
                          type="text"
                          placeholder="4532 •••• •••• 8901"
                          maxLength={19}
                          value={cardForm.number}
                          onChange={e => setCardForm({ ...cardForm, number: e.target.value })}
                          className="w-full px-4 py-3 text-xs font-mono luxury-input rounded-xl"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            placeholder="08/28"
                            maxLength={5}
                            value={cardForm.expiry}
                            onChange={e => setCardForm({ ...cardForm, expiry: e.target.value })}
                            className="w-full px-4 py-3 text-xs font-mono luxury-input rounded-xl"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase font-sans tracking-wider text-[#2D241D]/70 font-semibold mb-1">CVV</label>
                          <input
                            type="password"
                            placeholder="•••"
                            maxLength={4}
                            value={cardForm.cvv}
                            onChange={e => setCardForm({ ...cardForm, cvv: e.target.value })}
                            className="w-full px-4 py-3 text-xs font-mono luxury-input rounded-xl"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'].map(bank => (
                        <div key={bank} className="p-3 bg-[#F6F2EB] rounded-xl border border-[#2D241D]/10 hover:border-[#C7A96B] cursor-pointer text-center font-semibold text-[#2D241D]">
                          {bank}
                        </div>
                      ))}
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="p-4 bg-[#F6F2EB] rounded-xl border border-[#2D241D]/10 text-xs text-[#2D241D]/80 space-y-1">
                      <span className="font-bold block text-[#2D241D]">Cash on Delivery Selected</span>
                      <p className="text-[#2D241D]/70">Pay ₹{subtotal} in cash to the Bluedart delivery executive upon package arrival.</p>
                    </div>
                  )}

                  <button
                    onClick={handleFinalOrderSubmit}
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full text-xs font-sans tracking-widest uppercase font-bold bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin text-[#C7A96B]" />
                        <span>Processing Order...</span>
                      </>
                    ) : (
                      <span>Complete Order & Send Receipt (₹{subtotal}) →</span>
                    )}
                  </button>
                </div>
              )
            ) : (
              /* ORDER CONFIRMATION */
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#C7A96B]/15 text-[#C7A96B] flex items-center justify-center mx-auto">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="text-2xl font-serif text-[#2D241D] font-bold">Order Confirmed & Saved</h3>
                <p className="text-xs font-sans text-[#2D241D]/80 leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong>{confirmedOrder.name}</strong>. Your single-origin bajra order is being freshly stone-milled in Hanumangarh and will arrive in 2–4 business days.
                </p>
                <div className="p-3 bg-[#F5F1EA] rounded-xl font-mono text-xs text-[#2D241D] font-bold space-y-1">
                  <div>Order ID: {confirmedOrder.orderId}</div>
                  {confirmedOrder.email && <div className="text-[10px] text-[#C7A96B]">Receipt sent to: {confirmedOrder.email}</div>}
                </div>
                <button
                  onClick={handleResetOrder}
                  className="px-8 py-3 rounded-full text-xs font-sans tracking-widest uppercase font-bold bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
