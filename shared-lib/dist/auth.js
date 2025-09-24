// Mock users for demo
const mockUsers = [
    { id: '1', email: 'admin@test.com', name: 'Admin User', role: 'admin' },
    { id: '2', email: 'user@test.com', name: 'Regular User', role: 'user' }
];
export class AuthService {
    static async login(credentials) {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        const user = mockUsers.find(u => u.email === credentials.email);
        if (user && credentials.password === 'password123') {
            const token = btoa(`${user.id}:${Date.now()}`);
            localStorage.setItem(this.TOKEN_KEY, token);
            localStorage.setItem(this.USER_KEY, JSON.stringify(user));
            return { success: true, user, token };
        }
        return { success: false, message: 'Credenciales inválidas' };
    }
    static logout() {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
    }
    static getCurrentUser() {
        const userStr = localStorage.getItem(this.USER_KEY);
        return userStr ? JSON.parse(userStr) : null;
    }
    static getToken() {
        return localStorage.getItem(this.TOKEN_KEY);
    }
    static isAuthenticated() {
        return !!this.getToken();
    }
}
AuthService.TOKEN_KEY = 'auth_token';
AuthService.USER_KEY = 'current_user';
