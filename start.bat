@echo off
chcp 65001 >nul
echo ==========================================
echo    EnglishReader 本地启动器
echo ==========================================
echo.
echo 正在启动本地服务器...
echo.
echo 请稍候，浏览器即将自动打开...
echo.

:: 使用Python启动简单HTTP服务器
cd /d "%~dp0dist"
start /b python -m http.server 8080 >nul 2>&1

:: 等待服务器启动
timeout /t 2 /nobreak >nul

:: 打开浏览器
start http://localhost:8080

echo ==========================================
echo 服务器已启动！
echo 访问地址: http://localhost:8080
echo ==========================================
echo.
echo 按任意键关闭服务器...
pause >nul

:: 关闭Python服务器
taskkill /f /im python.exe >nul 2>&1
echo 服务器已关闭。
