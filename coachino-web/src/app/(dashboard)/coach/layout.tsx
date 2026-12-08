import type {ReactNode} from 'react';
import {CoachAuthGuard} from "@/components/auth/auth-guard";

export const instant = false;

export default function CoachLayout({children}: { children: ReactNode }) {
    return <CoachAuthGuard>{children}</CoachAuthGuard>;
}