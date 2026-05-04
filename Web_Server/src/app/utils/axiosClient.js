import axios from 'axios';
import { getTokens, saveTokens, clearTokens } from './TokenHelper';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const apiClient = axios.create({ baseURL: BASE_URL });

// REQUEST: attach access token to every request
apiClient.interceptors.request.use((config) => {
    const { accessToken } = getTokens();
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

// RESPONSE: on 401, refresh token and retry once
apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;
        if (error.response?.status === 401 && !original._retry) {
            original._retry = true;
            const { refreshToken } = getTokens();
            if (!refreshToken) {
                clearTokens();
                window.location.href = '/auth/login';
                return Promise.reject(error);
            }
            try {
                const res = await axios.get(`${BASE_URL}/api/auth/refresh`, {
                    headers: { 'x-refresh-token': refreshToken },
                });
                saveTokens(res.data.accessToken, res.data.refreshToken);
                original.headers.Authorization = `Bearer ${res.data.accessToken}`;
                return apiClient(original);
            } catch {
                clearTokens();
                window.location.href = '/auth/login';
                return Promise.reject(error);
            }
        }
        return Promise.reject(error);
    }
);

export default apiClient;
