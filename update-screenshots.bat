@echo off
echo =====================================
echo Screenshot Auto Update Tool
echo =====================================
echo.

echo Scanning images folder for screenshots...
echo.

:: Count screenshots
set count=0
for %%f in (images\screenshot*.jpg images\screenshot*.png) do (
    set /a count+=1
    echo Found: %%f
)

echo.
echo Total screenshots found: %count%
echo.

if %count%==0 (
    echo Error: No screenshot files found!
    echo Please ensure images folder contains screenshot1.jpg, screenshot2.jpg etc.
    pause
    exit /b 1
)

echo Generating screenshot HTML...
echo.

:: Generate screenshot HTML using Node.js script
node generate-screenshots.js

echo.
echo =====================================
echo Update Complete!
echo =====================================
echo.
echo Please check the generated HTML code above
echo and manually copy it to index.html
echo.
pause