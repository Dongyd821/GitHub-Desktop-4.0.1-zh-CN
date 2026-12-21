@echo off
setlocal
node "%~dp0patch.cjs" restore
set "patch_result=%errorlevel%"
pause
exit /b %patch_result%
