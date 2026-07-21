'use client'

import { useState, useEffect } from 'react'
import { X, User, Package, ShieldCheck, MapPin, Phone, Mail, MessageSquare, CheckCircle2, Loader2, LogOut, Edit3, Key } from 'lucide-react'

export default function UserProfileDrawer({ isOpen, onClose, onUserChange }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [activeTab, setActiveTab] = useState('orders') // 'orders' | 'profile'

  // Auth / OTP State
  const [authMethod, setAuthMethod] = useState('whatsapp') // 'whatsapp' | 'email'
  const [phone, setPhone] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [otpStep, setOtpStep] = useState('input') // 'input' | 'otp'
  const [enteredOtp, setEnteredOtp] = useState('')
  const [demoCode, setDemoCode] = useState('')
  const [authName, setAuthName] = useState('')
  const [authAddress, setAuthAddress] = useState('')
  const [authPincode, setAuthPincode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  // Orders State
  const [userOrders, setUserOrders] = useState([])
  const [isFetchingOrders, setIsFetchingOrders] = useState(false)

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({ name: '', email: '', address: '', pincode: '' })
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false)
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('')

  // Check saved session on load
  useEffect(() => {
    const savedUser = localStorage.getItem('thar_reserve_user')
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser)
        setCurrentUser(parsed)
        setProfileForm({
          name: parsed.name || '',
          email: parsed.email || '',
          address: parsed.address || '',
          pincode: parsed.pincode || ''
        })
        if (onUserChange) onUserChange(parsed)
      } catch (err) {
        console.error(err)
      }
    }
  }, [onUserChange])

  // Fetch orders when drawer opens for logged in user
  useEffect(() => {
    if (isOpen && currentUser?.phone) {
      fetchUserData(currentUser.phone)
    }
  }, [isOpen, currentUser?.phone])

  const fetchUserData = async (phoneNum) => {
    setIsFetchingOrders(true)
    try {
      const res = await fetch(`/api/auth/user?phone=${encodeURIComponent(phoneNum)}`)
      const data = await res.json()
      if (res.ok) {
        setUserOrders(data.orders || [])
        if (data.user) {
          setCurrentUser(data.user)
          localStorage.setItem('thar_reserve_user', JSON.stringify(data.user))
          setProfileForm({
            name: data.user.name || '',
            email: data.user.email || '',
            address: data.user.address || '',
            pincode: data.user.pincode || ''
          })
          if (onUserChange) onUserChange(data.user)
        }
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsFetchingOrders(false)
    }
  }

  const handleSendOtp = async (e) => {
    e.preventDefault()
    setAuthError('')

    if (authMethod === 'whatsapp' && (!phone || phone.length < 10)) {
      setAuthError('Please enter a valid 10-digit WhatsApp phone number.')
      return
    }
    if (authMethod === 'email' && (!emailInput || !emailInput.includes('@'))) {
      setAuthError('Please enter a valid email address.')
      return
    }

    setIsLoading(true)

    try {
      const res = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send',
          method: authMethod === 'whatsapp' ? 'phone' : 'email',
          phone,
          email: emailInput
        })
      })
      const data = await res.json()
      if (res.ok) {
        setDemoCode(data.demoCode || '123456')
        setOtpStep('otp')
      } else {
        setAuthError(data.error || 'Failed to send OTP code.')
      }
    } catch (err) {
      setAuthError('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    if (e) e.preventDefault()
    if (!enteredOtp || enteredOtp.length !== 6) {
      setAuthError('Please enter the 6-digit verification code.')
      return
    }
    setIsLoading(true)
    setAuthError('')

    try {
      const res = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify',
          method: authMethod === 'whatsapp' ? 'phone' : 'email',
          phone,
          email: emailInput,
          otp: enteredOtp,
          name: authName,
          address: authAddress,
          pincode: authPincode
        })
      })
      const data = await res.json()
      if (res.ok && data.user) {
        setCurrentUser(data.user)
        localStorage.setItem('thar_reserve_user', JSON.stringify(data.user))
        setProfileForm({
          name: data.user.name || '',
          email: data.user.email || '',
          address: data.user.address || '',
          pincode: data.user.pincode || ''
        })
        if (onUserChange) onUserChange(data.user)
        fetchUserData(data.user.phone || data.user.email)
        setOtpStep('input')
        setEnteredOtp('')
      } else {
        setAuthError(data.error || 'Verification failed. Incorrect OTP code.')
      }
    } catch (err) {
      setAuthError('Network error verifying OTP.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    if (!currentUser) return
    setIsUpdatingProfile(true)
    setProfileSuccessMsg('')

    try {
      const res = await fetch('/api/auth/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: currentUser.phone || phone,
          name: profileForm.name,
          email: profileForm.email,
          address: profileForm.address,
          pincode: profileForm.pincode
        })
      })
      const data = await res.json()
      if (res.ok && data.user) {
        setCurrentUser(data.user)
        localStorage.setItem('thar_reserve_user', JSON.stringify(data.user))
        setProfileSuccessMsg('Member profile and shipping address updated!')
        if (onUserChange) onUserChange(data.user)
        setTimeout(() => setProfileSuccessMsg(''), 3000)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsUpdatingProfile(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('thar_reserve_user')
    setCurrentUser(null)
    setUserOrders([])
    if (onUserChange) onUserChange(null)
    setOtpStep('input')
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
          <div className="p-6 border-b border-[#2D241D]/10 flex items-center justify-between bg-[#F6F2EB]/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#2D241D] text-[#C7A96B] flex items-center justify-center font-serif font-bold text-base border border-[#C7A96B]/30">
                {currentUser ? currentUser.name.charAt(0).toUpperCase() : 'TR'}
              </div>
              <div>
                <h3 className="text-base font-serif text-[#2D241D] font-bold">
                  {currentUser ? currentUser.name : 'Harvest Account Access'}
                </h3>
                <span className="text-[10px] font-mono text-[#C7A96B] uppercase font-bold flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-[#C7A96B]" />
                  {currentUser ? `Verified Member` : 'Single-Origin Reserve'}
                </span>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="text-[#2D241D]/50 hover:text-[#2D241D] transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Authenticated View vs OTP Auth Flow */}
          {currentUser ? (
            <>
              {/* Navigation Tabs */}
              <div className="flex border-b border-[#2D241D]/10 bg-[#FCFBF8] text-xs font-mono tracking-wider uppercase font-bold text-[#2D241D]/60">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`flex-1 py-3 text-center border-b-2 transition-all ${
                    activeTab === 'orders' ? 'border-[#C7A96B] text-[#2D241D] bg-[#F6F2EB]/30' : 'border-transparent hover:text-[#2D241D]'
                  }`}
                >
                  Orders ({userOrders.length})
                </button>
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`flex-1 py-3 text-center border-b-2 transition-all ${
                    activeTab === 'profile' ? 'border-[#C7A96B] text-[#2D241D] bg-[#F6F2EB]/30' : 'border-transparent hover:text-[#2D241D]'
                  }`}
                >
                  Saved Address
                </button>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {activeTab === 'orders' ? (
                  isFetchingOrders ? (
                    <div className="h-64 flex items-center justify-center text-xs font-mono text-[#2D241D]/50 space-x-2">
                      <Loader2 size={16} className="animate-spin text-[#C7A96B]" />
                      <span>Loading harvest orders...</span>
                    </div>
                  ) : userOrders.length === 0 ? (
                    <div className="h-64 flex flex-col items-center justify-center text-center space-y-3">
                      <Package size={36} className="text-[#C7A96B]" />
                      <p className="text-sm font-serif text-[#2D241D]/70">No active orders found for this account.</p>
                      <span className="text-xs text-[#2D241D]/50 max-w-xs">
                        Reserve stone-milled Bajra flour or cookies from the shop to start your harvest record.
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {userOrders.map((order, idx) => (
                        <div key={idx} className="p-5 rounded-2xl bg-[#F6F2EB]/70 border border-[#2D241D]/10 space-y-3">
                          <div className="flex justify-between items-baseline">
                            <span className="text-xs font-mono font-bold text-[#2D241D]">{order.orderId}</span>
                            <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full font-bold">
                              Dispatching · 2-4 Days
                            </span>
                          </div>

                          <div className="space-y-1.5 pt-2 border-t border-[#2D241D]/5 text-xs font-sans text-[#2D241D]/80">
                            {order.items.map((i, iIdx) => (
                              <div key={iIdx} className="flex justify-between">
                                <span className="font-medium">{i.name} ({i.quantity}x)</span>
                                <span className="font-mono text-[#2D241D]">₹{i.price * i.quantity}</span>
                              </div>
                            ))}
                          </div>

                          {/* Live Delivery Timeline */}
                          <div className="pt-2 border-t border-[#2D241D]/10 space-y-2">
                            <span className="text-[9px] font-mono text-[#C7A96B] uppercase font-bold">Live Order Status</span>
                            <div className="grid grid-cols-4 gap-1 text-[8px] font-mono uppercase text-center">
                              <div className="p-1 rounded bg-[#2D241D] text-[#FCFBF8]">Placed</div>
                              <div className="p-1 rounded bg-[#C7A96B] text-[#1B1A18] font-bold">Milling</div>
                              <div className="p-1 rounded bg-[#2D241D]/10 text-[#2D241D]/50">Dispatched</div>
                              <div className="p-1 rounded bg-[#2D241D]/10 text-[#2D241D]/50">Delivered</div>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-[#2D241D]/10 flex justify-between items-center text-xs font-sans">
                            <span className="text-[#2D241D]/60 text-[10px] font-mono">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                            <span className="font-mono font-bold text-[#2D241D] text-sm">Total: ₹{order.subtotal}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                ) : (
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <h4 className="text-sm font-serif text-[#2D241D] font-bold border-b border-[#2D241D]/10 pb-2">
                      Shipping & Delivery Details
                    </h4>

                    {profileSuccessMsg && (
                      <p className="text-xs text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200 font-medium">
                        {profileSuccessMsg}
                      </p>
                    )}

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 text-xs font-sans luxury-input rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold mb-1">Email Address</label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 text-xs font-sans luxury-input rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold mb-1">Default Address</label>
                      <textarea
                        rows={2}
                        value={profileForm.address}
                        onChange={e => setProfileForm({ ...profileForm, address: e.target.value })}
                        className="w-full px-4 py-2 text-xs font-sans luxury-input rounded-xl resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold mb-1">Pincode</label>
                      <input
                        type="text"
                        value={profileForm.pincode}
                        onChange={e => setProfileForm({ ...profileForm, pincode: e.target.value })}
                        className="w-full px-4 py-2.5 text-xs font-sans luxury-input rounded-xl"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isUpdatingProfile}
                      className="w-full py-3 rounded-full text-xs font-sans tracking-widest uppercase font-bold bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors flex items-center justify-center gap-2"
                    >
                      {isUpdatingProfile ? 'Saving Details...' : 'Save Profile →'}
                    </button>
                  </form>
                )}
              </div>

              {/* Logout Footer */}
              <div className="p-6 bg-[#F6F2EB]/50 border-t border-[#2D241D]/10 flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#2D241D]/50 uppercase truncate max-w-[200px]">
                  {currentUser.phone ? `+91 ${currentUser.phone}` : currentUser.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs font-sans text-red-700/80 hover:text-red-700 font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          ) : (
            /* WhatsApp or Email OTP Login / Register Form */
            <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7A96B] font-bold">
                    Instant Authentication
                  </span>
                  <h3 className="text-2xl font-serif text-[#2D241D]">
                    Sign In to Thar Reserve
                  </h3>
                </div>

                {/* Method Selector Tabs */}
                <div className="flex rounded-xl bg-[#F5F1EA] p-1 border border-[#2D241D]/10 text-xs font-sans font-bold">
                  <button
                    type="button"
                    onClick={() => { setAuthMethod('whatsapp'); setAuthError(''); }}
                    className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                      authMethod === 'whatsapp' ? 'bg-[#2D241D] text-[#FCFBF8]' : 'text-[#2D241D]/60 hover:text-[#2D241D]'
                    }`}
                  >
                    <MessageSquare size={14} className={authMethod === 'whatsapp' ? 'text-[#C7A96B]' : ''} />
                    <span>WhatsApp OTP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setAuthMethod('email'); setAuthError(''); }}
                    className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                      authMethod === 'email' ? 'bg-[#2D241D] text-[#FCFBF8]' : 'text-[#2D241D]/60 hover:text-[#2D241D]'
                    }`}
                  >
                    <Mail size={14} className={authMethod === 'email' ? 'text-[#C7A96B]' : ''} />
                    <span>Email OTP</span>
                  </button>
                </div>

                {authError && (
                  <p className="text-xs text-red-600 bg-red-50 p-3 rounded-xl border border-red-200 font-medium">
                    {authError}
                  </p>
                )}

                {otpStep === 'input' ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    {authMethod === 'whatsapp' ? (
                      <div>
                        <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold mb-1">
                          WhatsApp Phone Number
                        </label>
                        <div className="flex items-center space-x-2">
                          <span className="px-3 py-2.5 text-xs font-mono bg-[#F5F1EA] border border-[#2D241D]/10 rounded-xl text-[#2D241D] font-bold">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            placeholder="98765 43210"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            className="flex-1 px-4 py-2.5 text-xs font-sans luxury-input rounded-xl"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="prem.kumar@example.com"
                          value={emailInput}
                          onChange={e => setEmailInput(e.target.value)}
                          className="w-full px-4 py-2.5 text-xs font-sans luxury-input rounded-xl"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 rounded-full text-xs font-sans tracking-widest uppercase font-bold bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={14} className="animate-spin text-[#C7A96B]" />
                          <span>Sending Code...</span>
                        </>
                      ) : (
                        <>
                          <Key size={14} className="text-[#C7A96B]" />
                          <span>Send {authMethod === 'whatsapp' ? 'WhatsApp' : 'Email'} OTP →</span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div className="p-3 bg-[#F5F1EA] rounded-xl text-xs font-sans flex items-center justify-between">
                      <span className="text-[#2D241D]/70">Code sent to: <strong>{authMethod === 'whatsapp' ? `+91 ${phone}` : emailInput}</strong></span>
                      <button
                        type="button"
                        onClick={() => setOtpStep('input')}
                        className="text-[10px] font-mono text-[#C7A96B] underline font-bold"
                      >
                        Change
                      </button>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold">
                          6-Digit Verification Code
                        </label>
                        <button
                          type="button"
                          onClick={() => setEnteredOtp(demoCode)}
                          className="text-[9px] font-mono text-[#C7A96B] underline font-bold"
                        >
                          [Auto-fill Code: {demoCode}]
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        placeholder="123456"
                        value={enteredOtp}
                        onChange={e => setEnteredOtp(e.target.value)}
                        className="w-full px-4 py-3 text-center text-lg font-mono tracking-widest luxury-input rounded-xl font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-sans tracking-wider text-[#2D241D]/60 font-semibold mb-1">
                        Full Name (Optional for New Account)
                      </label>
                      <input
                        type="text"
                        placeholder="Prem Kumar"
                        value={authName}
                        onChange={e => setAuthName(e.target.value)}
                        className="w-full px-4 py-2.5 text-xs font-sans luxury-input rounded-xl"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 rounded-full text-xs font-sans tracking-widest uppercase font-bold bg-[#2D241D] text-[#FCFBF8] hover:bg-[#C7A96B] transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={14} className="animate-spin text-[#C7A96B]" />
                          <span>Verifying...</span>
                        </>
                      ) : (
                        <span>Verify & Open Account →</span>
                      )}
                    </button>
                  </form>
                )}
              </div>

              <div className="pt-6 border-t border-[#2D241D]/10 text-center text-[10px] font-mono text-[#2D241D]/50">
                Thar Reserve Member Portal · Encrypted OTP Verification
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
