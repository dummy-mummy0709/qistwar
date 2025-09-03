import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getToken } from "next-auth/jwt"

export async function GET(req: Request) {
  const token = await getToken({ req: req as any, secret: process.env.NEXTAUTH_SECRET })
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const cart = await prisma.cart.findFirst({
    where: { user_id: Number(token.id) },
    include: { items: true },
  })
  return NextResponse.json({ cart: cart ?? { items: [] } })
}

export async function POST(req: Request) {
  const token = await getToken({ req: req as any, secret: process.env.NEXTAUTH_SECRET })
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const body = await req.json()
  const { productId, quantity, price } = body
  if (!productId || !quantity || !price) return NextResponse.json({ error: "Invalid payload" }, { status: 400 })

  let cart = await prisma.cart.findFirst({ where: { user_id: Number(token.id) } })
  if (!cart) {
    cart = await prisma.cart.create({ data: { user_id: Number(token.id) } })
  }

  const item = await prisma.cartItem.upsert({
    where: { cart_id_product_id: { cart_id: cart.id, product_id: productId } },
    update: { quantity: { increment: quantity } },
    create: { cart_id: cart.id, product_id: productId, quantity, price },
  })
  return NextResponse.json({ success: true, item })
}

export async function DELETE(req: Request) {
  const token = await getToken({ req: req as any, secret: process.env.NEXTAUTH_SECRET })
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  await prisma.cartItem.deleteMany({ where: { cart: { user_id: Number(token.id) } } })
  return NextResponse.json({ success: true })
}