import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

// Отключаем внутренний кэш sharp, чтобы Windows не блокировала файлы
sharp.cache(false);

// 📁 Папка для сканирования
const TARGET_DIR = './src/assets/images';

const VALID_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];
const MAX_WIDTH = 2000;

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      const ext = path.extname(fullPath).toLowerCase();
      if (VALID_EXTENSIONS.includes(ext)) {
        arrayOfFiles.push(fullPath);
      }
    }
  });

  return arrayOfFiles;
}

function formatBytes(bytes) {
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();

  try {
    // 💡 Читаем файл через Node.js (это полностью решает проблему с русскими буквами на Windows)
    const inputBuffer = fs.readFileSync(filePath);
    const originalSize = inputBuffer.length;

    let pipeline = sharp(inputBuffer).rotate();

    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });

    if (ext === '.jpg' || ext === '.jpeg') {
      pipeline = pipeline.jpeg({ quality: 80, mozjpeg: true });
    } else if (ext === '.png') {
      pipeline = pipeline.png({ quality: 80, compressionLevel: 8 });
    } else if (ext === '.webp') {
      pipeline = pipeline.webp({ quality: 80 });
    }

    const outputBuffer = await pipeline.toBuffer();

    if (outputBuffer.length < originalSize) {
      fs.writeFileSync(filePath, outputBuffer);
      const savedPercent = (((originalSize - outputBuffer.length) / originalSize) * 100).toFixed(1);
      console.log(
        `✅ ${filePath}: ${(originalSize / 1024).toFixed(0)} KB -> ${(outputBuffer.length / 1024).toFixed(0)} KB (-${savedPercent}%)`,
      );
      return { originalSize, newSize: outputBuffer.length };
    } else {
      console.log(`⏩ ${filePath}: уже оптимизирован`);
      return { originalSize, newSize: originalSize };
    }
  } catch (err) {
    const size = fs.existsSync(filePath) ? fs.statSync(filePath).size : 0;
    console.error(`❌ Ошибка при обработке ${filePath}:`, err.message);
    return { originalSize: size, newSize: size };
  }
}

async function main() {
  console.log(`🔍 Сканирование папки: ${TARGET_DIR} ...\n`);
  const files = getAllFiles(TARGET_DIR);

  if (files.length === 0) {
    console.log('Картинки не найдены.');
    return;
  }

  console.log(`Найдено картинок: ${files.length}. Начинаем сжатие...\n`);

  let totalOriginal = 0;
  let totalNew = 0;

  for (const file of files) {
    const res = await compressImage(file);
    totalOriginal += res.originalSize;
    totalNew += res.newSize;
  }

  const totalSaved = totalOriginal - totalNew;
  const totalPercent =
    totalOriginal > 0 ? (((totalOriginal - totalNew) / totalOriginal) * 100).toFixed(1) : 0;

  console.log('\n======================================');
  console.log(`🎉 Готово!`);
  console.log(`Было:  ${formatBytes(totalOriginal)}`);
  console.log(`Стало: ${formatBytes(totalNew)}`);
  console.log(`Сэкономлено: ${formatBytes(totalSaved)} (-${totalPercent}%)`);
  console.log('======================================');
}

main();
