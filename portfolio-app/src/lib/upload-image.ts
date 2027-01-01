// Browser-side helper for Admin image uploads. Large photos and screenshots are shrunk before sending,
// because Vercel rejects requests over 4.5 MB (the upload API accepts up to 4 MB).
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const SHRINK_ABOVE_BYTES = 1.5 * 1024 * 1024;
const MAX_WIDTH = 2400;
const MAX_HEIGHT = 8000; // full-page screenshots are tall

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

async function shrinkImage(file: File): Promise<Blob> {
  // Drawing a GIF on a canvas would drop its animation.
  if (file.size <= SHRINK_ABOVE_BYTES || file.type === "image/gif") return file;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return file; // the browser can't read it; the API explains which formats work
  }

  const scale = Math.min(1, MAX_WIDTH / bitmap.width, MAX_HEIGHT / bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return file;
  }
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  let smallest: Blob = file;
  for (const quality of [0.88, 0.75, 0.6]) {
    let blob = await canvasToBlob(canvas, "image/webp", quality);
    // Browsers that can't write WebP return a PNG instead.
    if (blob?.type !== "image/webp") blob = await canvasToBlob(canvas, "image/jpeg", quality);
    if (blob && blob.size < smallest.size) smallest = blob;
    if (smallest.size <= MAX_UPLOAD_BYTES) break;
  }
  return smallest;
}

/** Uploads one image and returns its URL. Throws an Error with a message that can be shown to the admin. */
export async function uploadImage(file: File): Promise<string> {
  const image = await shrinkImage(file);
  if (image.size > MAX_UPLOAD_BYTES) {
    throw new Error("Image is too large. Please use an image under 4 MB.");
  }

  const formData = new FormData();
  formData.append("file", image, file.name);
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data: { url?: string; error?: string } = await res.json().catch(() => ({}));

  if (res.status === 401) throw new Error("Your login has expired. Please log in again in a new tab, then retry.");
  if (!res.ok || !data.url) throw new Error(data.error || `Upload failed (error ${res.status}).`);
  return data.url;
}
