// Product data
const products = [
    {
        id: 1,
        name: "Quantum Wireless Headphones",
        description: "Premium over-ear headphones with active noise cancellation and 30-hour battery life.",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        badge: "Bestseller",
        features: ["Active Noise Cancellation", "30-hour battery", "Memory foam ear cups", "Bluetooth 5.2"]
    },
    {
        id: 2,
        name: "Nexus Smartwatch Pro",
        description: "Advanced smartwatch with health monitoring, GPS, and customizable watch faces.",
        price: 329.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        badge: "New",
        features: ["Health monitoring", "GPS tracking", "7-day battery", "Water resistant"]
    },
    {
        id: 3,
        name: "AeroLite Laptop Backpack",
        description: "Sleek, water-resistant backpack with dedicated laptop compartment and USB charging port.",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        badge: "Sale",
        features: ["Water-resistant", "USB charging port", "Laptop compartment", "Ergonomic design"]
    }
];

// DOM elements
const productGallery = document.getElementById('productGallery');
const themeToggle = document.getElementById('themeToggle');

// Initialize the gallery
function initializeGallery() {
    productGallery.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Create features list
        const featuresList = product.features.map(feature => 
            `<li><i class="fas fa-check-circle"></i>${feature}</li>`
        ).join('');
        
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-badge">${product.badge}</div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <ul class="product-features">
                    ${featuresList}
                </ul>
                <button class="product-button" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        `;
        
        productGallery.appendChild(card);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.product-button').forEach(button => {
        button.addEventListener('click', function() {
            handleAddToCart(this);
        });
    });
}

// Handle Add to Cart button click
function handleAddToCart(button) {
    const productId = button.getAttribute('data-id');
    const product = products.find(p => p.id == productId);
    
    // Animation effect on button click
    const originalHTML = button.innerHTML;
    const originalColor = button.style.backgroundColor;
    
    button.innerHTML = '<i class="fas fa-check"></i> Added to Cart!';
    button.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color');
    
    // Log to console
    console.log(`Added to cart: ${product.name} - $${product.price}`);
    
    // Reset button after 1.5 seconds
    setTimeout(() => {
        button.innerHTML = originalHTML;
        button.style.backgroundColor = originalColor;
    }, 1500);
}

// Theme toggle functionality
function toggleTheme() {
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span');
    
    document.body.classList.toggle('dark-theme');
    
    if (document.body.classList.contains('dark-theme')) {
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
    } else {
        themeIcon.className = 'fas fa-moon';
        themeText.textContent = 'Dark Mode';
    }
    
    // Save theme preference to localStorage
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Check for saved theme preference
function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
    }
}

// Event Listeners
themeToggle.addEventListener('click', toggleTheme);

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadThemePreference();
    initializeGallery();
});