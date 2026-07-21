import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export const dynamic = 'force-dynamic'

const dbPath = path.join(process.cwd(), 'data', 'orders.json')

// Ensure directory and orders database file exist
async function ensureDb() {
  try {
    await fs.mkdir(path.dirname(dbPath), { recursive: true })
    try {
      await fs.access(dbPath)
    } catch {
      await fs.writeFile(dbPath, JSON.stringify([], null, 2))
    }
  } catch (error) {
    console.error('Orders database setup error:', error)
  }
}

export async function POST(request) {
  try {
    const { name, phone, email, address, pincode, items, subtotal, paymentMethod } = await request.json()
    
    // Validate order payload
    if (!name || (!phone && !email) || !address || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Please provide full name, contact phone or email, shipping address, and at least one item.' },
        { status: 400 }
      )
    }

    await ensureDb()
    
    // Read current orders
    const fileContent = await fs.readFile(dbPath, 'utf8')
    const ordersList = JSON.parse(fileContent)
    
    const orderId = `TR-${Math.floor(100000 + Math.random() * 900000)}`
    const orderRecord = {
      orderId,
      name: name.trim(),
      phone: phone ? phone.trim() : '',
      email: email ? email.trim().toLowerCase() : '',
      address: address.trim(),
      pincode: pincode ? pincode.trim() : '',
      items: items.map(item => ({
        id: item.id,
        name: item.name,
        weight: item.weight,
        quantity: item.quantity,
        price: item.price,
      })),
      subtotal,
      paymentMethod: paymentMethod || 'UPI / Express',
      createdAt: new Date().toISOString(),
    }

    ordersList.push(orderRecord)
    
    // Persist to JSON database
    await fs.writeFile(dbPath, JSON.stringify(ordersList, null, 2))
    
    console.log(`[Order Confirmation] ${orderId} placed by ${name} (${email || phone}). Receipt saved to DB.`)

    return NextResponse.json(
      { 
        success: true, 
        message: `Order ${orderId} confirmed successfully. Receipt details saved to data/orders.json`,
        order: orderRecord
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Order submission error:', error)
    return NextResponse.json(
      { error: 'Failed to place order. Please try again.' },
      { status: 500 }
    )
  }
}
