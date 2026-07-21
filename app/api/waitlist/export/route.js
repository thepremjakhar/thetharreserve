import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

export const dynamic = 'force-dynamic'

const dbPath = path.join(process.cwd(), 'data', 'waitlist.json')

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const format = searchParams.get('format')

    try {
      await fs.access(dbPath)
    } catch {
      return NextResponse.json(
        { message: 'No registrations found yet. Database is empty.' },
        { status: 404 }
      )
    }

    const fileContent = await fs.readFile(dbPath, 'utf8')
    const list = JSON.parse(fileContent)

    // Export as CSV if requested
    if (format === 'csv') {
      let csvContent = 'Email,ReservedAt\n'
      list.forEach(entry => {
        csvContent += `"${entry.email.replace(/"/g, '""')}","${entry.timestamp}"\n`
      })

      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=thar_reserve_waitlist.csv',
        },
      })
    }

    // Default: return list as JSON
    return NextResponse.json(
      { 
        success: true,
        count: list.length, 
        registrations: list 
      }, 
      { status: 200 }
    )
  } catch (error) {
    console.error('Waitlist export error:', error)
    return NextResponse.json(
      { error: 'Internal server error exporting waitlist.' },
      { status: 500 }
    )
  }
}
