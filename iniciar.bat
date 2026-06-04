@echo off
chcp 65001 >nul
cls
echo.
echo  ╔══════════════════════════════════════════════╗
echo  ║   🎵  YouTube MP3 Downloader - Iniciando   ║
echo  ╚══════════════════════════════════════════════╝
echo.

:: Verificar que yt-dlp existe
if not exist "bin\yt-dlp.exe" (
  echo  ❌ yt-dlp no encontrado. Ejecuta setup.bat primero.
  pause
  exit /b 1
)

:: Agregar bin al PATH para que yt-dlp pueda encontrar ffmpeg
set PATH=%~dp0bin;%PATH%

echo  ✅ Iniciando servidor en http://localhost:3000
echo  📂 Los MP3 se guardaran en tu carpeta de Descargas
echo.
echo  Presiona Ctrl+C para detener el servidor.
echo.

:: Abrir el navegador automaticamente
timeout /t 2 /nobreak >nul
start "" "http://localhost:3000"

:: Iniciar el servidor
node server.js
