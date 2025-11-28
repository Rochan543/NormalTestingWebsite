import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const projects = await db.project.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ projects })
  } catch (error) {
    console.error('Get projects error:', error)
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

    const { title, description, category, price, imageURL } = await request.json()

    if (!title || !description || !category || !price) {
      return NextResponse.json(
        { error: 'Title, description, category, and price are required' },
        { status: 400 }
      )
    }

    const project = await db.project.create({
      data: {
        title,
        description,
        category,
        price: parseFloat(price),
        imageURL
      }
    })

    return NextResponse.json({
      message: 'Project created successfully',
      project
    })
  } catch (error) {
    console.error('Create project error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}