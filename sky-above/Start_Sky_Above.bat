@echo off
rem ================================================================
rem  Start Sky Above: double-click me.
rem  1) starts the little helper (a minimized PowerShell window)
rem  2) opens the widget as a small app window in Microsoft Edge
rem  Keep this file, sky-above.html and sky-above-helper.ps1 in the same folder.
rem ================================================================
cd /d "%~dp0"
start "Sky Above helper" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sky-above-helper.ps1"
timeout /t 2 /nobreak >nul
start "" msedge --app=http://localhost:8787/ --window-size=560,470
