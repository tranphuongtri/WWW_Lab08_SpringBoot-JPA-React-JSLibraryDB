/* Create Database */
CREATE DATABASE IF NOT EXISTS librarydb;
USE librarydb;

/* Drop existing table if it exists */
DROP TABLE IF EXISTS books;

/* Create Books Table */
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

/* Insert Sample Data */
INSERT INTO books (title, author, category, publisher, published_year, quantity, description, image_url) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', 'Scribner', 1925, 5, 'A classic novel of the American Dream.', 'https://images-na.ssl-images-amazon.com/images/P/0743273567.01.L.jpg'),
('To Kill a Mockingbird', 'Harper Lee', 'Fiction', 'J.B. Lippincott', 1960, 3, 'A gripping tale of racial injustice and childhood innocence.', 'https://images-na.ssl-images-amazon.com/images/P/0061120894.01.L.jpg'),
('1984', 'George Orwell', 'Dystopian', 'Secker & Warburg', 1949, 4, 'A dystopian novel about totalitarianism.', 'https://images-na.ssl-images-amazon.com/images/P/0451524934.01.L.jpg'),
('Pride and Prejudice', 'Jane Austen', 'Romance', 'T. Egerton', 1813, 6, 'A romantic novel of manners and marriage.', 'https://images-na.ssl-images-amazon.com/images/P/0141439513.01.L.jpg'),
('The Catcher in the Rye', 'J.D. Salinger', 'Fiction', 'Little, Brown', 1951, 2, 'The tale of a teenager''s journey through New York City.', 'https://images-na.ssl-images-amazon.com/images/P/0316769174.01.L.jpg'),
('The Lord of the Rings', 'J.R.R. Tolkien', 'Fantasy', 'Allen & Unwin', 1954, 8, 'An epic fantasy adventure in Middle-earth.', 'https://images-na.ssl-images-amazon.com/images/P/054792217X.01.L.jpg'),
('Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', 'Fantasy', 'Bloomsbury', 1997, 10, 'The beginning of a magical adventure.', 'https://images-na.ssl-images-amazon.com/images/P/043965548X.01.L.jpg'),
('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 'Allen & Unwin', 1937, 7, 'A prequel to The Lord of the Rings.', 'https://images-na.ssl-images-amazon.com/images/P/054792223X.01.L.jpg');

/* Display all books */
SELECT * FROM books;
