#!/bin/bash

echo "========================================"
echo "Library Management System - Setup Guide"
echo "========================================"
echo ""

# Check if MySQL is installed
echo "Checking MySQL installation..."
if ! command -v mysql &> /dev/null; then
    echo "[ERROR] MySQL is not installed"
    echo "Please install MySQL and add it to PATH"
    exit 1
fi
echo "[OK] MySQL found"

# Check if Java is installed
echo ""
echo "Checking Java installation..."
if ! command -v java &> /dev/null; then
    echo "[ERROR] Java is not installed"
    echo "Please install Java JDK 21 and add it to PATH"
    exit 1
fi
echo "[OK] Java found"

# Check if Maven is installed
echo ""
echo "Checking Maven installation..."
if ! command -v mvn &> /dev/null; then
    echo "[WARNING] Maven is not installed"
    echo "You can still proceed but will need to use Maven manually"
fi
echo "[OK] Maven found"

# Check if Node.js is installed
echo ""
echo "Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed"
    echo "Please install Node.js 18+ and add it to PATH"
    exit 1
fi
echo "[OK] Node.js found"

echo ""
echo "========================================"
echo "All prerequisites are installed!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Open MySQL Command Line or MySQL Workbench"
echo "2. Execute the SQL script: setup_database.sql"
echo "3. Update database password in library-backend/src/main/resources/application.properties"
echo "4. Run the backend: mvn spring-boot:run (in library-backend folder)"
echo "5. Run the frontend: npm run dev (in library-frontend folder)"
echo "6. Open browser at http://localhost:5173"
echo ""
