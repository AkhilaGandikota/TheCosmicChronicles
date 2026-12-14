document.addEventListener('DOMContentLoaded', () => {
    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');

    // Handle tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (btn.dataset.tab === 'login') {
                loginForm.classList.add('active');
                registerForm.classList.remove('active');
            } else {
                registerForm.classList.add('active');
                loginForm.classList.remove('active');
            }
        });
    });

    // Toggle password visibility
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                btn.classList.remove('fa-eye');
                btn.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                btn.classList.remove('fa-eye-slash');
                btn.classList.add('fa-eye');
            }
        });
    });

    // Handle login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            // Here you would typically make an API call to your backend
            const response = await loginUser(email, password);
            if (response.success) {
                // Store the token in localStorage
                localStorage.setItem('authToken', response.token);
                localStorage.setItem('userName', response.user.name);
                // Redirect to home page
                window.location.href = 'home.html';
            }
        } catch (error) {
            showError('login-email', 'Invalid email or password');
        }
    });

    // Handle registration
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;

        // Basic validation
        if (password !== confirmPassword) {
            showError('register-confirm-password', 'Passwords do not match');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();
            
            if (!data.success) {
                // Show the specific error message from the server
                showError('register-email', data.message || 'Registration failed. Please try again.');
                console.error('Registration error:', data); // For debugging
                return;
            }

            // Show success message
            alert('Registration successful! Please check your email to verify your account before logging in.');
            
            // Store the token and redirect
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('userName', data.user.name);
            window.location.href = 'home.html';
        } catch (error) {
            console.error('Registration error:', error); // For debugging
            showError('register-email', 'Network error. Please try again.');
        }
    });

    // Real API calls
    async function loginUser(email, password) {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        if (!data.success) {
            throw new Error(data.message || 'Login failed');
        }
        return data;
    }

    async function registerUser(name, email, password) {
        const response = await fetch('http://localhost:3000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();
        if (!data.success) {
            throw new Error(data.message || 'Registration failed');
        }
        
        // Show verification message
        alert('Registration successful! Please check your email to verify your account before logging in.');
        
        return data;
    }

    // Helper function to show errors
    function showError(inputId, message) {
        const input = document.getElementById(inputId);
        const formGroup = input.closest('.form-group');
        
        // Remove any existing error message
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add error class and message
        formGroup.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
    }
});

// Utility functions
function isAuthenticated() {
    return localStorage.getItem('token') !== null;
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/index.html';
}