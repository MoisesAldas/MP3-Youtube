# 🎵 YouTube MP3 Downloader

Descarga música de YouTube en formato MP3 directamente a tu computadora, desde una interfaz web local con diseño moderno.

## ✨ Características

- 🎵 Convierte cualquier video de YouTube a MP3
- 🔍 Vista previa del video antes de descargar (título, miniatura, duración)
- 📁 El archivo se descarga con el **nombre real de la canción**
- 🕓 Historial de descargas recientes
- 🌙 Diseño dark mode con glassmorphism y animaciones
- ⚡ Servidor local con Node.js + Express

## 🛠️ Requisitos

- [Node.js](https://nodejs.org/) v14 o superior
- Windows 10/11

## 🚀 Instalación

### 1. Clona el repositorio

```bash
git clone https://github.com/MoisesAldas/MP3-Youtube.git
cd MP3-Youtube
```

### 2. Ejecuta el instalador automático

Haz doble clic en **`setup.bat`**

Este script descarga automáticamente:
- ✅ `yt-dlp.exe` — para descargar el audio de YouTube
- ✅ `ffmpeg.exe` — para convertir a MP3
- ✅ Dependencias de Node.js (`npm install`)

### 3. Inicia la aplicación

Haz doble clic en **`iniciar.bat`**

Se abrirá automáticamente en tu navegador en `http://localhost:3000`

## 📖 Uso

1. Pega el link de YouTube en el input
2. (Opcional) Clic en **🔍 Info** para ver detalles del video
3. Clic en **⬇️ Descargar MP3**
4. El archivo MP3 se guardará en tu carpeta de **Descargas** con el nombre de la canción

## 📂 Estructura del proyecto

```
MP3-Youtube/
├── server.js          ← Backend Node.js + Express
├── package.json
├── setup.bat          ← Instalador automático (primera vez)
├── iniciar.bat        ← Iniciar la aplicación
└── public/
    └── index.html     ← Frontend (UI)
```

## ⚙️ Tecnologías

| Parte | Tecnología |
|---|---|
| Backend | Node.js + Express |
| Descarga | yt-dlp |
| Conversión | ffmpeg |
| Frontend | HTML + CSS + JavaScript |

## ⚠️ Nota

Este proyecto es solo para uso personal. Respeta los derechos de autor de los artistas. 🎶
