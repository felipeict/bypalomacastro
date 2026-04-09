/**
 * SCRIPT DE OPTIMIZACIÓN DE IMÁGENES
 * Convierte JPEGs a WebP y optimiza el peso
 *
 * USO:
 * 1. npm install
 * 2. npm run optimize
 */

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

// Configuración
const CONFIG = {
  inputDir: "./imgs",
  outputDir: "./imgs/optimized",
  quality: 85,
  maxWidth: 1920,
  formats: ["webp", "jpeg"], // Generar ambos formatos
};

// Colores para consola
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  red: "\x1b[31m",
};

console.log(`${colors.cyan}
╔═══════════════════════════════════════════╗
║   OPTIMIZADOR DE IMÁGENES                 ║
║   By Paloma Castro Landing Page           ║
╚═══════════════════════════════════════════╝
${colors.reset}`);

// Crear carpeta de salida si no existe
if (!fs.existsSync(CONFIG.outputDir)) {
  fs.mkdirSync(CONFIG.outputDir, { recursive: true });
  console.log(
    `${colors.green}✓ Carpeta creada: ${CONFIG.outputDir}${colors.reset}`,
  );
}

// Obtener todas las imágenes
const images = fs
  .readdirSync(CONFIG.inputDir)
  .filter((file) => /\.(jpe?g|png)$/i.test(file))
  .filter((file) => file !== "optimized"); // Ignorar carpeta optimized

if (images.length === 0) {
  console.log(
    `${colors.yellow}⚠ No se encontraron imágenes para optimizar${colors.reset}`,
  );
  process.exit(0);
}

console.log(
  `\n${colors.cyan}📸 Imágenes encontradas: ${images.length}${colors.reset}\n`,
);

// Función para obtener tamaño de archivo
function getFileSize(filePath) {
  const stats = fs.statSync(filePath);
  return (stats.size / 1024).toFixed(2); // KB
}

// Función para optimizar imagen
async function optimizeImage(filename) {
  const inputPath = path.join(CONFIG.inputDir, filename);
  const nameWithoutExt = path.parse(filename).name;

  const originalSize = getFileSize(inputPath);

  console.log(`${colors.yellow}⏳ Procesando: ${filename}${colors.reset}`);

  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();

    // Redimensionar si es muy grande
    let resizeOptions = {};
    if (metadata.width > CONFIG.maxWidth) {
      resizeOptions.width = CONFIG.maxWidth;
    }

    // Generar WebP (principal)
    const webpPath = path.join(CONFIG.outputDir, `${nameWithoutExt}.webp`);
    await image
      .resize(resizeOptions)
      .webp({ quality: CONFIG.quality })
      .toFile(webpPath);

    const webpSize = getFileSize(webpPath);

    // Generar JPEG optimizado (fallback)
    const jpegPath = path.join(CONFIG.outputDir, `${nameWithoutExt}.jpeg`);
    await image
      .resize(resizeOptions)
      .jpeg({ quality: CONFIG.quality, mozjpeg: true })
      .toFile(jpegPath);

    const jpegSize = getFileSize(jpegPath);

    // Calcular ahorros
    const webpSavings = (
      ((originalSize - webpSize) / originalSize) *
      100
    ).toFixed(1);
    const jpegSavings = (
      ((originalSize - jpegSize) / originalSize) *
      100
    ).toFixed(1);

    console.log(`${colors.green}✓ ${filename}${colors.reset}`);
    console.log(`  Original: ${originalSize} KB`);
    console.log(
      `  WebP: ${webpSize} KB (${colors.green}-${webpSavings}%${colors.reset})`,
    );
    console.log(
      `  JPEG: ${jpegSize} KB (${colors.green}-${jpegSavings}%${colors.reset})`,
    );
    console.log("");

    return {
      original: parseFloat(originalSize),
      webp: parseFloat(webpSize),
      jpeg: parseFloat(jpegSize),
      success: true,
    };
  } catch (error) {
    console.log(
      `${colors.red}✗ Error procesando ${filename}: ${error.message}${colors.reset}\n`,
    );
    return { success: false };
  }
}

// Procesar todas las imágenes
async function processAll() {
  let totalOriginal = 0;
  let totalWebP = 0;
  let totalJPEG = 0;
  let successCount = 0;

  for (const image of images) {
    const result = await optimizeImage(image);

    if (result.success) {
      totalOriginal += result.original;
      totalWebP += result.webp;
      totalJPEG += result.jpeg;
      successCount++;
    }
  }

  // Resumen final
  console.log(`${colors.cyan}
╔═══════════════════════════════════════════╗
║   RESUMEN DE OPTIMIZACIÓN                 ║
╚═══════════════════════════════════════════╝${colors.reset}

${colors.green}✓ Imágenes procesadas: ${successCount}/${images.length}${colors.reset}

📊 Tamaños totales:
   Original: ${totalOriginal.toFixed(2)} KB
   WebP:     ${totalWebP.toFixed(2)} KB
   JPEG:     ${totalJPEG.toFixed(2)} KB

💾 Ahorro total:
   WebP: ${colors.green}-${(((totalOriginal - totalWebP) / totalOriginal) * 100).toFixed(1)}%${colors.reset} (${(totalOriginal - totalWebP).toFixed(2)} KB)
   JPEG: ${colors.green}-${(((totalOriginal - totalJPEG) / totalOriginal) * 100).toFixed(1)}%${colors.reset} (${(totalOriginal - totalJPEG).toFixed(2)} KB)

${colors.cyan}📁 Archivos guardados en: ${CONFIG.outputDir}${colors.reset}

${colors.yellow}
⚠️  PRÓXIMOS PASOS:
1. Revisa las imágenes en imgs/optimized/
2. Si se ven bien, mueve los archivos .webp y .jpeg a imgs/
3. Actualiza las rutas en index.html si es necesario
4. Elimina los archivos originales pesados
${colors.reset}
    `);
}

// Ejecutar
processAll().catch((error) => {
  console.error(`${colors.red}Error fatal: ${error.message}${colors.reset}`);
  process.exit(1);
});
