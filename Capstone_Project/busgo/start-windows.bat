@echo off
cd /d "%~dp0"
start "BusGo backend" cmd /k "cd backend && mvn spring-boot:run"
start "BusGo frontend" cmd /k "cd frontend && npm install && npm run dev"
echo User page:  http://localhost:5173/
echo Admin page: http://localhost:5173/admin.html
pause
