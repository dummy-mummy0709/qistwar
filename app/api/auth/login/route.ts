import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyPassword, createSession } from "@/lib/auth"
import { z } from "zod"

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
})

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Login attempt started")

    const body = await request.json()
    console.log("[v0] Request body parsed successfully")

    const validation = loginSchema.safeParse(body)
    if (!validation.success) {
      console.log("[v0] Validation failed:", validation.error)
      return NextResponse.json({ error: "Invalid input data" }, { status: 400 })
    }

    const { email, password } = validation.data
    console.log("[v0] Attempting to find user:", email)

    let user
    try {
      user = await prisma.user.findUnique({
        where: { email },
      })
      console.log("[v0] Database query completed, user found:", !!user)
    } catch (dbError) {
      console.error("[v0] Database error:", dbError)
      return NextResponse.json(
        { error: "Database connection failed. Please ensure the database is set up." },
        { status: 500 },
      )
    }

    if (!user) {
      console.log("[v0] User not found")
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    console.log("[v0] Verifying password")
    // Verify password
    const isValid = await verifyPassword(password, user.password)
    console.log("[v0] Password verification result:", isValid)

    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    console.log("[v0] Creating session")
    try {
      await createSession(user.id)
      console.log("[v0] Session created successfully")
    } catch (sessionError) {
      console.error("[v0] Session creation error:", sessionError)
      return NextResponse.json({ error: "Failed to create session" }, { status: 500 })
    }

    console.log("[v0] Login successful")
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isAdmin: user.is_admin,
      },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json(
      {
        error: "Login failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
