import axios, {AxiosError, type InternalAxiosRequestConfig} from 'axios';
import {useAuthStore} from '@/stores/auth.store';

const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

let isRefreshing = false;
let failedQueue: Array<{
    resolve: (token: string | null) => void;
    reject: (error: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null = null) {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
}

apiClient.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().accessToken;
        if (typeof token === 'string' && token.length > 0 && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as RetryableRequestConfig | undefined;

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            originalRequest.url?.includes('/auth/send-otp') ||
            originalRequest.url?.includes('/auth/verify-otp') ||
            originalRequest.url?.includes('/auth/refresh')
        ) {
            return Promise.reject(error);
        }

        if (isRefreshing) {
            return new Promise<string | null>((resolve, reject) => {
                failedQueue.push({resolve, reject});
            }).then((newToken) => {
                if (newToken && originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                }
                return apiClient(originalRequest);
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
            const currentRefreshToken = useAuthStore.getState().refreshToken;

            const {data} = await axios.post(
                `${API_BASE_URL}/auth/refresh`,
                currentRefreshToken ? {refreshToken: currentRefreshToken} : {},
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'application/json',
                    },
                },
            );

            const payload = data?.data ?? data;
            const newAccessToken: string | null =
                typeof payload?.accessToken === 'string' ? payload.accessToken : null;
            const newRefreshToken: string | undefined =
                typeof payload?.refreshToken === 'string'
                    ? payload.refreshToken
                    : undefined;

            if (!newAccessToken) {
                throw new Error('توکن جدید از سرور دریافت نشد.');
            }

            useAuthStore.getState().setTokens(newAccessToken, newRefreshToken);

            processQueue(null, newAccessToken);

            if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            }

            return apiClient(originalRequest);
        } catch (refreshError) {
            processQueue(refreshError, null);
            useAuthStore.getState().logout();

            if (
                typeof window !== 'undefined' &&
                window.location.pathname !== '/login'
            ) {
                window.location.href = '/login';
            }

            return Promise.reject(refreshError);
        } finally {
            isRefreshing = false;
        }
    },
);