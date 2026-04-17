import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bookAPI = {
  // Get all books
  getAllBooks: () => apiClient.get('/books'),

  // Get book by ID
  getBookById: (id) => apiClient.get(`/books/${id}`),

  // Create new book
  createBook: (bookData) => apiClient.post('/books', bookData),

  // Update book
  updateBook: (id, bookData) => apiClient.put(`/books/${id}`, bookData),

  // Delete book
  deleteBook: (id) => apiClient.delete(`/books/${id}`),

  // Search books
  searchBooks: (keyword) => apiClient.get('/books/search', { params: { keyword } }),
};

export default apiClient;
