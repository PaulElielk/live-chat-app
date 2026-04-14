"use client";

/**
 * ============================================================================
 * MESSAGE COMPOSER — Input area for typing and sending messages.
 * ============================================================================
 *
 * WHAT: The bottom bar of the chat panel containing a text input, emoji
 * button placeholder, attachment button placeholder, and send button.
 *
 * WHY: The primary input mechanism for the app. Separated so it can manage
 * its own local state (input value) independently from the message list.
 *
 * FEATURES:
 * - Send button disabled when input is empty
 * - Enter key sends message (Shift+Enter for new line in future)
 * - Emoji and attachment buttons are placeholder UI
 *
 * FUTURE:
 * - onSend will call the API: POST /api/conversations/:id/messages
 * - Optimistic update: add message to local state immediately with status 'sending'
 * - WebSocket emit: socket.emit('message:send', { conversationId, content })
 * - Typing indicator: emit 'typing:start' when user types, debounce 'typing:stop'
 * - Emoji picker: integrate a library like emoji-mart
 * - File uploads: drag-and-drop + file input → upload to object storage
 *
 * DATA FLOW:
 *   User types → local state updates → Enter/Click Send → onSend(content) → parent handles
 * ============================================================================
 */

import { useState, useRef, type KeyboardEvent } from "react";
import Button from "@/components/ui/button";
import { Send, Smile, Paperclip } from "lucide-react";

interface MessageComposerProps {
  onSend: (content: string) => void;
  disabled?: boolean;
}

export default function MessageComposer({
  onSend,
  disabled = false,
}: MessageComposerProps) {
  const [content, setContent] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmed = content.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setContent("");
    // Re-focus input after sending
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isEmpty = content.trim().length === 0;

  return (
    <div className="border-t border-border bg-bg-surface px-4 py-3">
      <div className="flex items-end gap-2 max-w-3xl mx-auto">
        {/* Attachment button placeholder */}
        <Button
          variant="icon"
          size="sm"
          aria-label="Attach file"
          title="Attach file (coming soon)"
        >
          <Paperclip className="w-4.5 h-4.5" />
        </Button>

        {/* Text input */}
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            disabled={disabled}
            rows={1}
            className="w-full px-4 py-2.5 rounded-xl text-sm resize-none
                       bg-bg-elevated border border-border text-text-primary
                       placeholder:text-text-muted
                       hover:border-border-strong
                       focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30
                       transition-colors duration-[var(--duration-fast)]
                       max-h-32 overflow-y-auto"
            style={{ minHeight: "40px" }}
          />
        </div>

        {/* Emoji button placeholder */}
        <Button
          variant="icon"
          size="sm"
          aria-label="Add emoji"
          title="Emoji (coming soon)"
        >
          <Smile className="w-4.5 h-4.5" />
        </Button>

        {/* Send button */}
        <Button
          variant="primary"
          size="sm"
          onClick={handleSend}
          disabled={isEmpty || disabled}
          aria-label="Send message"
          className="rounded-xl px-3"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
