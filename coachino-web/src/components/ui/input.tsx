import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
    return (
        <input
            type={type}
            data-slot="input"
            className={cn(
                "flex h-10 w-full min-w-0 rounded-xl border border-border/80 bg-background/80 px-3.5 py-2 text-sm shadow-2xs transition-all duration-200 outline-none",
                "placeholder:text-muted-foreground/70 selection:bg-primary/20 selection:text-primary",
                "hover:border-primary/40",
                "focus-visible:border-primary focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-primary/20",
                "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
                "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
                "dark:border-input dark:bg-input/25 dark:focus-visible:bg-input/40",
                className
            )}
            {...props}
        />
    )
}

export { Input }