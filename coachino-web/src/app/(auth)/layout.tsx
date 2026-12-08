import type {ReactNode} from 'react';

export default function AuthLayout({children}: { children: ReactNode }) {
    return (
        <div className="relative isolate flex min-h-dvh flex-col justify-center overflow-x-clip">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 start-1/4 -z-10 size-96 rounded-full bg-primary/12 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 end-1/4 -z-10 size-96 rounded-full bg-secondary/10 blur-[140px]"
            />
            {children}
        </div>
    );
}