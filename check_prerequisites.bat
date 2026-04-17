@echo off
echo ========================================
echo Library Management System - Setup Guide
echo ========================================
echo.

REM Check if MySQL is installed
echo Checking MySQL installation...
mysql --version > nul 2>&1
if errorlevel 1 (
    echo [ERROR] MySQL is not installed or not in PATH
    echo Please install MySQL and add it to PATH
    pause
    exit /b 1
)
echo [OK] MySQL found

REM Check if Java is installed
echo.
echo Checking Java installation...
java -version > nul 2>&1
if errorlevel 1 (
    echo [ERROR] Java is not installed or not in PATH
    echo Please install Java JDK 21 and add it to PATH
    pause
    exit /b 1
)
echo [OK] Java found

REM Check if Maven is installed
echo.
echo Checking Maven installation...
mvn --version > nul 2>&1
if errorlevel 1 (
    echo [WARNING] Maven is not installed or not in PATH
    echo You can still proceed but will need to use Maven manually
)
echo [OK] Maven found

REM Check if Node.js is installed
echo.
echo Checking Node.js installation...
node --version > nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js 18+ and add it to PATH
    pause
    exit /b 1
)
echo [OK] Node.js found

echo.
echo ========================================
echo All prerequisites are installed!
echo ========================================
echo.
echo Next steps:
echo 1. Open MySQL Command Line or MySQL Workbench
echo 2. Execute the SQL script: setup_database.sql
echo 3. Update database password in library-backend/src/main/resources/application.properties
echo 4. Run the backend: mvn spring-boot:run (in library-backend folder)
echo 5. Run the frontend: npm run dev (in library-frontend folder)
echo 6. Open browser at http://localhost:5173
echo.
pause
