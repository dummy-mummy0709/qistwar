import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const productTypes = await prisma.productType.findMany({
      orderBy: { name: "asc" },
    })

    return NextResponse.json({ productTypes })
  } catch (error) {
    console.error("Fetch product types error:", error)
    return NextResponse.json({ error: "Failed to fetch product types" }, { status: 500 })
  }
}
