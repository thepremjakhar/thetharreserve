import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export const dynamic = 'force-dynamic'

const dbPath = path.join(process.cwd(), 'data', 'orders.json')

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const format = searchParams.get('format')

    try {
      await fs.access(dbPath)
    } catch {
      return NextResponse.json(
        { message: 'No orders recorded yet. Database is empty.' },
        { status: 404 }
      )
    }

    const fileContent = await fs.readFile(dbPath, 'utf8')
    const list = JSON.parse(fileContent)

    // Export as CSV if requested
    if (format === 'csv') {
      let csvContent = 'OrderID,CustomerName,Phone,Email,Address,Pincode,ItemsSummary,Subtotal,PaymentMethod,CreatedAt\n'
      list.forEach(order => {
        const itemsSummary = order.items.map(i => `${i.name} (${i.quantity}x)`).join('; ')
        csvContent += `"${order.orderId}","${(order.name||'').replace(/"/g, '""')}","${order.phone||''}","${order.email||''}","${(order.address||'').replace(/"/g, '""')}","${order.pincode||''}","${itemsSummary}","${order.subtotal}","${order.paymentMethod||''}","${order.createdAt}"\n`
      })

      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=thar_reserve_orders.csv',
        },
      })
    }

    // Default: return list as JSON
    return NextResponse.json(
      { 
        success: true,
        totalOrders: list.length, 
        orders: list 
      }, 
      { status: 200 }
    )
  } catch (error) {
    console.error('Orders export error:', error)
    return NextResponse.json(
      { error: 'Internal server error exporting orders.' },
      { status: 500 }
    )
  }
}
