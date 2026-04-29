import { storageService } from './storageService.js';

let currentUser = null;
function login(username, password) {
    const admin = storageService.findAdmin(username);
    if (admin && admin.password === password) {
        currentUser = { username };
        return true;
    }
    return false;
}
function signup(username, password) {
    if (storageService.findAdmin(username)) {
        return { success: false, message: 'Username already exists.' };
    }
    storageService.addAdmin({ username, password });
    return { success: true, message: 'Signup successful.' };
}

function logout() {
    currentUser = null;
}

function isLoggedIn() {
    return currentUser !== null;
}

function getCurrentUser() {
    return currentUser;
}

export const authService = {
    login,
    signup,
    logout,
    isLoggedIn,
    getCurrentUser
};