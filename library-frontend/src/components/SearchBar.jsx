import { useState, useEffect } from 'react';

function SearchBar({ onSearch, onClear, categories = ["Fiction", "Technology", "Science", "History"] }) {
  const [keyword, setKeyword] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Hiệu ứng debounce: Chờ người dùng ngừng gõ 300ms mới thực hiện search để tối ưu hiệu năng
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      onSearch(keyword);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [keyword]);

  const handleClear = () => {
    setKeyword('');
    setActiveFilter('All');
    onClear();
  };

  const handleFilterClick = (cat) => {
    const newFilter = cat === activeFilter ? 'All' : cat;
    setActiveFilter(newFilter);
    // Nếu chọn filter, ta có thể kết hợp với keyword hoặc search riêng filter
    onSearch(newFilter === 'All' ? keyword : newFilter);
  };

  return (
      <div className="w-full max-w-4xl mx-auto mb-12 space-y-6">
        {/* Main Search Box */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

          <div className="relative flex items-center bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
            <div className="pl-4 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Explore your library..."
                className="w-full px-4 py-3 text-lg text-gray-700 placeholder-gray-400 bg-transparent outline-none"
            />

            {keyword && (
                <button
                    onClick={handleClear}
                    className="p-2 mr-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </button>
            )}

            <div className="hidden md:block border-l border-gray-100 h-8 mx-2"></div>

            <button className="hidden md:block bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-gray-200">
              Search
            </button>
          </div>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">Quick Filters:</span>
          {['All', ...categories].map((cat) => (
              <button
                  key={cat}
                  onClick={() => handleFilterClick(cat)}
                  className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                      activeFilter === cat
                          ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200 scale-105'
                          : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-500'
                  }`}
              >
                {cat}
              </button>
          ))}
        </div>

        {/* Search Suggestion (Chỉ hiện khi đang gõ) */}
        {keyword && (
            <p className="text-center text-sm text-gray-400 animate-pulse">
              Showing results for <span className="text-blue-500 font-bold">"{keyword}"</span>
            </p>
        )}
      </div>
  );
}

export default SearchBar;