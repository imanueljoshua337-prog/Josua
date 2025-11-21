// auth.js - Authentication Management

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const admin = DB.getAdmin();
    
    if (username === admin.username && password === admin.password) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        sessionStorage.setItem('loginTime', new Date().getTime());
        window.location.href = 'dashboard.html';
    } else {
        showError('Username atau password salah!');
    }
}

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 3000);
}

function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    const loginTime = sessionStorage.getItem('loginTime');
    
    // Check if session expired (1 hour)
    if (isLoggedIn && loginTime) {
        const currentTime = new Date().getTime();
        const timeDiff = currentTime - parseInt(loginTime);
        const hourInMs = 60 * 60 * 1000;
        
        if (timeDiff > hourInMs) {
            logout();
            return false;
        }
        
        return true;
    }
    
    return false;
}

function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('loginTime');
    window.location.href = 'login.html';
}

function requireAuth() {
    if (!checkAuth()) {
        window.location.href = 'login.html';
    }
}