// API Integration Layer
const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = 'api_key=8265bd1679663a7ea12ac168da84d2e8'; // Demo key
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

class MovieAPI {
    constructor() {
        this.cache = new Map();
        this.cacheExpiry = 5 * 60 * 1000; // 5 minutes
    }

    // Generic fetch method with error handling
    async fetch(endpoint, useCache = true) {
        const url = `${API_BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}${API_KEY}`;
        
        // Check cache
        if (useCache && this.cache.has(url)) {
            const cached = this.cache.get(url);
            if (Date.now() - cached.timestamp < this.cacheExpiry) {
                return cached.data;
            }
        }

        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Cache the response
            this.cache.set(url, {
                data,
                timestamp: Date.now()
            });
            
            return data;
        } catch (error) {
            console.error('API Fetch Error:', error);
            throw new Error('Failed to fetch data. Please check your connection.');
        }
    }

    // Get popular movies
    async getPopularMovies(page = 1) {
        return await this.fetch(`/movie/popular?page=${page}`);
    }

    // Get movie details
    async getMovieDetails(movieId) {
        return await this.fetch(`/movie/${movieId}?append_to_response=credits,videos`);
    }

    // Search movies
    async searchMovies(query, page = 1) {
        if (!query || query.trim() === '') {
            return this.getPopularMovies(page);
        }
        return await this.fetch(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
    }

    // Get trending movies
    async getTrendingMovies() {
        return await this.fetch('/trending/movie/week');
    }

    // Get movie genres
    async getGenres() {
        return await this.fetch('/genre/movie/list');
    }

    // Get full image URL
    getImageUrl(path, size = 'w500') {
        if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
        return `https://image.tmdb.org/t/p/${size}${path}`;
    }

    // Format rating
    formatRating(rating) {
        return rating ? rating.toFixed(1) : 'N/A';
    }

    // Format runtime
    formatRuntime(minutes) {
        if (!minutes) return 'N/A';
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}h ${mins}m`;
    }

    // Format currency
    formatCurrency(amount) {
        if (!amount) return 'N/A';
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(amount);
    }
}

// Create and export API instance
const api = new MovieAPI();
export default api;
