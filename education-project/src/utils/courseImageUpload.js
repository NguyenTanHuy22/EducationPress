import { registerUploadedCourseImage } from './courseImageRegistry.js'

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

/**
 * Upload ảnh lên thư mục public/ khi chạy `npm run dev` (API Vite).
 * Trả về { ok, imageKey, url } hoặc { ok: false, message }.
 */
export async function uploadCourseImageFile(file) {
  if (!file) {
    return { ok: false, message: 'Chưa chọn file.' }
  }

  if (!file.type.startsWith('image/')) {
    return { ok: false, message: 'File phải là ảnh (jpg, png, webp...).' }
  }

  const maxSize = 5 * 1024 * 1024
  if (file.size > maxSize) {
    return { ok: false, message: 'Ảnh tối đa 5MB.' }
  }

  const dataUrl = await readFileAsDataUrl(file)
  const base64 = String(dataUrl).split(',')[1]
  const ext = file.name.includes('.')
    ? file.name.split('.').pop().toLowerCase()
    : 'jpg'

  try {
    const response = await fetch('/api/admin/upload-course-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ base64, ext }),
    })

    const result = await response.json()

    if (!response.ok || !result.ok) {
      return {
        ok: false,
        message: result.message ?? 'Upload thất bại. Chạy npm run dev để dùng tính năng này.',
      }
    }

    registerUploadedCourseImage(result.imageKey, result.url)
    return result
  } catch {
    return {
      ok: false,
      message: 'Không kết nối được server upload. Hãy chạy npm run dev.',
    }
  }
}
