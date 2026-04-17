# Library Management System - Frontend

React Vite application for Library Management UI

## Project Structure

```
library-frontend/
├── src/
│   ├── components/
│   │   ├── BookList.jsx
│   │   ├── BookForm.jsx
│   │   └── SearchBar.jsx
│   ├── api/
│   │   └── bookAPI.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Technologies Used

- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool
- **Tailwind CSS 3.3.6** - Utility CSS framework
- **Axios 1.6.2** - HTTP client

## Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager

## Setup Instructions

### 1. Install Dependencies

```bash
cd library-frontend
npm install
```

### 2. Environment Configuration

The application is configured to connect to the backend at:
```
http://localhost:8080/api
```

If your backend is running on a different URL, update the API calls in:
- `src/App.jsx`
- `src/components/BookForm.jsx`
- `src/components/BookList.jsx`
- `src/components/SearchBar.jsx`

### 3. Start Development Server

```bash
npm run dev
```

The frontend will be available at: `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

This will create an optimized build in the `dist` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## Features

### Book Management
- ✅ View all books in a card layout
- ✅ Add new books with form validation
- ✅ Edit existing book details
- ✅ Delete books with confirmation
- ✅ Search books by title, author, category, or publisher

### User Interface
- Clean, modern design using Tailwind CSS
- Responsive layout (mobile, tablet, desktop)
- Loading states
- Error handling with alerts
- Form validation with error messages
- Image preview for book covers
- Confirmation dialogs for destructive actions

### Components

#### App.jsx
Main application component that manages state and coordinates other components.

#### BookList.jsx
Displays books in a grid of cards. Features:
- Book image display
- Key book information
- Edit and Delete buttons
- Confirmation before delete

#### BookForm.jsx
Modal form for creating and editing books. Features:
- Input validation
- Error messages
- Image URL preview
- Auto-save on submit

#### SearchBar.jsx
Search component for filtering books. Features:
- Search by keyword
- Clear search results
- Real-time search updates

## API Integration

The frontend communicates with the backend API using fetch API. All requests include:
- JSON content type headers
- Proper error handling
- Response validation

## Styling

- **Framework**: Tailwind CSS 3.3.6
- **Color Scheme**: Blue and Indigo gradient
- **Responsive**: Mobile-first design
- **Utilities**: Gradient backgrounds, shadows, transitions

## Form Validation

All form inputs are validated before submission:
- Title: Required
- Author: Required
- Quantity: Must be >= 0
- Published Year: Must be a valid year
- Image URL: Optional but must be valid URL if provided

## Error Handling

- Network errors display user-friendly alerts
- Form errors show inline validation messages
- Missing images show placeholder text
- API errors are displayed with specific messages

## Performance Optimizations

- Code splitting with Vite
- Lazy loading with React
- Optimized CSS with Tailwind
- Image optimization with error fallbacks

## Troubleshooting

### Backend Not Responding
- Ensure backend is running on `http://localhost:8080`
- Check CORS configuration in backend

### Styles Not Loading
- Ensure Tailwind CSS build completed: `npm run build`
- Clear browser cache

### Images Not Displaying
- Check image URL is correct
- Ensure CORS allows image URLs
- Use placeholder if URL is invalid

## Development

### Adding New Features

1. Create component in `src/components/`
2. Update API calls in `src/api/bookAPI.js` if needed
3. Import and use in `App.jsx` or other components
4. Style using Tailwind CSS classes

### Debugging

- Use React Developer Tools browser extension
- Check browser console for errors
- Use Network tab to inspect API calls
- Enable verbose logging if needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
