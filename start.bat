@echo off
title ZeroToOffer Placement Prep Studio
cd /d "%~dp0"
echo Starting ZeroToOffer Placement Prep Studio on http://127.0.0.1:5050 ...
start "" http://127.0.0.1:5050
python server.py
pause
