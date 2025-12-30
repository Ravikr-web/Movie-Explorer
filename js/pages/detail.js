// Movie Detail Page
import api from '../api.js';
import router from '../router.js';
import { showLoader } from '../components/loader.js';
import { showError } from '../components/error.js';

export async function renderDetailPage(params) {
    const app = document.getElementById('app');
    const movieId = params.id;

    showLoader(app);

    try {
        const movie = await api.getMovieDetails(movieId);

        const posterUrl = api.getImageUrl(movie.poster_path);
        const backdropUrl = api.getImageUrl(movie.backdrop_path, 'original');
        const rating = api.formatRating(movie.vote_average);
        const runtime = api.formatRuntime(movie.runtime);
        const budget = api.formatCurrency(movie.budget);
        const revenue = api.formatCurrency(movie.revenue);

        // Get director
        const director = movie.credits?.crew?.find(person => person.job === 'Director');
        
        // Get top cast (first 5)
        const topCast = movie.credits?.cast?.slice(0, 5).map(actor => actor.name).join(', ') || 'N/A';

        app.innerHTML = `
            <div class="detail-container fade-in">
                <button class="btn btn-secondary" id="backBtn">← Back to Movies</button>
                
                <div class="detail-header">
                    <div class="detail-poster">
                        <img src="${posterUrl}" alt="${movie.title}">
                    </div>
                    
                    <div class="detail-info">
                        <h1 class="detail-title">${movie.title}</h1>
                        
                        <div class="detail-meta">
                            <div class="meta-item">
                                <strong>⭐ Rating:</strong> ${rating}/10
                            </div>
                            <div class="meta-item">
                                <strong>📅 Release:</strong> ${movie.release_date || 'N/A'}
                            </div>
                            <div class="meta-item">
                                <strong>⏱️ Runtime:</strong> ${runtime}
                            </div>
                        </div>

                        ${movie.tagline ? `<p style="font-style: italic; color: var(--text-secondary); margin: 1rem 0;">"${movie.tagline}"</p>` : ''}

                        <div class="detail-overview">
                            <h2>Overview</h2>
                            <p>${movie.overview || 'No overview available.'}</p>
                        </div>

                        <div style="margin-top: 2rem;">
                            <h3>Additional Information</h3>
                            <div style="display: grid; gap: 1rem; margin-top: 1rem;">
                                ${director ? `<p><strong>Director:</strong> ${director.name}</p>` : ''}
                                <p><strong>Genres:</strong> ${movie.genres?.map(g => g.name).join(', ') || 'N/A'}</p>
                                <p><strong>Cast:</strong> ${topCast}</p>
                                <p><strong>Budget:</strong> ${budget}</p>
                                <p><strong>Revenue:</strong> ${revenue}</p>
                                <p><strong>Status:</strong> ${movie.status || 'N/A'}</p>
                                ${movie.homepage ? `<p><strong>Website:</strong> <a href="${movie.homepage}" target="_blank" style="color: var(--primary-color);">Official Site</a></p>` : ''}
                            </div>
                        </div>

                        <div class="detail-actions">
                            <button class="btn btn-primary" id="backToListBtn">Back to Movies</button>
                        </div>
                    </div>
                </div>

                ${movie.backdrop_path ? `
                    <div style="margin-top: 3rem;">
                        <h2>Backdrop</h2>
                        <img src="${backdropUrl}" alt="Backdrop" style="width: 100%; border-radius: var(--border-radius); margin-top: 1rem;">
                    </div>
                ` : ''}
            </div>
        `;

        // Add event listeners for back buttons
        const backBtn = app.querySelector('#backBtn');
        const backToListBtn = app.querySelector('#backToListBtn');
        
        backBtn.addEventListener('click', () => {
            window.history.back();
        });

        backToListBtn.addEventListener('click', () => {
            router.navigate('/movies');
        });

    } catch (error) {
        console.error('Error loading movie details:', error);
        showError(app, error.message, () => renderDetailPage(params));
        
        // Add back button on error
        setTimeout(() => {
            const backBtn = document.createElement('button');
            backBtn.className = 'btn btn-secondary';
            backBtn.textContent = '← Back to Movies';
            backBtn.onclick = () => router.navigate('/movies');
            app.insertBefore(backBtn, app.firstChild);
        }, 100);
    }
}
