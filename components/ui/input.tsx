/**
 * ============================================================================
 * INPUT — Styled text input field.
 * ============================================================================
 *
 * WHAT: A basic text input with dark theme styling.
 *
 * WHY: Used in login/register forms and settings. Consistent styling across
 * all form fields in the app.
 *
 * FUTURE: Can be wrapped with form libraries (React Hook Form, Formik)
 * for validation when real auth forms are needed.
 * ============================================================================
 */

import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-text-secondary"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          "w-full px-3.5 py-2.5 rounded-lg",
          "bg-bg-elevated border border-border text-text-primary",
          "placeholder:text-text-muted",
          "transition-colors duration-[var(--duration-fast)]",
          "hover:border-border-strong",
          "focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30",
          error && "border-status-busy focus:border-status-busy focus:ring-status-busy/30",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-xs text-status-busy mt-0.5">{error}</p>
      )}
    </div>
  );
}
