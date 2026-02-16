@echo off
echo ===================================================
echo Enable Windows Long Path Support
echo ===================================================
echo.
echo This script will enable long path support in Windows.
echo You need to run this as Administrator.
echo.
echo Press any key to continue or Ctrl+C to cancel...
pause > nul

echo.
echo Adding registry key...
reg add "HKLM\SYSTEM\CurrentControlSet\Control\FileSystem" /v LongPathsEnabled /t REG_DWORD /d 1 /f

if %ERRORLEVEL% EQU 0 (
    echo.
    echo SUCCESS! Long path support has been enabled.
    echo.
    echo IMPORTANT: You need to RESTART your computer for changes to take effect.
    echo.
    echo After restart, you can run the backend normally.
) else (
    echo.
    echo ERROR: Failed to enable long path support.
    echo Make sure you run this script as Administrator:
    echo Right-click this file and select "Run as administrator"
)

echo.
pause
