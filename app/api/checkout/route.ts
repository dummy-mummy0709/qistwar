import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getToken } from "next-auth/jwt"

export async function POST(req: Request) {
  const token = await getToken({ req: req as any, secret: process.env.NEXTAUTH_SECRET })
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const method = String(body.method || "").toUpperCase() as "COD" | "BANK" | "JAZZCASH" | "EASYPAISA"
  if (!method || !["COD", "BANK", "JAZZCASH", "EASYPAISA"].includes(method)) {
    return NextResponse.json({ error: "Invalid method" }, { status: 400 })
  }

  const cart = await prisma.cart.findFirst({
    where: { user_id: Number(token.id) },
    include: { items: true },
  })
  if (!cart || cart.items.length === 0) return NextResponse.json({ error: "Cart is empty" }, { status: 400 })

  const total = cart.items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0)

  const order = await prisma.order.create({
    data: {
      user_id: Number(token.id),
      total,
      method,
      status: method === "COD" || method === "BANK" ? "PENDING" : "PENDING",
    },
  })

  const payment = await prisma.payment.create({
    data: {
      order_id: order.id,
      provider: method,
      status: method === "COD" || method === "BANK" ? "INITIATED" : "INITIATED",
      reference: method === "BANK" ? (body.bankReference ?? null) : null,
    },
  })

  // Clear cart after creating order
  await prisma.cartItem.deleteMany({ where: { cart_id: cart.id } })

  if (method === "JAZZCASH" || method === "EASYPAISA") {
    // Return placeholder init URL; integrate real SDK later
    const redirectUrl = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/checkout/redirect/${order.id}`
    return NextResponse.json({ success: true, orderId: order.id, paymentId: payment.id, initUrl: redirectUrl })
  }

  return NextResponse.json({ success: true, orderId: order.id, paymentId: payment.id })
}