import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    if (!(session.user as any).isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        is_admin: true,
        is_verified: true,
        created_at: true,
        _count: { select: { products: true } },
      },
      orderBy: { created_at: "desc" },
    })

    // Normalize to UI shape
    const normalized = users.map((u) => ({
      id: String(u.id),
      name: u.name ?? "",
      email: u.email,
      role: u.is_admin ? "ADMIN" : "USER",
      isVerified: u.is_verified,
      createdAt: u.created_at,
      _count: u._count,
    }))

    return NextResponse.json({ users: normalized })
  } catch (error) {
    console.error("Fetch admin users error:", error)
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}
