@echo off
title Screenshot Auto System
cls
echo.
echo  ███████  ██████ ██████  ███████ ███████ ███    ██ 
echo  ██      ██      ██   ██ ██      ██      ████   ██ 
echo  ███████ ██      ██████  █████   █████   ██ ██  ██ 
echo       ██ ██      ██   ██ ██      ██      ██  ██ ██ 
echo  ███████  ██████ ██   ██ ███████ ███████ ██   ████ 
echo.
echo  Auto Screenshot Management System
echo  =====================================
echo.
echo  Please choose an option:
echo.
echo  [1] Run once - Update HTML now
echo  [2] Start monitoring - Auto update when files change
echo  [3] Start JavaScript dynamic loading (recommended)
echo  [4] Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto run_once
if "%choice%"=="2" goto start_monitor
if "%choice%"=="3" goto dynamic_info
if "%choice%"=="4" goto exit
goto invalid

:run_once
echo.
echo Running one-time update...
node file-watcher.js --once
pause
goto menu

:start_monitor
echo.
echo Starting file monitoring...
echo Press Ctrl+C to stop
node file-watcher.js
pause
goto menu

:dynamic_info
echo.
echo ========================================
echo  JavaScript Dynamic Loading (Recommended)
echo ========================================
echo.
echo This method is already integrated into your website!
echo.
echo How it works:
echo - JavaScript automatically detects available screenshots
echo - No need for manual HTML updates
echo - Works in real-time when page loads
echo - Simply add new screenshot files to images folder
echo.
echo Steps to add new screenshots:
echo 1. Copy new screenshot files to 'images' folder
echo 2. Name them: screenshot9.jpg, screenshot10.jpg, etc.
echo 3. Refresh your website - new screenshots appear automatically!
echo.
echo No additional setup required!
echo.
pause
goto menu

:invalid
echo.
echo Invalid choice. Please enter 1, 2, 3, or 4.
pause
goto menu

:menu
cls
goto :eof

:exit
echo.
echo Thank you for using Screenshot Auto System!
exit /b 0