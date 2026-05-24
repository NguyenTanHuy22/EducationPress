import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(__dirname, 'public')

function getNextCourseImageName(ext) {
  const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(ext) ? ext : 'jpg'
  const suffix = safeExt === 'jpeg' ? 'jpg' : safeExt
  const files = fs.existsSync(publicDir) ? fs.readdirSync(publicDir) : []
  const pattern = /^featuredcourses_img(\d+)\.(jpg|jpeg|png|webp)$/i
  let max = 0

  for (const file of files) {
    const match = file.match(pattern)
    if (match) {
      max = Math.max(max, Number(match[1]))
    }
  }

  const next = max + 1
  const padded = String(next).padStart(2, '0')
  const filename = `featuredcourses_img${padded}.${suffix}`
  const imageKey = `featuredcourses_img${padded}`

  return { filename, imageKey, url: `/${filename}` }
}

function courseImageUploadPlugin() {
  return {
    name: 'course-image-upload',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url !== '/api/admin/upload-course-image' || req.method !== 'POST') {
          next()
          return
        }

        let body = ''

        req.on('data', (chunk) => {
          body += chunk
        })

        req.on('end', () => {
          try {
            const payload = JSON.parse(body)
            const base64 = payload.base64
            const ext = String(payload.ext ?? 'jpg')
              .toLowerCase()
              .replace(/[^a-z]/g, '')

            if (!base64) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: false, message: 'Thiếu dữ liệu ảnh.' }))
              return
            }

            if (!fs.existsSync(publicDir)) {
              fs.mkdirSync(publicDir, { recursive: true })
            }

            const { filename, imageKey, url } = getNextCourseImageName(ext)
            const buffer = Buffer.from(base64, 'base64')
            fs.writeFileSync(path.join(publicDir, filename), buffer)

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, imageKey, url, filename }))
          } catch (error) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                ok: false,
                message: error.message ?? 'Lỗi khi lưu ảnh.',
              }),
            )
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), courseImageUploadPlugin()],
})
