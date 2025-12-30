// Loader Component
export function showLoader(container) {
    if (typeof container === 'string') {
        container = document.getElementById(container);
    }
    
    container.innerHTML = `
        <div class="loader-container">
            <div class="loader"></div>
        </div>
    `;
}

export function createLoader() {
    const loaderDiv = document.createElement('div');
    loaderDiv.className = 'loader-container';
    loaderDiv.innerHTML = '<div class="loader"></div>';
    return loaderDiv;
}
