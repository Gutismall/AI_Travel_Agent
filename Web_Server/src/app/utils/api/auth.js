import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Plain axios instance (no interceptors) for auth endpoints that don't use Bearer tokens
const authAxios = axios.create({ baseURL: BASE_URL });

/**
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ accessToken: string, refreshToken: string, user: object }>}
 */
export const loginUser = async (email, password) => {
    try {
        const res = await authAxios.post('/api/auth/login', { email, password });
        return res.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || 'Login failed');
    }
};

/**
 * @param {string} username
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ message: string }>}
 */
export const registerUser = async (username, email, password) => {
    try {
        const res = await authAxios.post('/api/auth/register', { username, email, password });
        return res.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || 'Registration failed');
    }
};

/**
 * @param {string} refreshToken
 * @returns {Promise<{ accessToken: string, refreshToken: string }>}
 */
export const refreshAccessToken = async (refreshToken) => {
    try {
        const res = await authAxios.get('/api/auth/refresh', {
            headers: { 'x-refresh-token': refreshToken },
        });
        return res.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || 'Token refresh failed');
    }
};

/**
 * @param {string} refreshToken
 * @returns {Promise<{ message: string }>}
 */
export const logoutUser = async (refreshToken) => {
    try {
        const res = await authAxios.post('/api/auth/logout', null, {
            headers: { 'x-refresh-token': refreshToken },
        });
        return res.data;
    } catch (err) {
        throw new Error(err.response?.data?.message || 'Logout failed');
    }
};

/**
 * @param {string} accessToken
 * @returns {Promise<{ valid: boolean, user: object }>}
 */
export const verifyToken = async (accessToken) => {
    try {
        const res = await authAxios.get('/api/auth/verify', {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        return res.data;
    } catch {
        throw new Error('Token is invalid or expired');
    }
};
