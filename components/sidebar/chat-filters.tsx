"use client";

/**
 * ============================================================================
 * CHAT FILTERS — Tab bar for filtering conversations (All, Unread, Archived).
 * ============================================================================
 *
 * WHAT: Horizontal tabs that filter the conversation list.
 *
 * WHY: Users need to quickly find unread messages or access archived chats.
 * Tabs provide a familiar, discoverable filtering mechanism.
 *
 * FUTURE: Currently filters mock data client-side. When backend is added:
 *   - Each tab triggers a different API call or query parameter:
 *       GET /api/conversations?filter=all
 *       GET /api/conversations?filter=unread
 *       GET /api/conversations?filter=archived
 *   - Unread count per filter could be shown in the tab labels.
 *
 * DATA FLOW:
 *   Tab click → onChange(filter) → parent updates state → ConversationList re-filters
 * ============================================================================
 */

import { cn } from "@/lib/utils";
import type { ChatFilter } from "@/lib/types";

interface ChatFiltersProps {
  activeFilter: ChatFilter;
  onChange: (filter: ChatFilter) => void;
  unreadCount?: number;
}

const filters: { value: ChatFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "archived", label: "Archived" },
];

export default function ChatFilters({
  activeFilter,
  onChange,
  unreadCount,
}: ChatFiltersProps) {
  return (
    <div className="flex gap-1 p-1 bg-bg-elevated rounded-lg">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={cn(
            "flex-1 px-3 py-1.5 rounded-md text-sm font-medium",
            "transition-all duration-[var(--duration-fast)] cursor-pointer",
            "focus-ring",
            activeFilter === value
              ? "bg-accent text-white shadow-sm"
              : "text-text-muted hover:text-text-secondary hover:bg-bg-surface-hover"
          )}
        >
          {label}
          {value === "unread" && unreadCount ? (
            <span className="ml-1.5 text-xs opacity-75">({unreadCount})</span>
          ) : null}
        </button>
      ))}
    </div>
  );
}
