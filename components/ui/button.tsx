/**
 * ============================================================================
 * BUTTON — Variant-based button component.
 * ============================================================================
 *
 * WHAT: A reusable button with multiple visual variants.
 *
 * VARIANTS:
 * - primary: Filled accent color (main CTA)
 * - secondary: Subtle background (secondary actions)
 * - ghost: No background, only text (toolbar actions)
 * - icon: Square, icon-only button (composer actions, header actions)
 *
 * FUTURE: No backend connection needed — pure UI component.
 * ============================================================================
 */

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "icon";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const variantClasses = {
  primary:
    "bg-accent hover:bg-accent-hover text-white shadow-sm active:scale-[0.98]",
  secondary:
    "bg-bg-elevated hover:bg-bg-surface-active text-text-primary border border-border",
  ghost:
    "bg-transparent hover:bg-bg-surface-hover text-text-secondary hover:text-text-primary",
  icon: "bg-transparent hover:bg-bg-surface-hover text-text-muted hover:text-text-primary rounded-full",
};

const sizeClasses = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

const iconSizeClasses = {
  sm: "w-8 h-8",
  md: "w-9 h-9",
  lg: "w-11 h-11",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium",
        "transition-all duration-[var(--duration-fast)] cursor-pointer",
        "focus-ring disabled:opacity-40 disabled:pointer-events-none",
        variant === "icon" ? iconSizeClasses[size] : sizeClasses[size],
        variantClasses[variant],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
