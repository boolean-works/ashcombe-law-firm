import "server-only"
import { UPLOAD } from "@/lib/schemas"

/** Checks declared type, size and the file's leading bytes (so a renamed .exe can't pass as a PDF). */
export async function inspectFiles(files: File[]): Promise<{ ok: true; buffers: Buffer[] } | { ok: false; error: string }> {
  if (files.length > UPLOAD.maxFiles) return { ok: false, error: `Send up to ${UPLOAD.maxFiles} files` }
  const total = files.reduce((s, f) => s + f.size, 0)
  if (total > UPLOAD.maxTotal) return { ok: false, error: "Files are too large in total" }
  const buffers: Buffer[] = []
  for (const f of files) {
    if (!UPLOAD.types[f.type]) return { ok: false, error: `${f.name}: file type not accepted` }
    const buf = Buffer.from(await f.arrayBuffer())
    const head = buf.subarray(0, 8)
    const pdf = head.subarray(0, 4).toString("latin1") === "%PDF"
    const png = head.equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    const jpg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff
    const zip = head[0] === 0x50 && head[1] === 0x4b && head[2] === 0x03 && head[3] === 0x04
    const matches = { "application/pdf": pdf, "image/png": png, "image/jpeg": jpg, "application/vnd.openxmlformats-officedocument.wordprocessingml.document": zip }[f.type]
    if (!matches) return { ok: false, error: `${f.name}: the file contents don't match its type` }
    buffers.push(buf)
  }
  return { ok: true, buffers }
}
