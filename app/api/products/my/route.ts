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

    const products = await prisma.product.findMany({
      where: { user_id: Number((session.user as any).id) },
      include: {
        category: true,
        productType: true,
      },
      orderBy: { created_at: "desc" },
    })

    // Normalize minimal fields for client consumption
    const normalized = products.map((p) => ({
      id: String(p.id),
      title: p.title,
      description: p.description ?? "",
      price: Number(p.price ?? 0),
      images: p.images ?? [],
      category: p.category?.name ?? "",
      isBranded: p.is_branded,
      createdAt: p.created_at,
      status: p.status,
    }))

    return NextResponse.json({ products: normalized })
  } catch (error) {
    console.error("Fetch my products error:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
