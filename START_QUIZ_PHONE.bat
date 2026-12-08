@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Quiz Dien Tu Ngu Phap - Dien Thoai - 8096
set "PORT=8096"
set "QUIZ_HOST=0.0.0.0"
echo Dong cua so START_QUIZ.bat neu dang chay truoc khi mo che do nay.
echo Dia chi DIEN THOAI se duoc in ben duoi. Chon dia chi Wi-Fi / Ethernet.
echo May tinh va dien thoai can cung Wi-Fi. Giu cua so nay mo.
echo Dieu khien tren may tinh: http://127.0.0.1:8096/admin.html
if exist "%~dp0runtime\node.exe" (
  "%~dp0runtime\node.exe" server.js
) else (
  node server.js
)
pause
