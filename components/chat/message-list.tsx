"use client";

/**
 * ============================================================================
 * MESSAGE LIST — Scrollable list of messages with date separators.
 * ============================================================================
 *
 * WHAT: The core scrollable area displaying all messages in a conversation.
 * Groups messages by date and inserts DateSeparator components between groups.
 * Auto-scrolls to the bottom when new messages arrive.
 *
 * WHY: Separate from ChatPanel so it handles only message rendering and
 * scroll behavior. ChatPanel orchestrates the full chat experience.
 *
 * FUTURE:
 * - Infinite scroll upward for message history pagination:
 *     GET /api/conversations/:id/messages?cursor=msg-id&limit=50
 * - Scroll position preservation when loading older messages
 * - Virtualization (react-window) for conversations with thousands of messages
 * - WebSocket pushes new messages → appended to bottom
 *
 * DATA FLOW:
 *   messages[] → groupMessagesByDate() → render DateSeparator + MessageBubble[]
 *   New message → parent updates messages state → auto-scroll to bottom
 * ============================================================================
 */

import { useEffect, useRef } from "react";
import MessageBubble from "./message-bubble";
import DateSeparator from "./date-separator";
import TypingIndicator from "./typing-indicator";
import { groupMessagesByDate } from "@/lib/utils";
import type { Message, Conversation } from "@/lib/types";

interface MessageListProps {
  messages: Message[];
  currentUserId: string;
  conversation: Conversation;
  isTyping?: boolean;
}

export default function MessageList({
  messages,
  currentUserId,
  conversation,
  isTyping = false,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isTyping]);

  const grouped = groupMessagesByDate(messages);
  const isGroup = conversation.type === "group";

  // Find participant name by senderId
  const getSenderName = (senderId: string): string | undefined =>
    conversation.participants.find((p) => p.id === senderId)?.name;

  // Determine the typing user (for display purposes, use first non-current participant)
  const typingUser = conversation.participants.find((p) => p.id !== currentUserId);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4">
      <div className="flex flex-col gap-1 max-w-3xl mx-auto">
        {grouped.map((group) => (
          <div key={group.date}>
            <DateSeparator date={group.date} />
            {group.messages.map((message) => (
              <div key={message.id} className="flex flex-col py-0.5">
                <MessageBubble
                  message={message}
                  isMine={message.senderId === currentUserId}
                  senderName={getSenderName(message.senderId)}
                  showSender={isGroup}
                />
              </div>
            ))}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && typingUser && (
          <TypingIndicator
            userName={typingUser.name}
            userAvatar={typingUser.avatar}
          />
        )}

        {/* Invisible anchor for auto-scroll */}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
