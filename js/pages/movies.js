// Movies List Page
import api from '../api.js';
import { createMovieGrid } from '../components/card.js';
import { showLoader } from '../components/loader.js';
import { showError } from '../components/error.js';

export async function renderMoviesPage() {
    const app = document.getElementById('app');
    
    // Get search query from URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    
    const title = searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Movies';
    
    app.innerHTML = `
        <div class="movies-container fade-in">
            <div class="movies-header">
                <h1>${title}</h1>
                <p style="color: var(--text-secondary);">
                    ${searchQuery ? 'Browse through search results' : 'Discover the most popular movies right now'}
                </p>
            </div>
            <div id="moviesContent"></div>
        </div>
    `;

    const moviesContent = document.getElementById('moviesContent');
    showLoader(moviesContent);

    try {
        let data;
        if (searchQuery) {
            data = await api.searchMovies(searchQuery);
        } else {
            data = await api.getPopularMovies();
        }

        moviesContent.innerHTML = '';
        
        if (data.results && data.results.length > 0) {
            const grid = createMovieGrid(data.results);
            moviesContent.appendChild(grid);

            // Show pagination info
            const paginationInfo = document.createElement('div');
            paginationInfo.style.textAlign = 'center';
            paginationInfo.style.marginTop = '2rem';
            paginationInfo.style.color = 'var(--text-secondary)';
            paginationInfo.innerHTML = `
                <p>Showing ${data.results.length} of ${data.total_results} results</p>
            `;
            moviesContent.appendChild(paginationInfo);
        } else {
            moviesContent.innerHTML = `
                <div style="text-align: center; padding: 3rem;">
                    <h2>No movies found</h2>
                    <p style="color: var(--text-secondary);">
                        ${searchQuery ? 'Try a different search term' : 'Unable to load movies'}
                    </p>
                </div>
            `;
        }

    } catch (error) {
        console.error('Error loading movies:', error);
        showError(moviesContent, error.message, () => renderMoviesPage());
    }
}
