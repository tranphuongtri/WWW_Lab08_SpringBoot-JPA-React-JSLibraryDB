import { useEffect, useState } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import SearchBar from './components/SearchBar';
import './index.css';

function App() {
  const [books, setBooks] = useState([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  // Hiển thị thông báo dạng Toast nổi
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const loadBooks = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8081/api/books');
      const data = await response.json();
      if (data.success) {
        setBooks(data.data);
        setSearchResults(null);
      } else {
        showNotification('Failed to fetch library data', 'error');
      }
    } catch (error) {
      showNotification('Server connection failed: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleEditBook = (book) => {
    setSelectedBook(book);
    setIsFormVisible(true);
  };

  const handleSearch = async (keyword) => {
    if (!keyword.trim()) {
      setSearchResults(null);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8081/api/books/search?keyword=${encodeURIComponent(keyword)}`);
      const data = await response.json();
      if (data.success) {
        setSearchResults(data.data);
      }
    } catch (error) {
      showNotification('Search error: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const displayBooks = searchResults !== null ? searchResults : books;

  return (
      <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
        {/* Toast Notification */}
        {notification && (
            <div className="fixed top-6 right-6 z-[100] animate-bounce-in">
              <div className={`px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border ${
                  notification.type === 'error'
                      ? 'bg-white border-red-100 text-red-600'
                      : 'bg-white border-emerald-100 text-emerald-600'
              }`}>
                <span className="text-xl">{notification.type === 'error' ? '❌' : '✅'}</span>
                <span className="font-bold text-sm tracking-wide">{notification.message}</span>
              </div>
            </div>
        )}

        {/* Hero Section */}
        <header className="relative bg-slate-900 pt-16 pb-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <h1 className="text-5xl font-black text-white tracking-tight mb-4">
                  Grand <span className="text-blue-400">Library</span>
                </h1>
                <p className="text-slate-400 text-lg max-w-md">
                  A sophisticated way to manage and organize your literary collection.
                </p>
              </div>

              <button
                  onClick={() => { setSelectedBook(null); setIsFormVisible(true); }}
                  className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-blue-900/20 flex items-center gap-3 overflow-hidden active:scale-95"
              >
                <span className="relative z-10">Create New Entry</span>
                <span className="text-xl relative z-10">＋</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 -mt-16 pb-20">
          {/* Search & Filter Component */}
          <SearchBar onSearch={handleSearch} onClear={() => setSearchResults(null)} />

          <div className="mt-12">
            {/* Section Title */}
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-black text-slate-800 uppercase tracking-widest text-sm">
                {searchResults !== null ? 'Search Results' : 'Catalog Overview'}
              </h2>
              <div className="h-px flex-grow bg-slate-200"></div>
              <span className="text-slate-400 font-bold text-sm">{displayBooks.length} Books</span>
            </div>

            {/* Loading Grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[1, 2, 3].map(i => (
                      <div key={i} className="h-96 bg-slate-200 rounded-3xl animate-pulse"></div>
                  ))}
                </div>
            ) : (
                <>
                  {displayBooks.length > 0 ? (
                      <BookList
                          books={displayBooks}
                          onEdit={handleEditBook}
                          onDelete={loadBooks}
                          onNotify={showNotification}
                      />
                  ) : (
                      <div className="py-24 text-center bg-white rounded-[40px] border-2 border-dashed border-slate-200">
                        <span className="text-6xl block mb-6">🏜️</span>
                        <h3 className="text-xl font-bold text-slate-800">Your library is empty</h3>
                        <p className="text-slate-500 mt-2">Try adding a new book or clearing your search filters.</p>
                      </div>
                  )}
                </>
            )}
          </div>
        </main>

        {/* Modal Form */}
        {isFormVisible && (
            <BookForm
                book={selectedBook}
                onClose={() => { setIsFormVisible(false); loadBooks(); }}
                onNotify={showNotification}
            />
        )}
      </div>
  );
}

export default App;