// Сканирует public/albums/ и собирает src/data/albums.generated.json.
// Запускается автоматически перед `npm run dev` и `npm run build`
// (см. "predev"/"prebuild" в package.json) — вручную его запускать не нужно,
// но можно через `npm run albums`, если хочется обновить список сразу,
// не перезапуская dev-сервер.
//
// Как добавить альбом:
//   1. Создайте папку внутри public/albums/, например:
//        public/albums/Работа в архиве/
//      Необязательный порядковый префикс "NN " (два числа и пробел) в начале
//      имени папки задаёт порядок альбомов на странице и не показывается
//      в заголовке, например "05 Работа в архиве" -> заголовок "Работа в архиве".
//   2. Киньте туда фотографии (.jpg, .jpeg, .png, .webp) — сколько угодно.
//      Имена файлов определяют порядок фото внутри альбома (можно с
//      числовым префиксом: 01.jpg, 02.jpg...).
//   3. (Необязательно) добавьте в папку альбома файл captions.json вида
//        { "01.jpg": "Подпись к этому фото", "02.jpg": "..." }
//      Фото без записи в captions.json показываются без подписи.
//   4. Запустите `npm run dev` / `npm run build` — альбом появится сам.

import { readdirSync, statSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const ALBUMS_DIR = path.join(ROOT, 'public', 'albums')
const OUT_FILE = path.join(ROOT, 'src', 'data', 'albums.generated.json')

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp'])

function stripOrderPrefix(name) {
  const m = name.match(/^(\d+)\s+(.*)$/)
  if (m) return { order: parseInt(m[1], 10), title: m[2] }
  return { order: null, title: name }
}

// Natural sort so "2.jpg" comes before "10.jpg"
function naturalCompare(a, b) {
  return a.localeCompare(b, 'ru', { numeric: true, sensitivity: 'base' })
}

function buildAlbums() {
  if (!existsSync(ALBUMS_DIR)) {
    console.warn('[build-albums] public/albums не найдена — альбомов нет')
    return []
  }

  const entries = readdirSync(ALBUMS_DIR).filter((name) => {
    const full = path.join(ALBUMS_DIR, name)
    return statSync(full).isDirectory() && !name.startsWith('.')
  })

  const albums = entries.map((folderName, i) => {
    const folderPath = path.join(ALBUMS_DIR, folderName)
    const { order, title } = stripOrderPrefix(folderName)

    let captions = {}
    const captionsPath = path.join(folderPath, 'captions.json')
    if (existsSync(captionsPath)) {
      try {
        captions = JSON.parse(readFileSync(captionsPath, 'utf-8'))
      } catch (e) {
        console.warn(`[build-albums] Не смог прочитать captions.json в "${folderName}":`, e.message)
      }
    }

    const files = readdirSync(folderPath)
      .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
      .sort(naturalCompare)

    const photos = files.map((file) => ({
      src: `/albums/${encodeURIComponent(folderName)}/${encodeURIComponent(file)}`,
      caption: captions[file] || '',
    }))

    return {
      id: folderName,
      slug: encodeURIComponent(folderName),
      title,
      order: order !== null ? order : 1000 + i,
      photoCount: photos.length,
      cover: photos[0]?.src || null,
      stack: photos.slice(0, 3).map((p) => p.src),
      photos,
    }
  })

  albums.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'ru'))
  return albums.filter((a) => a.photos.length > 0)
}

const albums = buildAlbums()

mkdirSync(path.dirname(OUT_FILE), { recursive: true })
writeFileSync(OUT_FILE, JSON.stringify(albums, null, 2) + '\n', 'utf-8')

console.log(`[build-albums] Готово: ${albums.length} альбом(ов), ${albums.reduce((s, a) => s + a.photoCount, 0)} фото -> ${path.relative(ROOT, OUT_FILE)}`)
