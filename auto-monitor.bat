@echo off
title Screenshot Auto Monitor
echo ========================================
echo      Screenshot Auto Monitor
echo ========================================
echo.
echo This will monitor the images folder and
echo automatically update HTML when screenshots
echo are added or removed.
echo.
echo Press Ctrl+C to stop monitoring
echo ========================================
echo.

:monitor_loop
echo [%time%] Checking for screenshot changes...

:: Count current screenshots
set current_count=0
for %%f in (images\screenshot*.jpg images\screenshot*.png) do (
    set /a current_count+=1
)

:: Check if count file exists
if not exist screenshot_count.txt (
    echo %current_count% > screenshot_count.txt
    echo [%time%] Initial count: %current_count% screenshots
    goto update_html
)

:: Read previous count
set /p previous_count=<screenshot_count.txt

:: Compare counts
if %current_count% neq %previous_count% (
    echo [%time%] Screenshot count changed: %previous_count% -> %current_count%
    echo %current_count% > screenshot_count.txt
    goto update_html
)

echo [%time%] No changes detected (%current_count% screenshots)
goto wait_and_repeat

:update_html
echo [%time%] Updating HTML...
node file-watcher.js --once
if errorlevel 1 (
    echo [%time%] Error: Failed to update HTML
) else (
    echo [%time%] Success: HTML updated automatically
)

:wait_and_repeat
timeout /t 10 /nobreak >nul
goto monitor_loop