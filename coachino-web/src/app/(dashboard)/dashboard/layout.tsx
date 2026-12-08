import type {ReactNode} from 'react';
import {ClientAuthGuard} from "@/components/auth/auth-guard";

export default function ClientRoleLayout({
                                             children,
                                         }: {
    children: ReactNode;
}) {
    return (
        <ClientAuthGuard>
            {children}
        </ClientAuthGuard>
    );
}