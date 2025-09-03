import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { z } from "zod"

const createProductSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  price: z.number().positive(),
  condition: z.enum(["NEW", "LIKE_NEW", "GOOD", "FAIR", "POOR"]),
  brand: z.string().optional(),
  isBranded: z.boolean().default(false),
  forSale: z.boolean().default(true),
  categoryId: z.string(),
  productTypeId: z.string(),
  images: z.array(z.string()).default([]),
})

export async function POST(request: NextRequest) {
  try {
    // Read NextAuth session on the server
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const data = createProductSchema.parse(body)

    const product = await prisma.product.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price, // Prisma Decimal accepts number here
        condition: data.condition,
        brand_name: data.brand ?? null,
        is_branded: data.isBranded,
        is_for_sale: data.forSale,
        status: "PENDING", // ensure pending until admin approves
        images: data.images,
        user_id: Number((session.user as any).id),
        category_id: Number(data.categoryId),
        product_type_id: Number(data.productTypeId),
      },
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
    })

    return NextResponse.json({ success: true, product })
  } catch (error) {
    console.error("Create product error:", error)
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") || "APPROVED"
    const category = searchParams.get("category")
    const search = searchParams.get("search")

    const where: any = { status }

    if (category) {
      where.category = { slug: category }
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { brand_name: { contains: search, mode: "insensitive" } },
      ]
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
        productType: true,
        user: {
          select: {
            id: true,
            name: true,
            is_verified: true,
          },
        },
      },
      orderBy: { created_at: "desc" },
    })

    return NextResponse.json({ products })
  } catch (error) {
    console.error("Fetch products error:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
