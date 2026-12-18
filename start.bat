@echo off
cd /d "%~dp0"
echo Starting WarframeManager local server (with 1-click AlecaFrame sync)...
start "" "http://127.0.0.1:5500"
node server.js
pause
