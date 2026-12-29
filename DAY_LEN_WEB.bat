@echo off
chcp 65001 >nul
title Day web Hoc Tieng Anh Khoi Nguyen len Vercel
cd /d "%~dp0"
set "GIT_SSH_COMMAND=C:/Windows/System32/OpenSSH/ssh.exe -o BatchMode=yes"

echo ========================================================
echo   DANG CAP NHAT WEB: hoctienganhkhoinguyen.vercel.app
echo ========================================================
echo.

echo [1/4] Kiem tra va tai ban sua moi nhat tu GitHub...
git pull --rebase origin main 2>nul
echo.

echo [2/4] Cai/kiem tra thu vien (neu co thay doi)...
if not exist "node_modules" (
  call npm.cmd install
  if errorlevel 1 goto :error
)

echo [3/4] Build kiem tra loi TypeScript va Vite...
call npm.cmd run build
if errorlevel 1 goto :error
echo.

echo [4/4] Day ban moi len Vercel Production...
call npx.cmd --yes vercel@latest deploy --prod --yes --scope toantranquocedu-boop
if errorlevel 1 goto :error
echo.

echo ========================================================
echo   XONG! Web da cap nhat tai:
echo   https://hoctienganhkhoinguyen.vercel.app
echo ========================================================
pause
exit /b 0

:error
echo.
echo [LOI] Co loi xay ra khi cap nhat. Anh chup man hinh nay gui em kiem tra nhe!
pause
exit /b 1
