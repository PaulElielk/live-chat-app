"use client";

/**
 * ============================================================================
 * SEARCH INPUT — Sidebar search with icon and clear button.
 * ============================================================================
 *
 * WHAT: A search input with a search icon prefix and an X button to clear.
 *
 * WHY: Used in the sidebar to filter conversations. Controlled component that
 * reports its value via onChange callback.
 *
 * FUTURE: Will debounce input (300ms) and call a search API endpoint:
 *   GET /api/conversations/search?q=...
 *   GET /api/users/search?q=...
 * Results will include both conversation matches and user matches (to start new chats).
 * ============================================================================
 */

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search conversations...",
  className,
}: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full pl-9 pr-9 py-2 rounded-lg text-sm",
          "bg-bg-elevated border border-border text-text-primary",
          "placeholder:text-text-muted",
          "transition-colors duration-[var(--duration-fast)]",
          "hover:border-border-strong",
          "focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30"
        )}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full
                     text-text-muted hover:text-text-primary hover:bg-bg-surface-hover
                     transition-colors cursor-pointer"
          aria-label="Clear search"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
