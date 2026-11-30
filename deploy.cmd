@echo off
rem Rebuild the single-file site and put it into the repo root (what GitHub Pages serves).
cd /d "%~dp0"
copy /Y index.source.html index.html >nul
call npm ci
if errorlevel 1 goto :fail
call npm run build
if errorlevel 1 goto :fail
copy /Y dist\index.html index.html >nul
echo Built: index.html is now the production bundle.
goto :eof
:fail
echo Build failed, index.html left untouched.
exit /b 1
