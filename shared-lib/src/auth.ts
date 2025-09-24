import { LoginCredentials, AuthResponse, User } from './types';

// Mock users for demo
const mockUsers: User[] = [
  { id: '1', email: 'admin@test.com', name: 'Admin User', role: 'admin' },
  { id: '2', email: 'user@test.com', name: 'Regular User', role: 'user' }
];

export class AuthService {
  private static TOKEN_KEY = 'auth_token';
  private static USER_KEY = 'current_user';

  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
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

  static logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  static getCurrentUser(): User | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  static isAuthenticated(): boolean {
    return !!this.getToken();
  }
}