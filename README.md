# Library Management System

A full-stack application for managing library books built with Spring Boot and React Vite.

## 📋 Project Overview

This project demonstrates a complete CRUD (Create, Read, Update, Delete) application with:
- **Backend**: Spring Boot REST API with MySQL database
- **Frontend**: React Vite application with Tailwind CSS
- **Features**: Book management, search functionality, form validation

## 🏗️ Architecture

```
┌─────────────────────┐
│   React Vite UI     │
│  (http://5173)      │
└──────────┬──────────┘
           │
        HTTP API
        (fetch)
           │
┌──────────▼──────────┐
│  Spring Boot API    │
│  (http://8080)      │
└──────────┬──────────┘
           │
       JPA/ORM
           │
┌──────────▼──────────┐
│  MySQL Database     │
│  (librarydb)        │
└─────────────────────┘
```

## 📁 Project Structure

```
week08/
├── library-backend/          # Spring Boot backend
│   ├── src/main/java/com/library/
│   │   ├── LibraryApplication.java
│   │   ├── controller/
│   │   ├── service/
│   │   ├── entity/
│   │   ├── repository/
│   │   ├── dto/
│   │   └── config/
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   └── README.md
│
├── library-frontend/         # React Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── README.md
│
├── setup_database.sql        # Database initialization script
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites
- Java JDK 21+
- Node.js 18+
- MySQL Server 5.7+
- Maven 3.8+

### 1. Setup Database

```bash
mysql -u root -p < setup_database.sql
```

### 2. Configure Backend

Edit `library-backend/src/main/resources/application.properties`:
```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 3. Run Backend

```bash
cd library-backend
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080/api`

### 4. Run Frontend (in new terminal)

```bash
cd library-frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 📚 Features Implemented

### ✅ Backend (Spring Boot)
- [x] REST API endpoints for CRUD operations
- [x] JPA/Hibernate ORM mapping
- [x] MySQL database integration
- [x] Data validation
- [x] Search functionality
- [x] Error handling
- [x] CORS configuration
- [x] JSON response formatting

### ✅ Frontend (React Vite)
- [x] Book list display with cards
- [x] Add new book form with validation
- [x] Edit book details
- [x] Delete book with confirmation
- [x] Search books by keyword
- [x] Book image display
- [x] Responsive design with Tailwind CSS
- [x] Loading states
- [x] Error handling

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/{id}` | Get specific book |
| POST | `/api/books` | Create new book |
| PUT | `/api/books/{id}` | Update book |
| DELETE | `/api/books/{id}` | Delete book |
| GET | `/api/books/search?keyword=...` | Search books |

## 📦 Sample Book Data

The database includes sample books:
- The Great Gatsby
- To Kill a Mockingbird
- 1984
- Pride and Prejudice
- The Catcher in the Rye
- The Lord of the Rings
- Harry Potter
- The Hobbit

## 🎨 UI Features

- Modern gradient header
- Responsive grid layout
- Card-based book display
- Modal forms for add/edit
- Search bar with clear button
- Delete confirmation dialog
- Loading indicators
- Error messages
- Image preview support
- Tailwind CSS styling

## 🔍 Search Capabilities

Search across:
- Book title
- Author name
- Category
- Publisher
- Case-insensitive matching

## ✔️ Validation

**Form Validation**:
- Title: Required (max 255 chars)
- Author: Required (max 150 chars)
- Quantity: Must be >= 0
- Published Year: Must be valid
- Image URL: Optional, must be valid URL

## 📊 Database Schema

```sql
CREATE TABLE books (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    publisher VARCHAR(150),
    published_year INT,
    quantity INT DEFAULT 0,
    description TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🛠️ Technology Stack

**Backend**:
- Spring Boot 3.2.0
- Spring Data JPA
- Hibernate ORM
- MySQL Connector/J
- Lombok
- Spring Validation

**Frontend**:
- React 18.2.0
- Vite 5.0.8
- Tailwind CSS 3.3.6
- Axios 1.6.2

## 📝 Configuration

### Backend (application.properties)
```properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/librarydb
spring.datasource.username=root
spring.jpa.hibernate.ddl-auto=update
```

### Frontend (vite.config.js)
```javascript
server.port=5173
```

## 🔐 CORS Settings

Frontend can connect from:
- `http://localhost:5173`
- `http://localhost:3000`

## 📖 Documentation

- [Backend README](library-backend/README.md)
- [Frontend README](library-frontend/README.md)
- [Database Setup](setup_database.sql)

## 🐛 Troubleshooting

### Backend won't start
- Ensure MySQL is running
- Check database credentials
- Verify port 8080 is available

### Frontend won't load
- Ensure Node.js is installed
- Run `npm install`
- Check backend is running

### Database issues
- Run setup script again
- Check MySQL user permissions
- Verify database exists

## 🎓 Learning Outcomes

After completing this project, you should understand:
- ✅ Building REST APIs with Spring Boot
- ✅ Database design and JPA mapping
- ✅ React component architecture
- ✅ Frontend-backend communication
- ✅ Form validation and error handling
- ✅ CORS and cross-origin requests
- ✅ CRUD operations
- ✅ Responsive web design

## 📬 Support

For issues or questions, refer to:
- Backend README: `library-backend/README.md`
- Frontend README: `library-frontend/README.md`
- Check browser console and server logs

## 📄 License

Educational project for learning purposes.
