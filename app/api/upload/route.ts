import { NextResponse } from "next/server"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const files = formData.getAll("files") as File[]
    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 })
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
    if (!cloudName) {
      return NextResponse.json({ error: "Cloudinary not configured" }, { status: 500 })
    }

    const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET
    if (!uploadPreset) {
      return NextResponse.json({ error: "Upload preset missing" }, { status: 500 })
    }

    const urls: string[] = []

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer()
      const buffer = new Uint8Array(arrayBuffer)

      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: (() => {
          const fd = new FormData()
          fd.append("file", new Blob([buffer], { type: file.type }))
          fd.append("upload_preset", uploadPreset)
          return fd
        })(),
      })

      if (!res.ok) {
        const err = await res.text()
        console.error("Cloudinary upload failed:", err)
        return NextResponse.json({ error: "Image upload failed" }, { status: 502 })
      }

      const json = (await res.json()) as { secure_url?: string }
      if (!json.secure_url) {
        return NextResponse.json({ error: "Invalid upload response" }, { status: 502 })
      }
      urls.push(json.secure_url)
    }

    return NextResponse.json({ urls })
  } catch (e) {
    console.error("Upload error:", e)
    return NextResponse.json({ error: "Upload error" }, { status: 500 })
  }
}