"use client";

/**
 * ============================================================================
 * CONVERSATION LIST — Scrollable list of conversations.
 * ============================================================================
 *
 * WHAT: A scrollable container rendering ConversationItem for each conversation.
 * Applies search filtering and tab filtering.
 *
 * WHY: Separated from Sidebar so it can be independently updated (e.g., when
 * new messages arrive via WebSocket, only this list needs to re-render).
 *
 * FUTURE:
 * - Replace mock data with React Query's `useQuery('conversations', ...)`
 * - WebSocket subscription updates conversation order and lastMessage in real-time
 * - Virtualize the list (react-window) for performance with many conversations
 *
 * DATA FLOW (current):
 *   mockConversations → filter by search + tab → map to ConversationItem
 *
 * DATA FLOW (future):
 *   useQuery → filter client-side or server-side → map to ConversationItem
 *   WebSocket event → invalidate query → re-fetch or optimistic update
 * ============================================================================
 */

import ConversationItem from "./conversation-item";
import EmptyState from "@/components/ui/empty-state";
import type { Conversation, ChatFilter } from "@/lib/types";
import { getConversationName } from "@/lib/utils";
import { MessageSquare, SearchX } from "lucide-react";

interface ConversationListProps {
  conversations: Conversation[];
  currentUserId: string;
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  searchQuery: string;
  filter: ChatFilter;
}

export default function ConversationList({
  conversations,
  currentUserId,
  activeConversationId,
  onSelectConversation,
  searchQuery,
  filter,
}: ConversationListProps) {
  // ── Filter conversations ────────────────────────────────────────────────
  let filtered = conversations;

  // Tab filter
  switch (filter) {
    case "unread":
      filtered = filtered.filter((c) => c.unreadCount > 0);
      break;
    case "archived":
      filtered = filtered.filter((c) => c.isArchived);
      break;
    case "all":
    default:
      filtered = filtered.filter((c) => !c.isArchived);
      break;
  }

  // Search filter
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter((c) => {
      const name = getConversationName(c, currentUserId).toLowerCase();
      const lastMsg = c.lastMessage?.content.toLowerCase() ?? "";
      return name.includes(query) || lastMsg.includes(query);
    });
  }

  // Sort: pinned first, then by last message time (newest first)
  filtered.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  // ── Empty states ────────────────────────────────────────────────────────
  if (filtered.length === 0) {
    if (searchQuery.trim()) {
      return (
        <EmptyState
          icon={<SearchX className="w-7 h-7" />}
          title="No results found"
          description={`No conversations matching "${searchQuery}"`}
          className="h-full"
        />
      );
    }

    if (filter === "unread") {
      return (
        <EmptyState
          icon={<MessageSquare className="w-7 h-7" />}
          title="All caught up!"
          description="No unread messages"
          className="h-full"
        />
      );
    }

    if (filter === "archived") {
      return (
        <EmptyState
          icon={<MessageSquare className="w-7 h-7" />}
          title="No archived chats"
          description="Archived conversations will appear here"
          className="h-full"
        />
      );
    }

    return (
      <EmptyState
        icon={<MessageSquare className="w-7 h-7" />}
        title="No conversations"
        description="Start a new chat to begin messaging"
        className="h-full"
      />
    );
  }

  return (
    <div className="flex flex-col gap-0.5 px-2">
      {filtered.map((conversation) => (
        <ConversationItem
          key={conversation.id}
          conversation={conversation}
          currentUserId={currentUserId}
          isActive={activeConversationId === conversation.id}
          onSelect={onSelectConversation}
        />
      ))}
    </div>
  );
}
