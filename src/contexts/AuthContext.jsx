import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export function AuthProvider({ children }) {
    const [email, setEmail] = useState('');
    const [token, setToken] = useState('');

    const login = async (userEmail, password) => {
        try {
            const res = await fetch('/api/users/logon', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: userEmail, password }),
                credentials: 'include',
            });
            const data = await res.json();

            if (res.status === 200 && data.email && data.csrfToken) {
                setEmail(data.email);
                setToken(data.csrfToken);
                return { success: true };
            }
            return {
                success: false,
                error: res.status === 401
                    ? 'Invalid email or password.'
                    : 'Login failed. Please try again.',
            };

        } catch {
            return { success: false, error: 'Network error during login' };
        }
    };

    const logout = async () => {
        if (!token) {
            setEmail('');
            setToken('');
            return { success: true };
        }

        try {
            const res = await fetch('/api/users/logoff', {
                method: 'POST',
                headers: { 'X-CSRF-TOKEN': token },
                credentials: 'include',
            });
            if (!res.ok) {
                return { success: false, error: `Logout failed: ${res.status}` };
            }
            return { success: true };

        } catch {
            return { success: false, error: 'Network error during logout' };

        } finally {
            setEmail('');
            setToken('');
        }
    };

    const value = {
        email,
        token,
        isAuthenticated: !!token,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}