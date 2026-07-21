import { NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

const dbPath = path.join(process.cwd(), 'data', 'waitlist.json')

// Ensure directory and database file exist
async function ensureDb() {
  try {
    await fs.mkdir(path.dirname(dbPath), { recursive: true })
    try {
      await fs.access(dbPath)
    } catch {
      await fs.writeFile(dbPath, JSON.stringify([], null, 2))
    }
  } catch (error) {
    console.error('Database setup error:', error)
  }
}

export async function POST(request) {
  try {
    const { email } = await request.json()
    
    // Validate email formatting
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    await ensureDb()
    
    // Read current registrations
    const fileContent = await fs.readFile(dbPath, 'utf8')
    const list = JSON.parse(fileContent)
    
    // Check for duplicate entries
    const normalizedEmail = email.trim().toLowerCase()
    if (list.some(entry => entry.email === normalizedEmail)) {
      return NextResponse.json(
        { error: 'This email has already reserved a place.' },
        { status: 409 }
      )
    }
    
    // Append new waitlist registration
    const entry = {
      email: normalizedEmail,
      timestamp: new Date().toISOString(),
    }
    list.push(entry)
    
    // Persist list
    await fs.writeFile(dbPath, JSON.stringify(list, null, 2))
    
    return NextResponse.json(
      { success: true, message: 'Your place has been successfully reserved.' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Waitlist registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 }
    )
  }
}
