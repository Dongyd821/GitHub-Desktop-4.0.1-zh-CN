@echo off
setlocal
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Node.js 18 or later is required. https://nodejs.org/
  pause
  exit /b 1
)
node "%~dp0patch.cjs" install
set "patch_result=%errorlevel%"
pause
exit /b %patch_result%
