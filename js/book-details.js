// Book Details Page Logic
class BookDetailsPage {
    constructor() {
        this.bookId = sessionStorage.getItem('selectedBookId');
        this.book = null;
        this.init();
    }

    init() {
        if (!this.bookId) {
            this.handleMissingBook();
            return;
        }

        this.book = window.getBookById(parseInt(this.bookId));
        
        if (!this.book) {
            this.handleMissingBook();
            return;
        }

        this.renderBookDetails();
        this.renderRelatedBooks();
        this.renderReviews();
        this.setupEventListeners();
        this.updateUserProfile();
    }

    handleMissingBook() {
        // Redirect to home page if book not found
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
        
        document.querySelector('.container').innerHTML = `
            <div class="error-message">
                <h2>Book not found</h2>
                <p>The requested book could not be found. Redirecting to home page...</p>
            </div>
        `;
    }

    renderBookDetails() {
        // Update page title
        document.title = `${this.book.title} - BookHaven`;
        
        // Update breadcrumb
        document.getElementById('bookCategory').textContent = this.book.category;
        document.getElementById('bookTitle').textContent = this.book.title;
        
        // Update book details
        document.getElementById('bookCover').src = this.book.cover;
        document.getElementById('bookCover').alt = this.book.title;
        document.getElementById('detailBookTitle').textContent = this.book.title;
        document.getElementById('bookAuthor').textContent = this.book.author;
        document.getElementById('bookPrice').textContent = this.book.price.toFixed(2);
        document.getElementById('bookGenre').textContent = this.book.category;
        document.getElementById('bookPages').textContent = this.book.pages;
        document.getElementById('bookPublished').textContent = this.book.published;
        document.getElementById('bookLanguage').textContent = this.book.language;
        document.getElementById('bookDescription').textContent = this.book.description;
        document.getElementById('reviewCount').textContent = this.book.reviews;
        
        // Update rating stars
        this.updateRatingStars();
        
        // Update purchase information
        this.updatePurchaseInfo();
        
        // Update recent buyers
        this.renderRecentBuyers();
    }

    updateRatingStars() {
        const starsContainer = document.getElementById('bookStars');
        const rating = this.book.rating;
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

        starsContainer.innerHTML = starsHTML;
    }

    updatePurchaseInfo() {
        document.getElementById('recentBuyers').textContent = this.book.recentBuyers;
        document.getElementById('totalSales').textContent = this.book.totalSales.toLocaleString();
        document.getElementById('stockCount').textContent = this.book.stock;
    }

    renderRecentBuyers() {
        const recentBuyersContainer = document.getElementById('recentBuyersList');
        const recentBuyers = window.getRandomRecentBuyers(5);

        const buyersHTML = recentBuyers.map(buyer => `
            <div class="recent-buyer">
                <div class="buyer-avatar">${buyer.avatar}</div>
                <div class="buyer-info">
                    <div class="buyer-name">${buyer.name}</div>
                    <div class="buyer-time">${buyer.time}</div>
                </div>
            </div>
        `).join('');

        recentBuyersContainer.innerHTML = buyersHTML;
    }

    renderRelatedBooks() {
        const relatedBooks = window.getRelatedBooks(this.book.id, 4);
        const relatedBooksContainer = document.getElementById('relatedBooksGrid');

        if (relatedBooks.length === 0) {
            relatedBooksContainer.innerHTML = '<p class="no-related">No related books found.</p>';
            return;
        }

        const booksHTML = relatedBooks.map(book => `
            <div class="related-book-card" data-book-id="${book.id}">
                <img src="${book.cover}" alt="${book.title}" loading="lazy">
                <div class="related-book-info">
                    <h4 class="related-book-title">${book.title}</h4>
                    <p class="related-book-author">by ${book.author}</p>
                    <span class="related-book-price">$${book.price}</span>
                </div>
            </div>
        `).join('');

        relatedBooksContainer.innerHTML = booksHTML;

        // Add click handlers for related books
        const relatedCards = relatedBooksContainer.querySelectorAll('.related-book-card');
        relatedCards.forEach(card => {
            card.addEventListener('click', () => {
                const bookId = card.dataset.bookId;
                sessionStorage.setItem('selectedBookId', bookId);
                window.location.reload(); // Reload to show new book details
            });
        });
    }

    renderReviews() {
        const reviews = window.getBookReviews(this.book.id);
        const reviewsContainer = document.getElementById('reviewsList');

        if (reviews.length === 0) {
            reviewsContainer.innerHTML = `
                <div class="no-reviews">
                    <p>No reviews yet. Be the first to review this book!</p>
                    <button class="btn btn-primary">Write a Review</button>
                </div>
            `;
            return;
        }

        const reviewsHTML = reviews.map(review => {
            const stars = this.generateStars(review.rating);
            const reviewDate = new Date(review.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            return `
                <div class="review-card">
                    <div class="review-header">
                        <div class="reviewer-avatar">${review.reviewer[0].toUpperCase()}</div>
                        <div class="reviewer-info">
                            <div class="reviewer-name">${review.reviewer}</div>
                            <div class="review-date">${reviewDate}</div>
                        </div>
                        <div class="review-rating">${stars}</div>
                    </div>
                    <div class="review-text">${review.text}</div>
                </div>
            `;
        }).join('');

        reviewsContainer.innerHTML = reviewsHTML;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const emptyStars = 5 - fullStars;

        let starsHTML = '';
        
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="fas fa-star"></i>';
        }
        
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<i class="far fa-star"></i>';
        }

        return starsHTML;
    }

    setupEventListeners() {
        // Add to Cart button
        const addToCartBtn = document.querySelector('.btn-primary');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                this.addToCart();
            });
        }

        // Add to Wishlist button
        const addToWishlistBtn = document.querySelector('.btn-secondary');
        if (addToWishlistBtn) {
            addToWishlistBtn.addEventListener('click', () => {
                this.addToWishlist();
            });
        }

        // Preview button
        const previewBtn = document.querySelector('.btn-outline');
        if (previewBtn) {
            previewBtn.addEventListener('click', () => {
                this.showPreview();
            });
        }

        // Breadcrumb navigation
        const breadcrumbLinks = document.querySelectorAll('.breadcrumb a');
        breadcrumbLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href.includes('#')) {
                    window.location.href = href;
                } else {
                    window.location.href = href;
                }
            });
        });
    }

    addToCart() {
        if (!window.authSystem.isLoggedIn()) {
            window.authSystem.showNotification('Please sign in to add books to your cart.', 'info');
            return;
        }

        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find(item => item.id === this.book.id);

        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
            window.authSystem.showNotification('Book quantity updated in cart!', 'success');
        } else {
            cart.push({ ...this.book, quantity: 1 });
            window.authSystem.showNotification(`${this.book.title} added to cart!`, 'success');
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update recent buyers count (simulate purchase interest)
        this.book.recentBuyers += 1;
        document.getElementById('recentBuyers').textContent = this.book.recentBuyers;
    }

    addToWishlist() {
        if (!window.authSystem.isLoggedIn()) {
            window.authSystem.showNotification('Please sign in to add books to your wishlist.', 'info');
            return;
        }

        const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        const isAlreadyInWishlist = wishlist.some(item => item.id === this.book.id);

        if (isAlreadyInWishlist) {
            window.authSystem.showNotification('Book is already in your wishlist!', 'info');
            return;
        }

        wishlist.push(this.book);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        window.authSystem.showNotification(`${this.book.title} added to wishlist!`, 'success');
        
        // Update button text to indicate it's added
        const wishlistBtn = document.querySelector('.btn-secondary');
        if (wishlistBtn) {
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i> In Wishlist';
            wishlistBtn.classList.add('btn-success');
        }
    }

    showPreview() {
        // Create preview modal
        const previewModal = document.createElement('div');
        previewModal.className = 'modal preview-modal';
        previewModal.innerHTML = `
            <div class="modal-content preview-content">
                <span class="close">&times;</span>
                <h3>Book Preview</h3>
                <div class="preview-text">
                    <h4>${this.book.title}</h4>
                    <p class="preview-excerpt">${this.book.description}</p>
                    <p><strong>Sample Chapter:</strong></p>
                    <p>This is a sample preview of the book content. In a real application, this would show the actual first few pages or chapter of the book...</p>
                    <div class="preview-actions">
                        <button class="btn btn-primary">Purchase Full Book</button>
                        <button class="btn btn-secondary">Add to Wishlist</button>
                    </div>
                </div>
            </div>
        `;

        // Add preview modal styles
        const style = document.createElement('style');
        style.textContent = `
            .preview-modal .modal-content {
                max-width: 600px;
                max-height: 80vh;
                overflow-y: auto;
            }
            .preview-content h3 {
                margin-bottom: 20px;
                color: var(--primary-color);
            }
            .preview-excerpt {
                font-style: italic;
                color: var(--text-secondary);
                margin-bottom: 20px;
            }
            .preview-actions {
                margin-top: 30px;
                display: flex;
                gap: 10px;
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(previewModal);
        previewModal.classList.add('show');

        // Close modal functionality
        const closeBtn = previewModal.querySelector('.close');
        closeBtn.addEventListener('click', () => {
            previewModal.remove();
            style.remove();
        });

        window.addEventListener('click', (e) => {
            if (e.target === previewModal) {
                previewModal.remove();
                style.remove();
            }
        });

        window.authSystem.showNotification('Preview opened successfully!', 'info');
    }

    updateUserProfile() {
        // Update user profile in header if authenticated
        const userName = document.getElementById('userName');
        const userProfile = document.getElementById('userProfile');
        
        if (window.authSystem.isLoggedIn()) {
            const user = window.authSystem.getCurrentUser();
            if (userName) userName.textContent = user.name;
        }
    }

    // Add smooth scrolling to sections
    scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// Initialize book details page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BookDetailsPage();
});
