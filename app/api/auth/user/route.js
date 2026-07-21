import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export const dynamic = 'force-dynamic'

const usersDbPath = path.join(process.cwd(), 'data', 'users.json')
const ordersDbPath = path.join(process.cwd(), 'data', 'orders.json')

export async function POST(request) {
  try {
    const { phone, email, name, address, pincode } = await request.json()
    
    const cleanPhone = phone ? phone.replace(/\D/g, '') : ''
    const cleanEmail = email ? email.trim().toLowerCase() : ''
    const userKey = cleanPhone || cleanEmail

    if (!userKey) {
      return NextResponse.json({ error: 'Phone number or email address required for profile.' }, { status: 400 })
    }

    // Read users database
    let usersData = {}
    try {
      const content = await fs.readFile(usersDbPath, 'utf8')
      usersData = JSON.parse(content)
    } catch {
      await fs.mkdir(path.dirname(usersDbPath), { recursive: true })
    }

    const existing = usersData[userKey] || {}
    const updatedUser = {
      ...existing,
      phone: cleanPhone || existing.phone || '',
      email: cleanEmail || existing.email || '',
      name: name !== undefined ? name.trim() : (existing.name || 'Valued Member'),
      address: address !== undefined ? address.trim() : (existing.address || ''),
      pincode: pincode !== undefined ? pincode.trim() : (existing.pincode || ''),
      updatedAt: new Date().toISOString()
    }

    usersData[userKey] = updatedUser
    if (cleanPhone) usersData[cleanPhone] = updatedUser
    if (cleanEmail) usersData[cleanEmail] = updatedUser

    await fs.writeFile(usersDbPath, JSON.stringify(usersData, null, 2))

    return NextResponse.json({
      success: true,
      message: 'Member profile updated successfully.',
      user: updatedUser
    })
  } catch (err) {
    console.error('User update error:', err)
    return NextResponse.json({ error: 'Failed to update member profile.' }, { status: 500 })
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const phoneParam = searchParams.get('phone')
    const emailParam = searchParams.get('email')

    const cleanPhone = phoneParam ? phoneParam.replace(/\D/g, '') : ''
    const cleanEmail = emailParam ? emailParam.trim().toLowerCase() : ''
    const userKey = cleanPhone || cleanEmail

    if (!userKey) {
      return NextResponse.json({ error: 'Phone number or email parameter required.' }, { status: 400 })
    }

    // Read user orders filtered by phone or email
    let userOrders = []
    try {
      const ordersContent = await fs.readFile(ordersDbPath, 'utf8')
      const allOrders = JSON.parse(ordersContent)
      userOrders = allOrders.filter(o => {
        const oPhone = o.phone ? o.phone.replace(/\D/g, '') : ''
        const oEmail = o.email ? o.email.trim().toLowerCase() : ''
        return (cleanPhone && oPhone === cleanPhone) || (cleanEmail && oEmail === cleanEmail)
      })
    } catch {
      userOrders = []
    }

    // Read user profile
    let userProfile = null
    try {
      const usersContent = await fs.readFile(usersDbPath, 'utf8')
      const usersData = JSON.parse(usersContent)
      userProfile = usersData[userKey] || null
    } catch {
      userProfile = null
    }

    return NextResponse.json({
      success: true,
      user: userProfile,
      orders: userOrders
    })
  } catch (err) {
    console.error('User fetch error:', err)
    return NextResponse.json({ error: 'Failed to fetch user data.' }, { status: 500 })
  }
}
