import { useEffect, useState } from 'react';

function BookForm({ book, onClose, onNotify }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    publisher: '',
    publishedYear: new Date().getFullYear(),
    quantity: 0,
    description: '',
    imageUrl: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        category: book.category || '',
        publisher: book.publisher || '',
        publishedYear: book.publishedYear || new Date().getFullYear(),
        quantity: book.quantity || 0,
        description: book.description || '',
        imageUrl: book.imageUrl || '',
      });
    }
  }, [book]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (formData.quantity < 0) newErrors.quantity = 'Quantity cannot be negative';
    if (formData.publishedYear && (formData.publishedYear < 1000 || formData.publishedYear > new Date().getFullYear())) {
      newErrors.publishedYear = 'Invalid year';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: (name === 'quantity' || name === 'publishedYear')
          ? (value === '' ? '' : parseInt(value))
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const url = book ? `http://localhost:8081/api/books/${book.id}` : 'http://localhost:8081/api/books';
      const method = book ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        onNotify?.(data.message || 'Success!', 'success');
        onClose();
      } else {
        setSubmitError(data.message || 'Operation failed');
      }
    } catch (error) {
      setSubmitError('Server error: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (error) => `
    w-full px-4 py-2.5 bg-gray-50 border rounded-xl transition-all duration-200 outline-none
    ${error ? 'border-red-500 focus:ring-2 focus:ring-red-100' : 'border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50'}
  `;

  const labelClass = "block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1";

  return (
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">
              {book ? '✏️ Edit Book' : '✨ Add New Book'}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors text-2xl">×</button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 overflow-y-auto custom-scrollbar">
            {submitError && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium flex items-center gap-2">
                  ⚠️ {submitError}
                </div>
            )}

            <div className="space-y-5">
              {/* Title */}
              <div>
                <label className={labelClass}>Book Title</label>
                <input
                    type="text" name="title" value={formData.title} onChange={handleChange}
                    className={inputClass(errors.title)} placeholder="Enter book title..."
                />
                {errors.title && <p className="text-red-500 text-xs mt-1.5 ml-1 font-medium">{errors.title}</p>}
              </div>

              {/* Author */}
              <div>
                <label className={labelClass}>Author</label>
                <input
                    type="text" name="author" value={formData.author} onChange={handleChange}
                    className={inputClass(errors.author)} placeholder="Full name of author"
                />
                {errors.author && <p className="text-red-500 text-xs mt-1.5 ml-1 font-medium">{errors.author}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Category</label>
                  <input
                      type="text" name="category" value={formData.category} onChange={handleChange}
                      className={inputClass()} placeholder="Fiction, Tech..."
                  />
                </div>
                <div>
                  <label className={labelClass}>Publisher</label>
                  <input
                      type="text" name="publisher" value={formData.publisher} onChange={handleChange}
                      className={inputClass()} placeholder="Company name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Year</label>
                  <input
                      type="number" name="publishedYear" value={formData.publishedYear} onChange={handleChange}
                      className={inputClass(errors.publishedYear)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Stock Quantity</label>
                  <input
                      type="number" name="quantity" value={formData.quantity} onChange={handleChange}
                      className={inputClass(errors.quantity)}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Description</label>
                <textarea
                    name="description" value={formData.description} onChange={handleChange}
                    className={`${inputClass()} resize-none`} rows="3" placeholder="Brief summary of the book..."
                />
              </div>

              <div>
                <label className={labelClass}>Image URL</label>
                <div className="flex gap-4 items-start">
                  <input
                      type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange}
                      className={inputClass()} placeholder="https://..."
                  />
                  {formData.imageUrl && (
                      <div className="h-[46px] w-12 shrink-0 rounded-xl overflow-hidden border border-gray-200">
                        <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover"
                             onError={(e) => e.target.style.display = 'none'} />
                      </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-10">
              <button
                  type="button" onClick={onClose}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-all uppercase text-xs tracking-widest"
              >
                Cancel
              </button>
              <button
                  type="submit" disabled={isSubmitting}
                  className="flex-[2] bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-50 uppercase text-xs tracking-widest"
              >
                {isSubmitting ? 'Processing...' : book ? 'Save Changes' : 'Create Book'}
              </button>
            </div>
          </form>
        </div>
      </div>
  );
}

export default BookForm;