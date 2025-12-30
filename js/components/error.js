// Error Component
export function showError(container, message, retry = null) {
    if (typeof container === 'string') {
        container = document.getElementById(container);
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-container fade-in';
    
    errorDiv.innerHTML = `
        <div class="error-icon">⚠️</div>
        <h2>Oops! Something went wrong</h2>
        <p>${message}</p>
        ${retry ? '<button class="btn btn-primary" id="retryBtn">Try Again</button>' : ''}
    `;
    
    container.innerHTML = '';
    container.appendChild(errorDiv);
    
    if (retry) {
        const retryBtn = errorDiv.querySelector('#retryBtn');
        retryBtn.addEventListener('click', retry);
    }
}

export function createErrorMessage(message) {
    const div = document.createElement('div');
    div.className = 'error-container fade-in';
    div.innerHTML = `
        <div class="error-icon">⚠️</div>
        <h2>Error</h2>
        <p>${message}</p>
    `;
    return div;
}
