// Global state variables
let cart = [];
const products = [
    {
        id: 1, 
        title: "iPhone 15 Pro",
        description: "Latest flagship with titanium design and advanced camera system", 
        price: 999, 
        originalPrice: 1099, 
        category: "smartphones", 
        rating: 4.8, 
        reviews: 1250, 
        badge: "New"
    },
    {
        id: 2, 
        title: "MacBook Pro M3", 
        description: "Powerful laptop with M3 chip for professional work", 
        price: 1599, 
        originalPrice: 1799, 
        category: "laptops", 
        rating: 4.9, 
        reviews: 890, 
        badge: "Popular"
    },
    {
        id: 3, 
        title: "AirPods Pro 2", 
        description: "Premium wireless earbuds with active noise cancellation", 
        price: 249, 
        originalPrice: 279, 
        category: "headphones", 
        rating: 4.7, 
        reviews: 2100, 
        badge: "Sale"
    },
    {
        id: 4, 
        title: "Samsung Galaxy S24", 
        description: "Android flagship with AI-powered features", 
        price: 899, 
        originalPrice: 999, 
        category: "smartphones", 
        rating: 4.5, 
        reviews: 980, 
        badge: "Hot"
    },
    {
        id: 5, 
        title: "Dell XPS 13", 
        description: "Ultrabook with stunning InfinityEdge display", 
        price: 1299, 
        originalPrice: 1399, 
        category: "laptops", 
        rating: 4.4, 
        reviews: 675, 
        badge: "Deal"
    },
    {
        id: 6, 
        title: "Sony WH-1000XM5", 
        description: "Industry-leading noise canceling wireless headphones", 
        price: 399, 
        originalPrice: 429, 
        category: "headphones", 
        rating: 4.8, 
        reviews: 1890, 
        badge: "Best Seller"
    }
];

let filteredProducts = [...products];

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    renderProducts();
    updateCartDisplay();
    setupScrollEffects();
});

// Setup all event listeners
function setupEventListeners() {
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavClick);
    });

    // Mobile menu toggle
    document.getElementById('mobile-menu-btn').addEventListener('click', toggleMobileMenu);

    // Search functionality
    document.getElementById('search-btn').addEventListener('click', openSearchModal);
    document.getElementById('search-close').addEventListener('click', closeSearchModal);
    document.getElementById('search-input').addEventListener('input', handleSearch);

    // Cart functionality
    document.getElementById('cart-btn').addEventListener('click', openCartModal);
    document.getElementById('cart-close').addEventListener('click', closeCartModal);
    document.getElementById('checkout-btn').addEventListener('click', handleCheckout);

    // Filters
    document.getElementById('category-filter').addEventListener('change', applyFilters);
    document.getElementById('sort-filter').addEventListener('change', applyFilters);

    // Contact form
    document.getElementById('contact-form').addEventListener('submit', handleContactForm);

    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Notification close
    document.getElementById('notification-close').addEventListener('click', closeNotification);
}

// Navigation functions
function handleNavClick(e) {
    e.preventDefault();
    const target = e.target.getAttribute('href');
    const targetSection = document.querySelector(target);
    
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        // Update active link
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
        
        // Close mobile menu
        document.getElementById('nav-menu').classList.remove('active');
    }
}

function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// Search functions
function openSearchModal() {
    document.getElementById('search-modal').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('search-input').focus();
    }, 100);
}

function closeSearchModal() {
    document.getElementById('search-modal').style.display = 'none';
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const searchResults = document.getElementById('search-results');
    
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = products.filter(product => 
        product.title.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div style="padding: 1rem; text-align: center; color: #666;">No products found</div>';
        return;
    }
    
    searchResults.innerHTML = results.slice(0, 5).map(product => `
        <div style="padding: 1rem; border-bottom: 1px solid #333; cursor: pointer;" onclick="selectSearchResult(${product.id})">
            <h4 style="color: #fff; margin-bottom: 0.5rem;">${product.title}</h4>
            <p style="color: #ccc; font-size: 0.9rem; margin-bottom: 0.5rem;">${product.description}</p>
            <span style="color: #3b82f6; font-weight: 600;">${product.price}</span>
        </div>
    `).join('');
}

function selectSearchResult(productId) {
    closeSearchModal();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    
    // Highlight the selected product
    setTimeout(() => {
        const productCard = document.querySelector(`[data-product-id="${productId}"]`);
        if (productCard) {
            productCard.style.transform = 'scale(1.05)';
            productCard.style.border = '2px solid #3b82f6';
            setTimeout(() => {
                productCard.style.transform = '';
                productCard.style.border = '';
            }, 2000);
        }
    }, 1000);
}

// Cart functions
function openCartModal() {
    document.getElementById('cart-modal').style.display = 'flex';
    renderCart();
}

function closeCartModal() {
    document.getElementById('cart-modal').style.display = 'none';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showNotification(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    renderCart();
    showNotification('Item removed from cart!');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    updateCartDisplay();
    renderCart();
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
            </div>
        `;
        cartTotal.textContent = '$0.00';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.title.split(' ')[0]}</div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price}</div>
            </div>
            <div class="cart-controls">
                <button onclick="updateQuantity(${item.id}, -1)">−</button>
                <span style="padding: 0 1rem; color: #fff;">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})" style="background: #ef4444; margin-left: 0.5rem;">×</button>
            </div>
        </div>
    `).join('');
    
    cartTotal.textContent = `${total.toFixed(2)}`;
}

function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Simulate checkout process
    showNotification('Order placed successfully! Thank you for shopping with us!');
    cart = [];
    updateCartDisplay();
    closeCartModal();
}

// Product functions
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                ${product.title.split(' ')[0]} Image
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    ${generateStars(product.rating)} ${product.rating} (${product.reviews} reviews)
                </div>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return '★'.repeat(fullStars) + (hasHalfStar ? '☆' : '') + '☆'.repeat(emptyStars);
}

function applyFilters() {
    const categoryFilter = document.getElementById('category-filter').value;
    const sortFilter = document.getElementById('sort-filter').value;
    
    // Filter by category
    filteredProducts = categoryFilter === 'all' 
        ? [...products] 
        : products.filter(product => product.category === categoryFilter);
    
    // Sort products
    switch (sortFilter) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Keep original order
            break;
    }
    
    renderProducts();
}

// Contact form
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Simulate form submission
    showNotification(`Thank you ${name}! Your message has been sent successfully.`);
    e.target.reset();
}

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    notificationText.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'flex';
    
    // Auto hide after 4 seconds
    setTimeout(() => {
        notification.style.display = 'none';
    }, 4000);
}

function closeNotification() {
    document.getElementById('notification').style.display = 'none';
}

// Scroll effects
function setupScrollEffects() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        // Navbar background opacity
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0,0,0,0.98)';
        } else {
            navbar.style.background = 'rgba(0,0,0,0.95)';
        }
        
        // Update active navigation link based on scroll position
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = ['home', 'products', 'about', 'contact'];
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = 'home';
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                currentSection = sectionId;
            }
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Utility functions
function scrollTo(target) {
    document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization
function optimizePerformance() {
    // Lazy load images when they come into view
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '1';
                    imageObserver.unobserve(img);
                }
            });
        });
        
        // Observe product cards for animation
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.style.opacity = '0.8';
            card.style.transition = 'opacity 0.3s ease';
            imageObserver.observe(card);
        });
    }
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizePerformance);

// Error handling
window.addEventListener('error', function(e) {
    console.error('Application Error:', e.error);
    showNotification('Something went wrong. Please try again.', 'error');
});

// Keyboard accessibility
document.addEventListener('keydown', function(e) {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        document.getElementById('search-modal').style.display = 'none';
        document.getElementById('cart-modal').style.display = 'none';
    }
    
    // Quick search with Ctrl+K or Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearchModal();
    }
});

// Cross-browser compatibility
function setupCompatibility() {
    // Check for CSS custom properties support
    if (!CSS.supports('color', 'var(--fake-var)')) {
        console.warn('CSS custom properties not supported');
    }
    
    // Check for flexbox support
    if (!CSS.supports('display', 'flex')) {
        console.warn('Flexbox not supported');
    }
    
    // Check for grid support
    if (!CSS.supports('display', 'grid')) {
        console.warn('CSS Grid not supported');
    }
}

// Initialize compatibility checks
setupCompatibility();

// Export functions for global access (if needed)
window.TechStore = {
    addToCart,
    removeFromCart,
    updateQuantity,
    showNotification,
    scrollTo,
    applyFilters
};