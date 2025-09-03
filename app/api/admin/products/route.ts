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

    const products = await prisma.product.findMany({
      include: {
        category: true,
        productType: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { created_at: "desc" },
    })

    // Normalize to UI shape where needed
    const normalized = products.map((p) => ({
      ...p,
      id: String(p.id),
      isBranded: p.is_branded,
      forSale: p.is_for_sale,
      brand: p.brand_name ?? undefined,
      createdAt: p.created_at,
    }))

    return NextResponse.json({ products: normalized })
  } catch (error) {
    console.error("Fetch admin products error:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
