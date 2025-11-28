import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const vouchers = await db.voucher.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ vouchers })
  } catch (error) {
    console.error('Get vouchers error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      )
    }

    const { platform, price, expiryDate, description, imageURL } = await request.json()

    if (!platform || !price || !expiryDate) {
      return NextResponse.json(
        { error: 'Platform, price, and expiry date are required' },
        { status: 400 }
      )
    }

    const voucher = await db.voucher.create({
      data: {
        platform,
        price: parseFloat(price),
        expiryDate: new Date(expiryDate),
        description,
        imageURL
      }
    })

    return NextResponse.json({
      message: 'Voucher created successfully',
      voucher
    })
  } catch (error) {
    console.error('Create voucher error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}