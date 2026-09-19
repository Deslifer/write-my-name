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
//      Фото без записи в captions.json показываются без подписи — если
//      только в album.json не включён "captionsFromFilename" (см. ниже).
//   3.1. (Необязательно) чтобы подпись для фото без записи в captions.json
//      подставлялась автоматически из имени файла (например,
//      "оз. Мурбай.jpg" -> подпись "оз. Мурбай"; ведущий числовой префикс
//      вроде "01 " отбрасывается), добавьте в album.json
//        { "captionsFromFilename": true }
//   4. (Необязательно) киньте в папку альбома PDF-файл(ы) — на странице
//      альбома над каруселью появится кнопка со ссылкой на файл (открывается
//      в новой вкладке). Подпись кнопки по умолчанию — имя файла без
//      расширения; чтобы задать своё, добавьте в папку album.json вида
//        { "documents": { "decoding.pdf": "Расшифровка названия файлов" } }
//   5. (Необязательно) чтобы альбом НЕ отображался плиткой на странице
//      "История жизни через фотографии" (GalleryPage), но продолжал
//      открываться по прямой ссылке (например, если на него уже есть кнопка
//      в другом разделе сайта — карты, вырезки и т.п.), добавьте в
//      album.json { "hidden": true }.
//   6. (Необязательно) чтобы задать порядок альбомов, добавьте в album.json
//      число "order", например { "order": 3 } — чем меньше, тем раньше
//      альбом стоит на странице. "order" из album.json важнее префикса
//      "NN " в имени папки (префикс по-прежнему работает, но меняет
//      ссылку на альбом, а "order" — нет). Альбомы без порядка идут после
//      всех пронумерованных, по алфавиту.
//   7. Запустите `npm run dev` / `npm run build` — альбом появится сам.

import { readdirSync, statSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const ALBUMS_DIR = path.join(ROOT, 'public', 'albums')
const OUT_FILE = path.join(ROOT, 'src', 'data', 'albums.generated.json')

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp'])
const DOC_EXT = new Set(['.pdf'])

// "01_ozero-murbay.jpg" -> "ozero murbay": убирает расширение, ведущий
// числовой порядковый префикс и меняет "_"/"-" на пробелы. Используется для
// подписи PDF-кнопки без своей label в album.json, а также для подписей фото,
// когда в album.json стоит "captionsFromFilename": true.
function labelFromFilename(file) {
  const base = path.basename(file, path.extname(file))
  const withoutIndex = base.replace(/^\d+[\s._-]+/, '')
  return (withoutIndex || base).replace(/[_-]+/g, ' ').trim()
}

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

    let meta = {}
    const metaPath = path.join(folderPath, 'album.json')
    if (existsSync(metaPath)) {
      try {
        meta = JSON.parse(readFileSync(metaPath, 'utf-8'))
      } catch (e) {
        console.warn(`[build-albums] Не смог прочитать album.json в "${folderName}":`, e.message)
      }
    }

    const albumOrder = Number.isFinite(meta.order) ? meta.order : order

    const allFiles = readdirSync(folderPath)

    const files = allFiles
      .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
      .sort(naturalCompare)

    const photos = files.map((file) => ({
      src: `/albums/${encodeURIComponent(folderName)}/${encodeURIComponent(file)}`,
      caption: captions[file] || (meta.captionsFromFilename ? labelFromFilename(file) : ''),
    }))

    const docFiles = allFiles
      .filter((f) => DOC_EXT.has(path.extname(f).toLowerCase()))
      .sort(naturalCompare)

    const documents = docFiles.map((file) => ({
      src: `/albums/${encodeURIComponent(folderName)}/${encodeURIComponent(file)}`,
      label: meta.documents?.[file] || labelFromFilename(file),
    }))

    return {
      id: folderName,
      slug: encodeURIComponent(folderName),
      title,
      order: albumOrder !== null ? albumOrder : 1000 + i,
      hidden: Boolean(meta.hidden),
      photoCount: photos.length,
      cover: photos[0]?.src || null,
      stack: photos.slice(0, 3).map((p) => p.src),
      photos,
      documents,
    }
  })

  albums.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'ru'))
  return albums.filter((a) => a.photos.length > 0)
}

const albums = buildAlbums()

mkdirSync(path.dirname(OUT_FILE), { recursive: true })
writeFileSync(OUT_FILE, JSON.stringify(albums, null, 2) + '\n', 'utf-8')

console.log(`[build-albums] Готово: ${albums.length} альбом(ов), ${albums.reduce((s, a) => s + a.photoCount, 0)} фото -> ${path.relative(ROOT, OUT_FILE)}`)
