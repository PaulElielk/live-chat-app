"use client";

/**
 * ============================================================================
 * SIDEBAR — Main left sidebar containing search, filters, and conversation list.
 * ============================================================================
 *
 * WHAT: The complete left panel of the messenger layout. Contains:
 *   1. App logo / title
 *   2. Search input
 *   3. Chat filter tabs (All / Unread / Archived)
 *   4. Scrollable conversation list
 *   5. Current user profile summary at the bottom
 *
 * WHY: The sidebar is the navigation hub of the app. Users browse, search,
 * and select conversations from here. It's separated into its own component
 * because on mobile it becomes a drawer overlay, controlled by the parent layout.
 *
 * RESPONSIVE BEHAVIOR:
 * - Desktop (>1024px): Always visible, fixed width
 * - Tablet (768-1024px): Narrower, but still visible
 * - Mobile (<768px): Hidden by default, slides in as drawer overlay
 *
 * FUTURE:
 * - Search will debounce to a search API
 * - Conversation list will be driven by React Query
 * - Real-time updates (new messages, typing indicators) via WebSocket
 * - "New chat" button will open a user search dialog
 *
 * DATA FLOW:
 *   Parent passes: conversations, currentUser, activeConversationId
 *   Sidebar manages: searchQuery, activeFilter (local UI state)
 *   Sidebar emits: onSelectConversation(id), onClose (mobile)
 * ============================================================================
 */

import { useState } from "react";
import SearchInput from "@/components/ui/search-input";
import ChatFilters from "./chat-filters";
import ConversationList from "./conversation-list";
import UserProfileSummary from "./user-profile-summary";
import type { Conversation, ChatFilter, User } from "@/lib/types";
import { MessageCircle, SquarePen } from "lucide-react";
import Button from "@/components/ui/button";

interface SidebarProps {
  conversations: Conversation[];
  currentUser: User;
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
}

export default function Sidebar({
  conversations,
  currentUser,
  activeConversationId,
  onSelectConversation,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<ChatFilter>("all");

  const totalUnread = conversations.reduce(
    (sum, c) => sum + (c.isArchived ? 0 : c.unreadCount),
    0
  );

  return (
    <div className="flex flex-col h-full bg-bg-surface">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <MessageCircle className="w-4.5 h-4.5 text-white" />
            </div>
            <h1 className="text-lg font-bold text-text-primary tracking-tight">
              Pulse
            </h1>
          </div>
          <Button variant="icon" size="sm" aria-label="New conversation">
            <SquarePen className="w-4.5 h-4.5" />
          </Button>
        </div>

        {/* Search */}
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search conversations..."
          className="mb-3"
        />

        {/* Filters */}
        <ChatFilters
          activeFilter={activeFilter}
          onChange={setActiveFilter}
          unreadCount={totalUnread}
        />
      </div>

      {/* ── Conversation list (scrollable) ────────────────────────────── */}
      <div className="flex-1 overflow-y-auto py-2">
        <ConversationList
          conversations={conversations}
          currentUserId={currentUser.id}
          activeConversationId={activeConversationId}
          onSelectConversation={onSelectConversation}
          searchQuery={searchQuery}
          filter={activeFilter}
        />
      </div>

      {/* ── User profile ─────────────────────────────────────────────── */}
      <UserProfileSummary user={currentUser} />
    </div>
  );
}
