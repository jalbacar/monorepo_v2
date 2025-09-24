import { LoginCredentials, AuthResponse, User } from './types';
export declare class AuthService {
    private static TOKEN_KEY;
    private static USER_KEY;
    static login(credentials: LoginCredentials): Promise<AuthResponse>;
    static logout(): void;
    static getCurrentUser(): User | null;
    static getToken(): string | null;
    static isAuthenticated(): boolean;
}
