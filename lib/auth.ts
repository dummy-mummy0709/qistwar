import { prisma } from "./prisma"
import bcrypt from "bcryptjs"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import crypto from "crypto"

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hashedPassword: string) {
  try {
    return await bcrypt.compare(password, hashedPassword)
  } catch (error) {
    console.error("Password verification error:", error)
    return false
  }
}

export async function createSession(userId: number) {
  try {
    const token = crypto.randomUUID()
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

    await prisma.session.create({
      data: {
        id: token,
        user_id: userId,
        expires_at: expiresAt,
      },
    })

    cookies().set("session", token, {
      expires: expiresAt,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    })
  } catch (error) {
    console.error("Session creation failed:", error)
    throw new Error("Failed to create session")
  }
}

export async function getSession() {
  const sessionToken = cookies().get("session")?.value
  if (!sessionToken) return null

  const session = await prisma.session.findUnique({
    where: { id: sessionToken },
    include: { user: true },
  })

  if (!session || session.expires_at < new Date()) {
    return null
  }

  return session
}

export async function requireAuth() {
  const session = await getSession()
  if (!session) {
    redirect("/login")
  }
  return session
}

export async function requireAdmin() {
  const session = await requireAuth()
  if (!session.user.is_admin) {
    redirect("/")
  }
  return session
}

export async function logout() {
  const sessionToken = cookies().get("session")?.value
  if (sessionToken) {
    await prisma.session
      .delete({
        where: { id: sessionToken },
      })
      .catch(() => {})
  }

  cookies().delete("session")
  redirect("/login")
}
