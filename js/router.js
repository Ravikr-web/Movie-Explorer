// Simple SPA Router Implementation
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.currentFullPath = null;
        
        // Handle browser back/forward buttons
        window.addEventListener('popstate', () => {
            const fullPath = window.location.pathname + window.location.search;
            this.loadRoute(window.location.pathname, window.location.search);
        });
    }

    // Register a route
    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    // Navigate to a route
    navigate(path, pushState = true) {
        const fullPath = path;
        const [pathname, search] = path.split('?');
        
        // Only reload if URL actually changed
        if (this.currentFullPath !== fullPath) {
            if (pushState) {
                window.history.pushState({}, '', path);
            }
            this.currentFullPath = fullPath;
            this.loadRoute(pathname, search ? '?' + search : '');
        }
    }

    // Load and execute route handler
    async loadRoute(path, search = '') {
        this.currentRoute = path;
        
        // Update active nav links
        this.updateActiveLinks(path);

        // Check for exact match
        if (this.routes[path]) {
            await this.routes[path]();
            return;
        }

        // Check for dynamic routes (e.g., /movie/:id)
        for (const route in this.routes) {
            const regex = this.pathToRegex(route);
            const match = path.match(regex);
            
            if (match) {
                const params = this.extractParams(route, match);
                await this.routes[route](params);
                return;
            }
        }

        // 404 - Route not found
        this.show404();
    }

    // Convert route path to regex pattern
    pathToRegex(path) {
        return new RegExp('^' + path.replace(/:\w+/g, '([^/]+)') + '$');
    }

    // Extract parameters from URL
    extractParams(route, match) {
        const keys = route.match(/:\w+/g) || [];
        const params = {};
        
        keys.forEach((key, index) => {
            params[key.slice(1)] = match[index + 1];
        });
        
        return params;
    }

    // Update active state of navigation links
    updateActiveLinks(path) {
        const links = document.querySelectorAll('.navbar-links a');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (path === href || (path.startsWith(href) && href !== '/')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Show 404 page
    show404() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="error-container fade-in">
                <div class="error-icon">🎬</div>
                <h2>Page Not Found</h2>
                <p>The page you're looking for doesn't exist.</p>
                <button class="btn btn-primary" onclick="router.navigate('/')">Go Home</button>
            </div>
        `;
    }

    // Initialize router
    init() {
        const path = window.location.pathname;
        const search = window.location.search;
        this.currentFullPath = path + search;
        this.loadRoute(path, search);
    }
}

// Create and export router instance
const router = new Router();
export default router;
