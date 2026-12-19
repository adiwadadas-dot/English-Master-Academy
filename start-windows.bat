@echo off
setlocal EnableExtensions
chcp 65001 >nul 2>nul
title English Master Academy v2.0 - Local Server
cd /d "%~dp0"

set "APP_URL=http://localhost:3000"
set "FORCE_BUILD=0"
set "MODE=server"
if /i "%~1"=="rebuild" set "FORCE_BUILD=1"
if /i "%~1"=="--rebuild" set "FORCE_BUILD=1"
if /i "%~1"=="direct" set "MODE=direct"
if /i "%~1"=="--direct" set "MODE=direct"

echo ================================================================
echo   English Master Academy v2.0 - Learn English A0 to C1 (Arabic UI)
echo   232 lessons - 2,110 exercises - 2,579 vocabulary - Offline PWA
echo   Local Server + Wi-Fi / Hotspot Sharing + Presentation Deck
echo ================================================================
echo.

if "%MODE%"=="direct" goto :open_direct

rem --- Node.js check ---
where node >nul 2>nul
if errorlevel 1 goto :no_node
set "NODE_MAJOR=0"
for /f "tokens=1 delims=." %%v in ('node -p "process.versions.node"') do set "NODE_MAJOR=%%v"
if "%NODE_MAJOR%"=="" set "NODE_MAJOR=0"
if %NODE_MAJOR% LSS 14 goto :old_node

rem --- core files sanity check (js\data.js can be rebuilt, so it is checked later) ---
set "CORE_MISSING=0"
if not exist "index.html" set "CORE_MISSING=1"
if not exist "js\app.js" set "CORE_MISSING=1"
if not exist "css\styles.css" set "CORE_MISSING=1"
if not exist "server.js" set "CORE_MISSING=1"
if "%CORE_MISSING%"=="1" goto :missing_core
if not exist "css\design-v2.css" echo [i] Note: css\design-v2.css not found - the base design will be used.
if not exist "presentation.html" echo [i] Note: presentation.html not found - the app still works normally.

rem --- optional argument: "start-windows.bat rebuild" forces a data rebuild ---
if "%FORCE_BUILD%"=="1" goto :build

rem --- rebuild js\data.js automatically if it is missing or older than tools\levels or tools\podcast ---
node -e "const fs=require('fs'),p=require('path');const d=path.join('js','data.js');if(!fs.existsSync(d)||fs.statSync(d).size<1000)process.exit(1);const dirs=[path.join('tools','levels'),path.join('tools','podcast')].filter(x=>fs.existsSync(x));if(!dirs.length)process.exit(0);const dt=fs.statSync(d).mtimeMs;let newest=0;dirs.forEach(dir=>fs.readdirSync(dir).filter(f=>f.endsWith('.js')||f.endsWith('.json')).forEach(f=>{newest=Math.max(newest,fs.statSync(p.join(dir,f)).mtimeMs);}));process.exit(newest>dt?1:0)"
if errorlevel 1 goto :build
if not exist "js\data.js" goto :build
goto :start_server

:build
echo [*] Rebuilding js\data.js from tools\levels ...
if not exist "tools\build-data.js" goto :no_builder
node "tools\build-data.js"
if errorlevel 1 goto :build_failed
echo [OK] js\data.js rebuilt successfully.
echo.
goto :start_server

:no_builder
if not exist "js\data.js" goto :fatal_nodata
echo [i] tools\build-data.js not found - using the existing js\data.js.
echo.
goto :start_server

:build_failed
if not exist "js\data.js" goto :fatal_nodata
echo [!] Build failed - continuing with the existing js\data.js.
echo.
goto :start_server

:fatal_nodata
echo [!] Could not build js\data.js and no existing copy was found.
echo     Make sure tools\build-data.js and tools\levels\*.js are intact.
echo.
pause
exit /b 1

:start_server
echo [*] Starting local server, checking Internet, and opening the browser...
echo     Home page   : %APP_URL%/
echo     Presentation: %APP_URL%/presentation.html
echo     Press Ctrl+C in this window to stop the server.
echo.
node "%~dp0server.js"
set "EXITCODE=%errorlevel%"
echo.
if not "%EXITCODE%"=="0" echo [!] Server exited with code %EXITCODE%.
echo [i] Server stopped. Run this file again to restart, or close this window.
echo.
pause
exit /b 0

:open_direct
echo [*] Opening index.html directly in your default browser...
echo     Everything works offline except the embedded YouTube videos.
echo     The presentation deck works too: presentation.html
echo.
start "" "%~dp0index.html"
exit /b 0

:no_node
echo [!] Node.js was not found on this PC.
echo     The app still works by opening index.html directly.
echo     Install Node.js from https://nodejs.org to use the local server,
echo     Wi-Fi sharing, and full offline PWA mode.
echo.
start "" "%~dp0index.html"
pause
exit /b 0

:old_node
echo [!] Node.js 14 or newer is required ^(found v%NODE_MAJOR%^).
echo     Opening index.html directly instead...
echo.
start "" "%~dp0index.html"
pause
exit /b 0

:missing_core
echo [!] Some core application files are missing:
if not exist "index.html" echo     - index.html
if not exist "js\app.js" echo     - js\app.js
if not exist "css\styles.css" echo     - css\styles.css
if not exist "server.js" echo     - server.js
echo     - js\data.js (rebuilt automatically when tools\levels exists)
echo.
echo     Please restore the complete application folder and try again.
echo.
pause
exit /b 1
