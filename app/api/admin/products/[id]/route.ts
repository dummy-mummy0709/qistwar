import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { z } from "zod"

const updateProductSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED", "NEEDS_CHANGES"]),
  moderationNote: z.string().optional(),
})

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    if (!(session.user as any).isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const body = await request.json()
    const { status, moderationNote } = updateProductSchema.parse(body)

    const product = await prisma.product.update({
      where: { id: Number(params.id) },
      data: { status, moderation_note: moderationNote ?? null },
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

    return NextResponse.json({ success: true, product: { ...product, id: String(product.id) } })
  } catch (error) {
    console.error("Update product status error:", error)
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}
