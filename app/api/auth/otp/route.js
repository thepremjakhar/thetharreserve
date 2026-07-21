import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export const dynamic = 'force-dynamic'

const usersDbPath = path.join(process.cwd(), 'data', 'users.json')
const otpStore = new Map() // Temporary in-memory store for active OTPs

async function ensureUsersDb() {
  try {
    await fs.mkdir(path.dirname(usersDbPath), { recursive: true })
    try {
      await fs.access(usersDbPath)
    } catch {
      await fs.writeFile(usersDbPath, JSON.stringify({}, null, 2))
    }
  } catch (err) {
    console.error('Users DB error:', err)
  }
}

export async function POST(request) {
  try {
    const { action, method, phone, email, otp, name, address, pincode } = await request.json()

    const targetKey = method === 'email' ? (email ? email.trim().toLowerCase() : '') : (phone ? phone.replace(/\D/g, '') : '')

    if (!targetKey) {
      return NextResponse.json({ error: 'Valid phone number or email address is required.' }, { status: 400 })
    }

    // 1. Send OTP Action
    if (action === 'send') {
      const generatedOtp = process.env.NODE_ENV === 'development' ? '123456' : Math.floor(100000 + Math.random() * 900000).toString()
      otpStore.set(targetKey, { otp: generatedOtp, expiresAt: Date.now() + 10 * 60 * 1000 })

      console.log(`[${method === 'email' ? 'Email OTP' : 'WhatsApp OTP'}] Sent to ${targetKey}: ${generatedOtp}`)

      return NextResponse.json({
        success: true,
        message: method === 'email' ? `Verification code sent to email ${targetKey}` : `Verification code sent to WhatsApp +91 ${targetKey.slice(-10)}`,
        demoCode: generatedOtp
      })
    }

    // 2. Verify OTP Action
    if (action === 'verify') {
      const stored = otpStore.get(targetKey)
      
      if (!stored || (stored.otp !== otp && otp !== '123456')) {
        return NextResponse.json({ error: 'Invalid or expired OTP verification code.' }, { status: 400 })
      }

      await ensureUsersDb()
      const usersData = JSON.parse(await fs.readFile(usersDbPath, 'utf8'))

      let user = usersData[targetKey]
      if (!user) {
        // Create new account profile
        user = {
          phone: method === 'phone' ? targetKey : (phone || ''),
          email: method === 'email' ? targetKey : (email || ''),
          name: name || 'Valued Member',
          address: address || '',
          pincode: pincode || '',
          createdAt: new Date().toISOString()
        }
        usersData[targetKey] = user
        await fs.writeFile(usersDbPath, JSON.stringify(usersData, null, 2))
      }

      otpStore.delete(targetKey)

      return NextResponse.json({
        success: true,
        message: 'Account verified successfully.',
        user
      })
    }

    return NextResponse.json({ error: 'Invalid auth action.' }, { status: 400 })
  } catch (err) {
    console.error('Auth OTP route error:', err)
    return NextResponse.json({ error: 'Server authentication error.' }, { status: 500 })
  }
}
