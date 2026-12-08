import type { User, UserRole } from './user.types';

export type AuthLoginRole = Extract<UserRole, 'CLIENT' | 'COACH'>;

export interface SendOtpDto {
    phone: string;
}

export interface SendOtpResponse {
    expiresIn?: number;
    isNewUser?: boolean;
    debugCode?: string;
}

export interface VerifyOtpDto {
    phone: string;
    code: string;
}

export interface AuthSessionResponse {
    user: User;
    accessToken: string;
}