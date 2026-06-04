const express = require('express');
const { spawn, execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

// Agregar carpeta bin al PATH para que yt-dlp encuentre ffmpeg
const BIN_DIR = path.join(__dirname, 'bin');
process.env.PATH = BIN_DIR + path.delimiter + process.env.PATH;

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Directorio de descargas temporales
const TMP_DIR = path.join(os.tmpdir(), 'yt-mp3-downloads');
if (!fs.existsSync(TMP_DIR)) {
  fs.mkdirSync(TMP_DIR, { recursive: true });
}

// Ruta al ejecutable yt-dlp
const YTDLP_PATH = path.join(__dirname, 'bin', 'yt-dlp.exe');

// Verificar si yt-dlp existe
function ytdlpExists() {
  return fs.existsSync(YTDLP_PATH);
}

// Obtener información del video
app.post('/api/info', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL requerida' });
  }

  if (!ytdlpExists()) {
    return res.status(500).json({ error: 'yt-dlp no encontrado. Por favor ejecuta setup.' });
  }

  const args = [
    '--dump-json',
    '--no-playlist',
    '--flat-playlist',
    url
  ];

  const proc = spawn(YTDLP_PATH, args);
  let data = '';
  let errorData = '';

  proc.stdout.on('data', (chunk) => { data += chunk; });
  proc.stderr.on('data', (chunk) => { errorData += chunk; });

  proc.on('close', (code) => {
    if (code !== 0) {
      console.error('yt-dlp error:', errorData);
      return res.status(400).json({ error: 'No se pudo obtener información del video. Verifica el link.' });
    }
    try {
      const info = JSON.parse(data.trim().split('\n')[0]);
      res.json({
        title: info.title || 'Sin título',
        duration: info.duration,
        thumbnail: info.thumbnail,
        uploader: info.uploader || info.channel || 'Desconocido'
      });
    } catch (e) {
      res.status(500).json({ error: 'Error al procesar información del video.' });
    }
  });
});

// Descargar MP3
app.post('/api/download', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL requerida' });
  }

  if (!ytdlpExists()) {
    return res.status(500).json({ error: 'yt-dlp no encontrado. Por favor ejecuta setup.' });
  }

  // Generar nombre de archivo con ID único como prefijo + título real
  const fileId = Date.now();
  const outputTemplate = path.join(TMP_DIR, `${fileId}_%(title)s.%(ext)s`);

  const args = [
    '--extract-audio',
    '--audio-format', 'mp3',
    '--audio-quality', '0',
    '--no-playlist',
    '--output', outputTemplate,
    '--no-mtime',
    '--restrict-filenames',
    url
  ];

  console.log('Descargando:', url);

  const proc = spawn(YTDLP_PATH, args);
  let errorData = '';

  proc.stderr.on('data', (chunk) => {
    errorData += chunk;
    console.error(chunk.toString());
  });

  proc.stdout.on('data', (chunk) => {
    console.log(chunk.toString());
  });

  proc.on('close', (code) => {
    if (code !== 0) {
      console.error('Error de yt-dlp:', errorData);
      // Intentar encontrar el archivo de todos modos
    }

    // Buscar el archivo MP3 generado (empieza con el fileId)
    const files = fs.readdirSync(TMP_DIR).filter(f => f.startsWith(`${fileId}_`));
    const mp3File = files.find(f => f.endsWith('.mp3'));

    if (!mp3File) {
      return res.status(500).json({ error: 'No se pudo descargar el audio. Verifica el link o intenta con otro video.' });
    }

    const filePath = path.join(TMP_DIR, mp3File);

    // Extraer el título real: quitar el prefijo "ID_" del nombre de archivo
    const titlePart = mp3File.replace(`${fileId}_`, '').replace(/\.mp3$/, '');
    // Reemplazar guiones bajos por espacios para que se vea bonito
    const downloadName = titlePart.replace(/_/g, ' ').trim() + '.mp3';

    console.log('Enviando archivo como:', downloadName);

    res.download(filePath, downloadName, (err) => {
      if (err) {
        console.error('Error enviando archivo:', err);
      }
      // Limpiar archivo temporal después de enviarlo
      setTimeout(() => {
        try {
          fs.unlinkSync(filePath);
        } catch (e) {}
      }, 5000);
    });
  });
});

// Verificar estado del sistema
app.get('/api/status', (req, res) => {
  res.json({
    ytdlp: ytdlpExists(),
    ready: ytdlpExists()
  });
});

app.listen(PORT, () => {
  console.log(`\n🎵 Descargador de Música YouTube → MP3`);
  console.log(`✅ Servidor corriendo en: http://localhost:${PORT}`);
  console.log(`\n📂 Directorio de trabajo: ${__dirname}`);
  console.log(`📦 yt-dlp: ${ytdlpExists() ? '✅ Listo' : '❌ No encontrado - ejecuta setup.bat'}\n`);
});
