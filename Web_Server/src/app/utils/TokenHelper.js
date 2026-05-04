const COOKIE_ATTRS = 'path=/; SameSite=Lax';
const MAX_AGE_30_DAYS = 30 * 24 * 60 * 60;

const getCookie = (name) => {
    if (typeof document === 'undefined') return null;
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
};

const setCookie = (name, value, maxAge = MAX_AGE_30_DAYS) => {
    if (typeof document === 'undefined') return;
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAge}; ${COOKIE_ATTRS}`;
};

const deleteCookie = (name) => {
    if (typeof document === 'undefined') return;
    document.cookie = `${name}=; max-age=0; ${COOKIE_ATTRS}`;
};

export const getTokens = () => ({
    accessToken: getCookie('access_token'),
    refreshToken: getCookie('refresh_token'),
});

export const saveTokens = (accessToken, refreshToken) => {
    setCookie('access_token', accessToken);
    setCookie('refresh_token', refreshToken);
};

export const clearTokens = () => {
    deleteCookie('access_token');
    deleteCookie('refresh_token');
};

export const isAuthenticated = () => {
    const { accessToken, refreshToken } = getTokens();
    return !!(accessToken && refreshToken);
};
