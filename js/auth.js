// Authentication System
class AuthSystem {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.initializeAuth();
    }

    initializeAuth() {
        this.updateUserDisplay();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Modal controls
        const modal = document.getElementById('authModal');
        const signInBtn = document.getElementById('signInBtn');
        const signUpBtn = document.getElementById('signUpBtn');
        const profileBtn = document.getElementById('profileBtn');
        const signOutBtn = document.getElementById('signOutBtn');
        const closeBtn = document.querySelector('.close');
        const showSignUp = document.getElementById('showSignUp');
        const showSignIn = document.getElementById('showSignIn');

        // Open modal for sign in
        if (signInBtn) {
            signInBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSignInForm();
                modal.classList.add('show');
            });
        }

        // Open modal for sign up
        if (signUpBtn) {
            signUpBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSignUpForm();
                modal.classList.add('show');
            });
        }

        // Profile button
        if (profileBtn) {
            profileBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showProfile();
            });
        }

        // Sign out
        if (signOutBtn) {
            signOutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.signOut();
            });
        }

        // Close modal
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('show');
            });
        }

        // Switch forms
        if (showSignUp) {
            showSignUp.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSignUpForm();
            });
        }

        if (showSignIn) {
            showSignIn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSignInForm();
            });
        }

        // Form submissions
        const signInForm = document.querySelector('#signInForm form');
        const signUpForm = document.querySelector('#signUpForm form');

        if (signInForm) {
            signInForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignIn(e);
            });
        }

        if (signUpForm) {
            signUpForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignUp(e);
            });
        }

        // Close modal on outside click
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

    showSignInForm() {
        document.getElementById('signInForm').style.display = 'block';
        document.getElementById('signUpForm').style.display = 'none';
    }

    showSignUpForm() {
        document.getElementById('signInForm').style.display = 'none';
        document.getElementById('signUpForm').style.display = 'block';
    }

    handleSignIn(e) {
        const formData = new FormData(e.target);
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;

        // Find user
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = { ...user };
            delete this.currentUser.password; // Remove password from stored user data
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            this.updateUserDisplay();
            document.getElementById('authModal').classList.remove('show');
            this.showNotification('Welcome back!', 'success');
        } else {
            this.showNotification('Invalid credentials. Please try again.', 'error');
        }
    }

    handleSignUp(e) {
        const formData = new FormData(e.target);
        const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;

        // Check if user exists
        if (this.users.find(u => u.email === email)) {
            this.showNotification('User with this email already exists.', 'error');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            joinDate: new Date().toISOString()
        };

        this.users.push(newUser);
        localStorage.setItem('users', JSON.stringify(this.users));

        // Auto sign in
        this.currentUser = { ...newUser };
        delete this.currentUser.password;
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        
        this.updateUserDisplay();
        document.getElementById('authModal').classList.remove('show');
        this.showNotification('Account created successfully!', 'success');
    }

    signOut() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUserDisplay();
        this.showNotification('Signed out successfully!', 'success');
    }

    updateUserDisplay() {
        const userName = document.getElementById('userName');
        const signInBtn = document.getElementById('signInBtn');
        const signUpBtn = document.getElementById('signUpBtn');
        const profileBtn = document.getElementById('profileBtn');
        const signOutBtn = document.getElementById('signOutBtn');

        if (this.currentUser) {
            if (userName) userName.textContent = this.currentUser.name;
            if (signInBtn) signInBtn.style.display = 'none';
            if (signUpBtn) signUpBtn.style.display = 'none';
            if (profileBtn) profileBtn.style.display = 'block';
            if (signOutBtn) signOutBtn.style.display = 'block';
        } else {
            if (userName) userName.textContent = 'Sign In';
            if (signInBtn) signInBtn.style.display = 'block';
            if (signUpBtn) signUpBtn.style.display = 'block';
            if (profileBtn) profileBtn.style.display = 'none';
            if (signOutBtn) signOutBtn.style.display = 'none';
        }
    }

    showProfile() {
        if (this.currentUser) {
            alert(`Profile Info:\nName: ${this.currentUser.name}\nEmail: ${this.currentUser.email}\nJoined: ${new Date(this.currentUser.joinDate).toLocaleDateString()}`);
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add styles if not already added
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    padding: 1rem 1.5rem;
                    border-radius: 8px;
                    color: white;
                    font-weight: 500;
                    z-index: 3000;
                    min-width: 300px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    animation: slideIn 0.3s ease;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                .notification-success { background: #10B981; }
                .notification-error { background: #EF4444; }
                .notification-info { background: #3B82F6; }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.2rem;
                    cursor: pointer;
                    margin-left: 1rem;
                }
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    isLoggedIn() {
        return !!this.currentUser;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Initialize auth system
const authSystem = new AuthSystem();

// Export for global use
window.authSystem = authSystem;