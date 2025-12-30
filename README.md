# Movie Explorer SPA

## Technology Selection

### Why Vanilla JavaScript?
- **No Build Tools Required**: Simple setup without complex configurations
- **Performance**: Lightweight with no framework overhead
- **Learning Foundation**: Demonstrates core JavaScript concepts
- **Browser Native**: Uses modern browser APIs (Fetch, History API)
- **Easy Deployment**: Static files that can be hosted anywhere

### Chosen API
**The Movie Database (TMDB) API** - Free tier available
- Rich movie data with images
- Well-documented endpoints
- No authentication required for basic usage (using demo key)

### Folder Structure
```
API/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Global styles
├── js/
│   ├── app.js            # Main application entry
│   ├── router.js         # SPA routing logic
│   ├── api.js            # API integration
│   ├── components/       # Reusable components
│   │   ├── navbar.js
│   │   ├── card.js
│   │   ├── loader.js
│   │   └── error.js
│   └── pages/           # Page components
│       ├── home.js
│       ├── movies.js
│       └── detail.js
└── README.md            # This file
```

## Features Implemented
- ✅ API Integration with error handling
- ✅ SPA Routing with URL parameters
- ✅ 3 Pages: Home, Movies List, Movie Details
- ✅ Reusable Components
- ✅ Loading & Error States
- ✅ Responsive Design
- ✅ Search Functionality
- ✅ Local Storage for Favorites

## How to Run
1. Open `index.html` in a modern browser
2. Or use a local server: `python -m http.server 8000`
3. Navigate to `http://localhost:8000`

## API Key
Using a demo/public TMDB API key. For production, get your own key at: https://www.themoviedb.org/settings/api
