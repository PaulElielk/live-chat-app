"use client";

/**
 * ============================================================================
 * CHAT PANEL — Main chat area orchestrator.
 * ============================================================================
 *
 * WHAT: Combines ChatHeader, MessageList, and MessageComposer into the
 * complete chat experience for a selected conversation.
 *
 * WHY: Acts as the controller for the chat view. It:
 *   1. Receives the active conversation and its messages
 *   2. Handles "send message" actions (currently adds to local state)
 *   3. Passes data down to child components
 *
 * FUTURE:
 * - onSend → POST /api/conversations/:id/messages + socket.emit('message:send')
 * - Messages come from React Query with real-time WebSocket updates
 * - Typing indicator events emitted/received via WebSocket
 * - Message pagination on scroll-up
 *
 * DATA FLOW:
 *   Parent passes: conversation, messages, event handlers
 *   ChatPanel renders: ChatHeader + MessageList + MessageComposer
 *   User sends message → onSendMessage(content) → parent handles
 * ============================================================================
 */

import ChatHeader from "./chat-header";
import MessageList from "./message-list";
import MessageComposer from "./message-composer";
import type { Message, Conversation } from "@/lib/types";

interface ChatPanelProps {
  conversation: Conversation;
  messages: Message[];
  currentUserId: string;
  onSendMessage: (content: string) => void;
  onToggleInfoPanel?: () => void;
  onBack?: () => void;
  showBackButton?: boolean;
  isTyping?: boolean;
}

export default function ChatPanel({
  conversation,
  messages,
  currentUserId,
  onSendMessage,
  onToggleInfoPanel,
  onBack,
  showBackButton = false,
  isTyping = false,
}: ChatPanelProps) {
  return (
    <div className="flex flex-col h-full bg-bg-base">
      {/* Header */}
      <ChatHeader
        conversation={conversation}
        currentUserId={currentUserId}
        onToggleInfoPanel={onToggleInfoPanel}
        onBack={onBack}
        showBackButton={showBackButton}
      />

      {/* Messages */}
      <MessageList
        messages={messages}
        currentUserId={currentUserId}
        conversation={conversation}
        isTyping={isTyping}
      />

      {/* Composer */}
      <MessageComposer onSend={onSendMessage} />
    </div>
  );
}
