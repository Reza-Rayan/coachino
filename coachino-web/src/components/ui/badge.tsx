import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
    "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors [&>svg]:pointer-events-none [&>svg]:size-3.5",
    {
      variants: {
        variant: {
          default:
              "border-primary/20 bg-primary/12 text-primary dark:bg-primary/20",
          solid:
              "border-transparent bg-primary text-primary-foreground",
          secondary:
              "border-border/60 bg-secondary text-secondary-foreground",
          outline:
              "border-border/80 bg-background/60 text-foreground",
          destructive:
              "border-destructive/20 bg-destructive/12 text-destructive dark:bg-destructive/20",
          success:
              "border-emerald-500/25 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400",
          warning:
              "border-amber-500/25 bg-amber-500/12 text-amber-700 dark:text-amber-400",
          info:
              "border-sky-500/25 bg-sky-500/12 text-sky-700 dark:text-sky-400",
        },
      },
      defaultVariants: {
        variant: "default",
      },
    }
)

function Badge({
                 className,
                 variant = "default",
                 ...props
               }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
      <span
          data-slot="badge"
          className={cn(badgeVariants({ variant }), className)}
          {...props}
      />
  )
}

export { Badge, badgeVariants }