# Library Management System - Complete Setup Guide

## 🎯 Quick Start (5-10 minutes)

### Step 1: Verify Prerequisites ✓

**Windows:**
```bash
check_prerequisites.bat
```

**Mac/Linux:**
```bash
bash check_prerequisites.sh
```

**Or manually check:**
- Java 21: `java -version`
- Maven: `mvn --version`
- Node.js: `node --version`
- MySQL: `mysql --version`

---

## 🗄️ Step 2: Setup Database

### Option A: Using MySQL Command Line

```bash
mysql -u root -p
```

Then paste contents of `setup_database.sql`

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server
3. File → Open SQL Script → select `setup_database.sql`
4. Execute (Ctrl+Shift+Enter or Cmd+Shift+Enter)

### Option C: Command Line

```bash
mysql -u root -p < setup_database.sql
```

---

## 🔧 Step 3: Configure Backend

### Update Database Password

Edit: `library-backend/src/main/resources/application.properties`

```properties
# Change this line with your MySQL password:
spring.datasource.password=YOUR_PASSWORD_HERE
```

Example:
```properties
spring.datasource.password=mysql123
```

---

## 🚀 Step 4: Start Backend

### Terminal 1: Backend

```bash
cd library-backend
mvn clean install
mvn spring-boot:run
```

**Expected Output:**
```
Started LibraryApplication in X.XXX seconds
```

**Backend URL:** `http://localhost:8080/api`

---

## 💻 Step 5: Start Frontend

### Terminal 2: Frontend (new terminal window)

```bash
cd library-frontend
npm install
npm run dev
```

**Expected Output:**
```
Local:   http://localhost:5173/
```

**Frontend URL:** `http://localhost:5173`

---

## 📱 Step 6: Open Application

Open your browser and go to: **http://localhost:5173**

You should see:
- 📚 Library Management header
- ➕ Add New Book button
- 🔍 Search bar
- List of sample books

---

## ✅ Testing the Application

### 1. View Books
- Page should display 8 sample books
- Books show title, author, category, quantity

### 2. Search Books
- Try searching: "Harry" → should find Harry Potter
- Try searching: "Fiction" → should find multiple books
- Click Clear to reset search

### 3. Add New Book
1. Click "➕ Add New Book"
2. Fill in form:
   - Title: "My Test Book"
   - Author: "Test Author"
   - Category: "Testing"
   - Quantity: 5
3. Click "Add Book"
4. Should see success message
5. New book appears in list

### 4. Edit Book
1. Click "✏️ Edit" on any book
2. Change some values
3. Click "Update Book"
4. Changes should be reflected

### 5. Delete Book
1. Click "🗑️ Delete" on any book
2. Confirm deletion
3. Book should be removed from list

### 6. Image Display
1. Books with image URLs should show covers
2. Click on image to verify it loads correctly

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "Connection refused"**
```
✓ Check MySQL is running
✓ Verify database credentials in application.properties
✓ Ensure librarydb database exists
```

**Error: "Port 8080 already in use"**
```
✓ Change port in application.properties:
  server.port=8081
```

**Error: "Table doesn't exist"**
```
✓ Run setup_database.sql script
✓ Check database name: librarydb
```

### Frontend Issues

**Error: "Cannot GET /api/books"**
```
✓ Ensure backend is running on http://localhost:8080
✓ Check backend logs for errors
✓ Clear browser cache (Ctrl+Shift+Delete)
```

**Error: "Module not found"**
```
✓ Run: npm install
✓ Delete node_modules: rm -rf node_modules
✓ Run: npm install again
```

**Port 5173 already in use**
```
✓ Kill existing process
✓ Or start on different port: npm run dev -- --port 5174
```

---

## 📁 Project Structure Quick Reference

```
week08/
├── README.md (main project info)
├── setup_database.sql (database script)
├── check_prerequisites.bat (Windows checker)
├── check_prerequisites.sh (Mac/Linux checker)
│
├── library-backend/
│   ├── src/main/java/com/library/
│   │   ├── LibraryApplication.java (main app)
│   │   ├── controller/BookController.java (API endpoints)
│   │   ├── service/BookService.java (business logic)
│   │   ├── entity/Book.java (database model)
│   │   └── repository/BookRepository.java (database queries)
│   ├── src/main/resources/
│   │   └── application.properties (configuration)
│   ├── pom.xml (Maven dependencies)
│   └── README.md (backend docs)
│
└── library-frontend/
    ├── src/components/
    │   ├── BookList.jsx (display books)
    │   ├── BookForm.jsx (add/edit form)
    │   └── SearchBar.jsx (search feature)
    ├── src/App.jsx (main component)
    ├── src/index.css (styles)
    ├── vite.config.js (Vite config)
    ├── tailwind.config.js (CSS config)
    ├── package.json (dependencies)
    └── README.md (frontend docs)
```

---

## 🔗 API Reference

### Get All Books
```
GET http://localhost:8080/api/books
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "category": "Fiction",
      "publisher": "Scribner",
      "publishedYear": 1925,
      "quantity": 5,
      "description": "...",
      "imageUrl": "..."
    }
  ],
  "message": "Books retrieved successfully"
}
```

### Search Books
```
GET http://localhost:8080/api/books/search?keyword=Fiction
```

### Create Book
```
POST http://localhost:8080/api/books
Content-Type: application/json

{
  "title": "New Book",
  "author": "Author Name",
  "category": "Fiction",
  "publisher": "Publisher",
  "publishedYear": 2024,
  "quantity": 10,
  "description": "Description",
  "imageUrl": "https://example.com/image.jpg"
}
```

### Update Book
```
PUT http://localhost:8080/api/books/{id}
```

### Delete Book
```
DELETE http://localhost:8080/api/books/{id}
```

---

## 📚 Sample Data

The database includes these pre-loaded books:
1. The Great Gatsby (5 copies)
2. To Kill a Mockingbird (3 copies)
3. 1984 (4 copies)
4. Pride and Prejudice (6 copies)
5. The Catcher in the Rye (2 copies)
6. The Lord of the Rings (8 copies)
7. Harry Potter and the Philosopher's Stone (10 copies)
8. The Hobbit (7 copies)

---

## 💡 Tips & Tricks

**Backend Development:**
- Logs are shown in terminal
- Check database: `mysql -u root -p -e "USE librarydb; SELECT * FROM books;"`
- Hot reload enabled with Maven
- API documentation available with Swagger (can be added)

**Frontend Development:**
- Hot reload enabled automatically
- Browser DevTools helpful for debugging
- React Developer Tools extension recommended
- Network tab shows API calls

**Testing:**
- Use Postman or Insomnia to test API endpoints
- Check browser console for frontend errors
- Check backend logs for server errors

---

## 🎓 Learning Resources

**Spring Boot:**
- Official: https://spring.io/projects/spring-boot
- Tutorials: https://www.baeldung.com

**React:**
- Official: https://react.dev
- Vite: https://vitejs.dev

**Tailwind CSS:**
- Official: https://tailwindcss.com
- Documentation: https://tailwindcss.com/docs

**MySQL:**
- Official: https://www.mysql.com
- Tutorials: https://www.w3schools.com/sql

---

## ✨ Features Checklist

- [x] Database schema created
- [x] Backend REST API implemented
- [x] Frontend UI components created
- [x] CRUD operations working
- [x] Search functionality
- [x] Form validation
- [x] Error handling
- [x] Responsive design
- [x] Sample data loaded
- [x] Documentation complete

---

## 📞 Support

If you encounter issues:

1. **Check logs:** Look at terminal output
2. **Review docs:** Check backend/frontend README.md
3. **Verify setup:** Ensure all prerequisites installed
4. **Clear cache:** Delete node_modules, rebuild
5. **Restart services:** Stop and restart backend/frontend

---

Good luck! 🚀 Happy coding!
