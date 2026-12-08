import {apiClient} from '@/lib/api-client';
import type {AuthSessionResponse, SendOtpDto, SendOtpResponse, VerifyOtpDto,} from '@/types/auth.types';

interface ApiSingleResponse<T> {
    success: boolean;
    statusCode: number;
    message: string;
    data: T;
}

export async function sendOtp(payload: SendOtpDto): Promise<SendOtpResponse> {
    const {data} = await apiClient.post<ApiSingleResponse<SendOtpResponse>>(
        '/auth/send-otp',
        payload,
    );
    return data?.data ?? (data as unknown as SendOtpResponse);
}

export async function verifyOtp(
    payload: VerifyOtpDto,
): Promise<AuthSessionResponse> {
    const {data} = await apiClient.post<ApiSingleResponse<AuthSessionResponse>>(
        '/auth/verify-otp',
        payload,
    );
    return data?.data ?? (data as unknown as AuthSessionResponse);
}

export async function logoutRequest(): Promise<void> {
    try {
        await apiClient.post('/auth/logout');
    } catch {
        // Ignore network errors during logout cleanup
    }
}