function BookList({ books, onEdit, onDelete, onNotify }) {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        const response = await fetch(`http://localhost:8081/api/books/${id}`, {
          method: 'DELETE',
        });
        const data = await response.json();

        if (data.success) {
          if (onNotify) onNotify(data.message || 'Book deleted successfully', 'success');
          onDelete();
        } else {
          if (onNotify) onNotify('Error: ' + (data.message || 'Delete failed'), 'error');
        }
      } catch (error) {
        if (onNotify) onNotify('Error: ' + error.message, 'error');
      }
    }
  };

  return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-8">
        {books.map((book) => (
            <div
                key={book.id}
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full overflow-hidden"
            >
              {/* Book Image & Badge */}
              <div className="relative h-64 bg-gray-100 overflow-hidden">
                {book.imageUrl ? (
                    <img
                        src={book.imageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x400?text=No+Cover';
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                      <span className="text-4xl mb-2">📚</span>
                      <span className="text-xs uppercase tracking-widest">No Image</span>
                    </div>
                )}

                {/* Stock Badge */}
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                    book.quantity > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {book.quantity > 0 ? `In Stock: ${book.quantity}` : 'Out of Stock'}
                </div>
              </div>

              {/* Book Info */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-2">
              <span className="text-[10px] uppercase tracking-wider text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded">
                {book.category || 'General'}
              </span>
                </div>

                <h3 className="text-lg font-bold text-gray-800 leading-tight mb-1 group-hover:text-blue-600 transition-colors">
                  {book.title}
                </h3>
                <p className="text-sm font-medium text-gray-500 mb-4">by {book.author}</p>

                <div className="space-y-2 text-sm text-gray-600 flex-grow">
                  <div className="flex justify-between border-b border-gray-50 pb-1">
                    <span className="text-gray-400">Publisher</span>
                    <span className="font-medium text-gray-700">{book.publisher || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-1">
                    <span className="text-gray-400">Year</span>
                    <span className="font-medium text-gray-700">{book.publishedYear || '—'}</span>
                  </div>
                  {book.description && (
                      <p className="text-xs text-gray-500 italic line-clamp-2 mt-3 bg-gray-50 p-2 rounded">
                        "{book.description}"
                      </p>
                  )}
                </div>

                {/* Actions Buttons */}
                <div className="flex gap-3 mt-6">
                  <button
                      onClick={() => onEdit(book)}
                      className="flex-[2] flex items-center justify-center gap-2 bg-slate-800 text-white py-2.5 rounded-xl hover:bg-blue-600 transition-all shadow-md hover:shadow-blue-200 text-sm font-semibold"
                  >
                    <span>Edit</span>
                  </button>
                  <button
                      onClick={() => handleDelete(book.id)}
                      className="flex-1 flex items-center justify-center bg-white border-2 border-red-50 text-red-500 py-2.5 rounded-xl hover:bg-red-500 hover:text-white transition-all text-sm font-semibold"
                      title="Delete book"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
        ))}
      </div>
  );
}

export default BookList;