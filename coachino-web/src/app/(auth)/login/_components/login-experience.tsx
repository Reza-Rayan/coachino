'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import type { AuthLoginRole } from '@/types/auth.types';
import { LoginFormCard } from './login-form-card';
import { AuthRoleShowcase } from './auth-role-showcase';

export function LoginExperience() {
    const searchParams = useSearchParams();
    const initialRoleParam = searchParams.get('role')?.toUpperCase();

    const [selectedRole, setSelectedRole] = useState<AuthLoginRole>(
        initialRoleParam === 'COACH' ? 'COACH' : 'CLIENT',
    );

    useEffect(() => {
        if (initialRoleParam === 'COACH') {
            setSelectedRole('COACH');
        } else if (initialRoleParam === 'CLIENT') {
            setSelectedRole('CLIENT');
        }
    }, [initialRoleParam]);

    return (
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-4 py-10 sm:px-6 lg:justify-between lg:gap-12">
            {/* Right Column: Interactive Login Card */}
            <div className="flex w-full justify-center lg:w-[46%] lg:justify-start">
                <LoginFormCard
                    selectedRole={selectedRole}
                    onRoleChange={setSelectedRole}
                />
            </div>

            {/* Left Column: Role-Reactive Showcase */}
            <div className="hidden lg:block lg:w-[54%]">
                <AuthRoleShowcase selectedRole={selectedRole} />
            </div>
        </div>
    );
}