// Main Application Entry Point
import router from './router.js';
import { renderNavbar } from './components/navbar.js';
import { renderHomePage } from './pages/home.js';
import { renderMoviesPage } from './pages/movies.js';
import { renderDetailPage } from './pages/detail.js';

// Initialize the application
function initApp() {
    console.log('🎬 Movie Explorer SPA Initialized');
    
    // Render navbar
    renderNavbar();
    
    // Register routes
    router.addRoute('/', renderHomePage);
    router.addRoute('/movies', renderMoviesPage);
    router.addRoute('/movie/:id', renderDetailPage);
    
    // Initialize router (load current route)
    router.init();
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Make router globally accessible for inline event handlers
window.router = router;

// Service Worker registration (optional - for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}
