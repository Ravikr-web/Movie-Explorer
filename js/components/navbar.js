// Navbar Component
import router from '../router.js';

export function renderNavbar() {
    const navbar = document.getElementById('navbar');
    
    navbar.innerHTML = `
        <div class="navbar-container">
            <a href="/" class="navbar-brand" data-link>🎬 Movie Explorer</a>
            
            <div class="search-container">
                <input 
                    type="text" 
                    class="search-input" 
                    id="searchInput"
                    placeholder="Search movies..."
                    autocomplete="off"
                />
                <button class="btn btn-primary" id="searchBtn">Search</button>
            </div>
            
            <ul class="navbar-links">
                <li><a href="/" data-link>Home</a></li>
                <li><a href="/movies" data-link>Movies</a></li>
            </ul>
        </div>
    `;

    // Handle navigation clicks
    navbar.addEventListener('click', (e) => {
        if (e.target.matches('[data-link]')) {
            e.preventDefault();
            const href = e.target.getAttribute('href');
            router.navigate(href);
        }
    });

    // Handle search
    const searchInput = navbar.querySelector('#searchInput');
    const searchBtn = navbar.querySelector('#searchBtn');

    const performSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
            router.navigate(`/movies?search=${encodeURIComponent(query)}`);
        } else {
            router.navigate('/movies');
        }
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Set search value from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        searchInput.value = decodeURIComponent(searchQuery);
    }
}
