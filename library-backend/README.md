# Library Management System - Backend

Spring Boot REST API for Library Management

## Project Structure

```
library-backend/
├── src/
│   ├── main/
│   │   ├── java/com/library/
│   │   │   ├── LibraryApplication.java
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   │   └── BookController.java
│   │   │   ├── entity/
│   │   │   │   └── Book.java
│   │   │   ├── repository/
│   │   │   │   └── BookRepository.java
│   │   │   ├── service/
│   │   │   │   └── BookService.java
│   │   │   └── dto/
│   │   │       └── BookDTO.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
└── pom.xml
```

## Technologies Used

- **Spring Boot 3.2.0** - Web framework
- **Spring Data JPA** - ORM
- **MySQL 8.0** - Database
- **Lombok** - Code generation
- **Validation** - Data validation

## Prerequisites

- Java 21 or higher
- Maven 3.8.0 or higher
- MySQL Server 5.7 or higher

## Setup Instructions

### 1. Database Setup

Execute the SQL script to create the database and tables:

```bash
mysql -u root -p < ../setup_database.sql
```

Or manually run the SQL commands in your MySQL client.

### 2. Configure Database Connection

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/librarydb?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 3. Build the Project

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

Or:

```bash
java -jar target/library-backend-1.0.jar
```

The backend API will be available at: `http://localhost:8080/api`

## API Endpoints

### Books Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/{id}` | Get book by ID |
| POST | `/api/books` | Create a new book |
| PUT | `/api/books/{id}` | Update a book |
| DELETE | `/api/books/{id}` | Delete a book |
| GET | `/api/books/search?keyword=...` | Search books |
| GET | `/api/books/search/title?title=...` | Search by title |

## API Request/Response Examples

### Create Book
```bash
POST /api/books
Content-Type: application/json

{
  "title": "Spring Boot Guide",
  "author": "John Doe",
  "category": "Technology",
  "publisher": "Tech Press",
  "publishedYear": 2023,
  "quantity": 5,
  "description": "A comprehensive guide to Spring Boot",
  "imageUrl": "https://example.com/image.jpg"
}
```

## Validation Rules

- `title` - Required, max 255 characters
- `author` - Required, max 150 characters
- `category` - Optional, max 100 characters
- `publisher` - Optional, max 150 characters
- `publishedYear` - Optional, must be valid year
- `quantity` - Must be >= 0
- `description` - Optional, text
- `imageUrl` - Optional, valid URL

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:5173` (Vite default port)
- `http://localhost:3000` (React default port)

## Logging

- Log level: INFO
- SQL logging: DEBUG (disabled by default)

## Error Handling

All endpoints return JSON responses with the following format:

```json
{
  "success": true/false,
  "data": {...},
  "message": "Success or error message"
}
```

## Troubleshooting

### Database Connection Issues
- Ensure MySQL is running
- Check database username and password
- Verify database exists (run setup script)

### Port Already in Use
- Change port in `application.properties`: `server.port=8081`

### Validation Errors
- Check request body format
- Ensure required fields are provided
