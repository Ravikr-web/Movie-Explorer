// Movie Card Component
import router from '../router.js';
import api from '../api.js';

export function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card fade-in';
    
    const imageUrl = api.getImageUrl(movie.poster_path);
    const rating = api.formatRating(movie.vote_average);
    
    card.innerHTML = `
        <img src="${imageUrl}" alt="${movie.title}" loading="lazy">
        <div class="movie-card-content">
            <h3>${movie.title}</h3>
            <div class="movie-rating">
                <span class="rating-badge">⭐ ${rating}</span>
                <span>${movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}</span>
            </div>
        </div>
    `;

    // Navigate to detail page on click
    card.addEventListener('click', () => {
        router.navigate(`/movie/${movie.id}`);
    });

    return card;
}

// Create a grid of movie cards
export function createMovieGrid(movies) {
    const grid = document.createElement('div');
    grid.className = 'movies-grid';
    
    if (!movies || movies.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <h2>No movies found</h2>
                <p style="color: var(--text-secondary);">Try adjusting your search</p>
            </div>
        `;
        return grid;
    }
    
    movies.forEach(movie => {
        grid.appendChild(createMovieCard(movie));
    });
    
    return grid;
}
