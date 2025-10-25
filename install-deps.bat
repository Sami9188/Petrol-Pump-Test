@echo off
echo Installing dependencies...
call npm install --legacy-peer-deps --no-audit --loglevel=error
if %ERRORLEVEL% EQU 0 (
    echo Installation completed successfully!
    echo Starting development server...
    call npm run dev
) else (
    echo Installation failed with error code %ERRORLEVEL%
    pause
)

