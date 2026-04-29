import { authService } from '../js/authService.js';
import { storageService } from '../js/storageService.js';

beforeEach(() => {
    storageService.init();
    authService.logout(); 
});

describe('AuthService', () => {
    test('Should login with valid credentials from data.js', () => {
        const result = authService.login('admin', 'admin123');
        expect(result).toBe(true);
        expect(authService.isLoggedIn()).toBe(true);
    });

    test('Should fail login with invalid credentials', () => {
        const result = authService.login('admin', 'wrongpass');
        expect(result).toBe(false);
        expect(authService.isLoggedIn()).toBe(false);
    });

    test('Should signup a new user', () => {
        const result = authService.signup('newuser', 'password123');
        expect(result.success).toBe(true);
    });

    test('Should reject duplicate signup', () => {
        authService.signup('duplicate', 'password123');
        const result = authService.signup('duplicate', 'password123');
        expect(result.success).toBe(false);
        expect(result.message).toBe('Username already exists.');
    });

    test('Should logout correctly', () => {
        authService.login('admin', 'admin123');
        expect(authService.isLoggedIn()).toBe(true);
        authService.logout();
        expect(authService.isLoggedIn()).toBe(false);
    });
});