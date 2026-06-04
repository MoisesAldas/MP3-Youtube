@echo off
chcp 65001 >nul
cls
echo.
echo  ╔══════════════════════════════════════════════╗
echo  ║   🎵  YouTube MP3 Downloader - Setup        ║
echo  ╚══════════════════════════════════════════════╝
echo.

:: Crear carpeta bin
if not exist "bin" mkdir bin

echo  [1/3] Descargando yt-dlp...
powershell -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe' -OutFile 'bin\yt-dlp.exe' -UseBasicParsing}"
if exist "bin\yt-dlp.exe" (
  echo  ✅ yt-dlp descargado correctamente
) else (
  echo  ❌ Error al descargar yt-dlp. Verifica tu conexion a internet.
  pause
  exit /b 1
)

echo.
echo  [2/3] Instalando dependencias de Node.js...
call npm install
if %errorlevel% neq 0 (
  echo  ❌ Error al instalar dependencias npm
  pause
  exit /b 1
)
echo  ✅ Dependencias instaladas

echo.
echo  [3/3] Verificando ffmpeg...
where ffmpeg >nul 2>&1
if %errorlevel% equ 0 (
  echo  ✅ ffmpeg encontrado en el sistema
) else (
  echo  ⚠️  ffmpeg no encontrado. Descargando ffmpeg...
  powershell -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip' -OutFile 'bin\ffmpeg.zip' -UseBasicParsing}"
  if exist "bin\ffmpeg.zip" (
    powershell -Command "Expand-Archive -Path 'bin\ffmpeg.zip' -DestinationPath 'bin\ffmpeg-tmp' -Force"
    for /f "delims=" %%i in ('dir /b /s "bin\ffmpeg-tmp\*.exe" ^| findstr "\\bin\\ffmpeg.exe"') do (
      copy "%%i" "bin\ffmpeg.exe" >nul 2>&1
    )
    if exist "bin\ffmpeg.exe" (
      echo  ✅ ffmpeg descargado y listo
    ) else (
      echo  ⚠️  No se pudo extraer ffmpeg automaticamente.
      echo      Descargalo manualmente de https://ffmpeg.org/download.html
      echo      y pon ffmpeg.exe en la carpeta "bin"
    )
    rmdir /s /q "bin\ffmpeg-tmp" 2>nul
    del "bin\ffmpeg.zip" 2>nul
  ) else (
    echo  ⚠️  No se pudo descargar ffmpeg. La conversion de audio podria fallar.
    echo      Descargalo de https://ffmpeg.org y agrega ffmpeg.exe a la carpeta "bin"
  )
)

echo.
echo  ══════════════════════════════════════════════
echo  ✅ INSTALACION COMPLETA
echo  ══════════════════════════════════════════════
echo.
echo  Para iniciar el programa, ejecuta: iniciar.bat
echo.
pause
