import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { getAdminSession } from "@/lib/auth";

// Only real image formats are accepted (no SVG: it can carry scripts). The file extension is taken
// from the detected type, never from the uploaded file name.
const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

// Vercel rejects request bodies over 4.5 MB, so keep uploads below that.
const MAX_BYTES = 4 * 1024 * 1024;

// Checks the file's first bytes, so a renamed non-image file is rejected even if it claims to be an image.
function sniffImageType(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  if (buf.toString("ascii", 0, 4) === "GIF8") return "image/gif";
  if (buf.toString("ascii", 4, 8) === "ftyp" && /^avi[fs]$/.test(buf.toString("ascii", 8, 12))) return "image/avif";
  return null;
}

export async function POST(req: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Image is too large. Please upload an image under 4 MB." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const type = sniffImageType(buffer);
    if (!type || !ALLOWED_TYPES[type]) {
      return NextResponse.json({ error: "Please upload a JPG, PNG, WebP, GIF or AVIF image." }, { status: 400 });
    }

    const filename = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ALLOWED_TYPES[type]}`;

    // On Vercel: store in Vercel Blob (Vercel → Storage → Blob, connected to this project).
    if (process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL) {
      try {
        const blob = await put(`uploads/${filename}`, buffer, { access: "public", contentType: type });
        return NextResponse.json({ success: true, url: blob.url });
      } catch (blobError) {
        console.error("Vercel Blob upload failed:", blobError);
        const reason = blobError instanceof Error ? blobError.message : "Unknown error";
        // Only the logged-in admin gets this far, so the real reason is safe to show.
        const error = /no blob credentials|no read-write token/i.test(reason)
          ? "Image storage is not set up. In Vercel, open Storage → create a public Blob store and connect it to this project, then redeploy."
          : /private/i.test(reason)
            ? "The connected Blob store is private. In Vercel, open Storage → create a public Blob store, connect it to this project, then redeploy."
            : `Image storage error: ${reason}`;
        return NextResponse.json({ error }, { status: 500 });
      }
    }

    // Local development: save into public/uploads.
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), buffer);
    return NextResponse.json({ success: true, url: `/uploads/${filename}` });
  } catch (error) {
    console.error("POST /api/upload error:", error);
    return NextResponse.json({ error: "Failed to process upload" }, { status: 500 });
  }
}
