"use client";

/**
 * ============================================================================
 * MESSENGER PAGE — Main messenger experience.
 * ============================================================================
 *
 * WHAT: The core page of the app. Renders either the active chat panel or
 * a "no chat selected" empty state. Manages local message state and
 * simulated message sending.
 *
 * WHY: This is a client component because it manages interactive state:
 * - Which conversation is selected
 * - Messages in the current conversation
 * - Contact info panel visibility
 * - Simulated typing indicator
 *
 * RESPONSIVE BEHAVIOR:
 * - Mobile: Shows only the chat panel when a conversation is selected.
 *   Back arrow returns to the "no chat selected" state (sidebar re-opens).
 * - Desktop: Chat panel + optional contact info panel side by side.
 *
 * FUTURE:
 * - Messages loaded via React Query: useQuery(['messages', convId], fetchMessages)
 * - New messages received via WebSocket: socket.on('message:new', ...)
 * - Send message: mutation + socket.emit('message:send', ...)
 * - Typing events: socket.emit('typing:start') / socket.on('typing:start')
 * - Unread count cleared on conversation open: POST /api/conversations/:id/read
 *
 * DATA FLOW (current):
 *   Mock data → local state (useState)
 *   User sends message → appended to local state with status 'sent'
 *   Simulated reply → appended after 1.5s delay with typing indicator
 *
 * DATA FLOW (future):
 *   React Query cache → render messages
 *   WebSocket → push new messages into cache
 *   Send → optimistic update + API call
 * ============================================================================
 */

import { useState, useCallback, useMemo, useEffect } from "react";
import { useAppLayout } from "../layout";
import ChatPanel from "@/components/chat/chat-panel";
import NoChatSelected from "@/components/chat/no-chat-selected";
import ContactInfoPanel from "@/components/contact/contact-info-panel";
import { currentUser, mockConversations, mockMessages } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { Message } from "@/lib/types";

export default function MessengerPage() {
  const { activeConversationId, setActiveConversationId, setMobileSidebarOpen } =
    useAppLayout();

  // ── Local message state (mirrors what React Query cache would hold) ─────
  const [messages, setMessages] = useState<Record<string, Message[]>>(mockMessages);
  const [isInfoPanelOpen, setInfoPanelOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = useMemo(
    () => mockConversations.find((c) => c.id === activeConversationId),
    [activeConversationId]
  );

  const activeMessages = useMemo(
    () => (activeConversationId ? messages[activeConversationId] ?? [] : []),
    [activeConversationId, messages]
  );

  // ── Handle sending a message ────────────────────────────────────────────
  const handleSendMessage = useCallback(
    (content: string) => {
      if (!activeConversationId) return;

      const newMessage: Message = {
        id: generateId(),
        conversationId: activeConversationId,
        senderId: currentUser.id,
        content,
        timestamp: new Date().toISOString(),
        status: "sent",
        type: "text",
      };

      setMessages((prev) => ({
        ...prev,
        [activeConversationId]: [...(prev[activeConversationId] ?? []), newMessage],
      }));

      // Simulate a reply after a short delay (demonstrates typing indicator)
      setIsTyping(true);
      const timeout = setTimeout(() => {
        setIsTyping(false);
        const replies = [
          "That sounds great! Let me check on my end.",
          "Got it, I'll get back to you shortly 👍",
          "Interesting! Can you share more details?",
          "Sure thing, let me look into that.",
          "Thanks for letting me know!",
          "I'll review this and follow up tomorrow.",
        ];
        const replyMessage: Message = {
          id: generateId(),
          conversationId: activeConversationId,
          senderId:
            activeConversation?.participants.find((p) => p.id !== currentUser.id)
              ?.id ?? "user-1",
          content: replies[Math.floor(Math.random() * replies.length)],
          timestamp: new Date().toISOString(),
          status: "delivered",
          type: "text",
        };

        setMessages((prev) => ({
          ...prev,
          [activeConversationId]: [
            ...(prev[activeConversationId] ?? []),
            replyMessage,
          ],
        }));
      }, 2000);

      return () => clearTimeout(timeout);
    },
    [activeConversationId, activeConversation]
  );

  const handleBack = useCallback(() => {
    setActiveConversationId(null);
    setMobileSidebarOpen(true);
  }, [setActiveConversationId, setMobileSidebarOpen]);

  // Open sidebar on mobile when no chat is selected
  useEffect(() => {
    if (!activeConversationId) {
      setMobileSidebarOpen(true);
    }
  }, [activeConversationId, setMobileSidebarOpen]);

  // ── Render ──────────────────────────────────────────────────────────────
  if (!activeConversation) {
    return <NoChatSelected />;
  }

  return (
    <div className="flex h-full">
      {/* Chat panel */}
      <div className="flex-1 min-w-0">
        <ChatPanel
          conversation={activeConversation}
          messages={activeMessages}
          currentUserId={currentUser.id}
          onSendMessage={handleSendMessage}
          onToggleInfoPanel={() => setInfoPanelOpen(!isInfoPanelOpen)}
          onBack={handleBack}
          showBackButton
          isTyping={isTyping}
        />
      </div>

      {/* Contact info panel (desktop only) */}
      {isInfoPanelOpen && (
        <aside className="hidden lg:block w-[var(--contact-panel-width)] shrink-0">
          <ContactInfoPanel
            conversation={activeConversation}
            currentUserId={currentUser.id}
            onClose={() => setInfoPanelOpen(false)}
          />
        </aside>
      )}
    </div>
  );
}
