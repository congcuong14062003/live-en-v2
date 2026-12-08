@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Quiz Dien Tu Ngu Phap - Tu Dong - 8096
set "PORT=8096"
set "QUIZ_HOST=127.0.0.1"
echo Man quiz: http://127.0.0.1:8096/live.html
echo Dieu khien: http://127.0.0.1:8096/admin.html
echo Quiz tu dong chay. Giu cua so nay mo; Ctrl+C de tat.
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:8096/live.html'"
if exist "%~dp0runtime\node.exe" (
  "%~dp0runtime\node.exe" server.js
) else (
  node server.js
)
pause
