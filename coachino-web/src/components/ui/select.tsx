"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import { cn } from "cn"

function Select({ ...props }: SelectPrimitive.Root.Props<string>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup({ ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
      <SelectPrimitive.Value
          data-slot="select-value"
          className={cn("line-clamp-1 flex items-center gap-2", className)}
          {...props}
      />
  )
}

function SelectTrigger({
                         className,
                         children,
                         ...props
                       }: SelectPrimitive.Trigger.Props) {
  return (
      <SelectPrimitive.Trigger
          data-slot="select-trigger"
          className={cn(
              "flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-border/80 bg-background/80 px-3.5 py-2 text-sm whitespace-nowrap shadow-2xs transition-all duration-200 outline-none",
              "data-placeholder:text-muted-foreground/70",
              "hover:border-primary/40",
              "focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
              "dark:border-input dark:bg-input/25",
              className
          )}
          {...props}
      >
        {children}
        <SelectPrimitive.Icon>
          <ChevronDownIcon className="size-4 text-muted-foreground transition-transform duration-200" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
  )
}

function SelectContent({
                         className,
                         children,
                         sideOffset = 6,
                         ...props
                       }: SelectPrimitive.Popup.Props & {
  sideOffset?: number
}) {
  return (
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner sideOffset={sideOffset} className="z-50">
          <SelectPrimitive.Popup
              data-slot="select-content"
              className={cn(
                  "max-h-72 min-w-[var(--anchor-width)] overflow-x-hidden overflow-y-auto rounded-xl border border-border/80 bg-popover p-1.5 text-popover-foreground shadow-lg shadow-black/10 transition-all duration-150 outline-none",
                  "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
                  "dark:border-border/60 dark:shadow-black/35",
                  className
              )}
              {...props}
          >
            <SelectScrollUpButton />
            {children}
            <SelectScrollDownButton />
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
  )
}

function SelectLabel({
                       className,
                       ...props
                     }: SelectPrimitive.GroupLabel.Props) {
  return (
      <SelectPrimitive.GroupLabel
          data-slot="select-label"
          className={cn("px-2.5 py-1.5 text-xs font-semibold text-muted-foreground", className)}
          {...props}
      />
  )
}

function SelectItem({
                      className,
                      children,
                      ...props
                    }: SelectPrimitive.Item.Props) {
  return (
      <SelectPrimitive.Item
          data-slot="select-item"
          className={cn(
              "relative flex w-full cursor-pointer items-center gap-2 rounded-lg py-2 ps-3 pe-8 text-sm transition-colors outline-none select-none",
              "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
              "data-selected:font-medium data-selected:text-primary",
              "data-disabled:pointer-events-none data-disabled:opacity-50",
              className
          )}
          {...props}
      >
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        <SelectPrimitive.ItemIndicator className="absolute end-2.5 flex size-4 items-center justify-center text-primary">
          <CheckIcon className="size-4" />
        </SelectPrimitive.ItemIndicator>
      </SelectPrimitive.Item>
  )
}

function SelectSeparator({
                           className,
                           ...props
                         }: SelectPrimitive.Separator.Props) {
  return (
      <SelectPrimitive.Separator
          data-slot="select-separator"
          className={cn("my-1 h-px bg-border/70", className)}
          {...props}
      />
  )
}

function SelectScrollUpButton({
                                className,
                                ...props
                              }: SelectPrimitive.ScrollUpArrow.Props) {
  return (
      <SelectPrimitive.ScrollUpArrow
          data-slot="select-scroll-up-button"
          className={cn("flex cursor-default items-center justify-center py-1 text-muted-foreground", className)}
          {...props}
      >
        <ChevronUpIcon className="size-4" />
      </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
                                  className,
                                  ...props
                                }: SelectPrimitive.ScrollDownArrow.Props) {
  return (
      <SelectPrimitive.ScrollDownArrow
          data-slot="select-scroll-down-button"
          className={cn("flex cursor-default items-center justify-center py-1 text-muted-foreground", className)}
          {...props}
      >
        <ChevronDownIcon className="size-4" />
      </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}