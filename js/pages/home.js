// Home Page
import router from '../router.js';

export async function renderHomePage() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="home-container fade-in">
            <div class="home-hero">
                <h1>Welcome to Movie Explorer</h1>
                <p>
                    Discover thousands of movies, explore details, ratings, and more.
                    Your ultimate destination for movie information.
                </p>
                <button class="btn btn-primary" id="exploreBtn">Explore Movies</button>
            </div>

            <div class="home-features">
                <div class="feature-card">
                    <h3>🎬 Browse Movies</h3>
                    <p>Explore a vast collection of popular and trending movies from around the world.</p>
                </div>
                
                <div class="feature-card">
                    <h3>🔍 Smart Search</h3>
                    <p>Find any movie instantly with our powerful search functionality.</p>
                </div>
                
                <div class="feature-card">
                    <h3>📊 Detailed Info</h3>
                    <p>Get comprehensive information including ratings, cast, runtime, and more.</p>
                </div>
                
                <div class="feature-card">
                    <h3>📱 Responsive Design</h3>
                    <p>Enjoy seamless experience across all devices - desktop, tablet, and mobile.</p>
                </div>
            </div>
        </div>
    `;

    // Add event listener for explore button
    const exploreBtn = app.querySelector('#exploreBtn');
    exploreBtn.addEventListener('click', () => {
        router.navigate('/movies');
    });
}
