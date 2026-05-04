'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { verifyToken, refreshAccessToken } from '../utils/api/auth';
import { getTokens, saveTokens, clearTokens } from '../utils/TokenHelper';

// AuthContext now only loads the user object for display.
// Route protection (who can access which page) lives in src/middleware.js,
// which runs on the Edge before any page is rendered.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const { accessToken, refreshToken } = getTokens();
            if (!accessToken || !refreshToken) {
                setLoading(false);
                return;
            }

            try {
                const response = await verifyToken(accessToken);
                setUser(response.user);
            } catch {
                try {
                    const newTokens = await refreshAccessToken(refreshToken);
                    saveTokens(newTokens.accessToken, newTokens.refreshToken);
                    const retryResponse = await verifyToken(newTokens.accessToken);
                    setUser(retryResponse.user);
                } catch {
                    // Both tokens invalid — clear them. Middleware will
                    // block the next protected-route navigation.
                    clearTokens();
                }
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    const logout = useCallback(() => {
        clearTokens();
        setUser(null);
        router.push('/auth/login');
    }, [router]);

    return (
        <AuthContext.Provider value={{ user, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }
    return context;
}
