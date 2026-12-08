@echo off
chcp 65001 >nul
cd /d "%~dp0"
powershell.exe -NoProfile -File "%~dp0tools\build-voices.ps1"
if errorlevel 1 echo Khong tao duoc giong doc. Kiem tra thong bao phia tren.
pause
