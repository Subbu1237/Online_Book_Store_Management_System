// Main Application Logic
class BookStoreApp {
    constructor() {
        this.currentCategory = 'all';
        this.books = window.booksData || [];
        this.filteredBooks = [...this.books];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderBooks();
        this.setupSearch();
        this.setupMobileMenu();
    }

    setupEventListeners() {
        // Category filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleCategoryFilter(e.target.dataset.category);
                this.updateActiveFilter(e.target);
            });
        });

        // Hero action buttons
        const exploreBtn = document.querySelector('.hero-actions .btn-primary');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                if (window.animationController) {
                    window.animationController.scrollToElement('categories');
                }
            });
        }

        const joinBtn = document.querySelector('.hero-actions .btn-secondary');
        if (joinBtn) {
            joinBtn.addEventListener('click', () => {
                if (!window.authSystem.isLoggedIn()) {
                    document.getElementById('signUpBtn').click();
                } else {
                    window.animationController.scrollToElement('services');
                }
            });
        }
    }

    handleCategoryFilter(category) {
        this.currentCategory = category;
        this.filteredBooks = window.getBooksByCategory(category);
        this.renderBooks(true);
    }

    updateActiveFilter(activeButton) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeButton.classList.add('active');
    }

    renderBooks(animate = false) {
        const booksGrid = document.getElementById('booksGrid');
        if (!booksGrid) return;

        // Clear existing content
        booksGrid.innerHTML = '';

        // Add loading state
        booksGrid.innerHTML = '<div class="loading-books">Loading books...</div>';

        setTimeout(() => {
            booksGrid.innerHTML = '';
            
            this.filteredBooks.forEach((book, index) => {
                const bookCard = this.createBookCard(book);
                
                if (animate) {
                    bookCard.style.opacity = '0';
                    bookCard.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        bookCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        bookCard.style.opacity = '1';
                        bookCard.style.transform = 'translateY(0)';
                    }, index * 100);
                }
                
                booksGrid.appendChild(bookCard);
            });

            // Add intersection observer for newly added cards
            if (window.animationController) {
                const newCards = booksGrid.querySelectorAll('.book-card');
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('animated');
                        }
                    });
                }, { threshold: 0.1 });

                newCards.forEach(card => {
                    if (!animate) {
                        card.classList.add('animate-on-scroll');
                        observer.observe(card);
                    }
                });
            }
        }, 120);
    }

    createBookCard(book) {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.dataset.bookId = book.id;

        const stars = this.generateStars(book.rating);

        card.innerHTML = `
            <div class="book-cover-container">
                <img src="${book.cover}" alt="${book.title}" loading="lazy">
                <div class="book-overlay">
                    <div class="book-quick-actions">
                        <button class="quick-action-btn" data-action="view">View</button>
                        <button class="quick-action-btn" data-action="wishlist">♡</button>
                        <button class="quick-action-btn" data-action="cart">Cart</button>
                    </div>
                </div>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <div class="book-rating">
                    <div class="stars">${stars}</div>
                    <span class="rating-text">(${book.reviews})</span>
                </div>
                <div class="book-price">
                    <span class="price">${book.price}/-</span>
                    <span class="category-tag">${book.category}</span>
                </div>
            </div>
        `;

        // Add click handlers
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.quick-action-btn')) {
                this.openBookDetails(book.id);
            }
        });

        // Quick action handlers
        const quickActions = card.querySelectorAll('.quick-action-btn');
        quickActions.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleQuickAction(btn.dataset.action, book);
            });
        });

        return card;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        let starsHTML = '';
        
        // Full stars
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="fas fa-star"></i>';
        }
        
        // Half star
        if (hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        }
        
        // Empty stars
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<i class="far fa-star"></i>';
        }

        return starsHTML;
    }

    handleQuickAction(action, book) {
        switch (action) {
            case 'view':
                this.openBookDetails(book.id);
                break;
            case 'wishlist':
                this.addToWishlist(book);
                break;
            case 'cart':
                this.addToCart(book);
                break;
        }
    }

    openBookDetails(bookId) {
        // Store book ID for the details page
        sessionStorage.setItem('selectedBookId', bookId);
        window.location.href = 'book-details.html';
    }

    addToWishlist(book) {
        if (!window.authSystem.isLoggedIn()) {
            window.authSystem.showNotification('Please sign in to add books to your wishlist.', 'info');
            return;
        }

        const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        const isAlreadyInWishlist = wishlist.some(item => item.id === book.id);

        if (isAlreadyInWishlist) {
            window.authSystem.showNotification('Book is already in your wishlist!', 'info');
            return;
        }

        wishlist.push(book);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        window.authSystem.showNotification(`${book.title} added to wishlist!`, 'success');
    }

    addToCart(book) {
        if (!window.authSystem.isLoggedIn()) {
            window.authSystem.showNotification('Please sign in to add books to your cart.', 'info');
            return;
        }

        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find(item => item.id === book.id);

        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            cart.push({ ...book, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.authSystem.showNotification(`${book.title} added to cart!`, 'success');
        
        // Update cart badge if exists
        this.updateCartBadge();
    }

    updateCartBadge() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

        const cartBadge = document.getElementById('cartCount');
        if (cartBadge) cartBadge.textContent = totalItems;
    }

    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;

        let searchTimeout;

        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = e.target.value.trim();
                
                if (query.length === 0) {
                    this.filteredBooks = window.getBooksByCategory(this.currentCategory);
                } else if (query.length >= 2) {
                    this.filteredBooks = window.searchBooks(query);
                }
                
                this.renderBooks(true);
            }, 150);
        });

        // Search on Enter key
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                clearTimeout(searchTimeout);
                const query = e.target.value.trim();
                
                if (query.length >= 2) {
                    this.filteredBooks = window.searchBooks(query);
                    this.renderBooks(true);
                }
            }
        });
    }

    setupMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileToggle.classList.toggle('active');
            });

            // Close mobile menu on link click
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    mobileToggle.classList.remove('active');
                });
            });
        }
    }

    // Method to handle window resize
    handleResize() {
        // Recalculate layouts if needed
        if (window.innerWidth > 768) {
            const navMenu = document.querySelector('.nav-menu');
            const mobileToggle = document.querySelector('.mobile-toggle');
            
            if (navMenu) navMenu.classList.remove('active');
            if (mobileToggle) mobileToggle.classList.remove('active');
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new BookStoreApp();
    
    // Handle window resize
    window.addEventListener('resize', () => app.handleResize());
    
    // Export app for global access
    window.bookStoreApp = app;
});

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Update cart badge when page becomes visible again
        if (window.bookStoreApp) {
            window.bookStoreApp.updateCartBadge();
        }
    }
});
// Initialize cart count from localStorage
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Click on cart icon → redirect
document.getElementById('cartSection').addEventListener('click', () => {
    window.location.href = 'cart.html';
});

updateCartCount();
