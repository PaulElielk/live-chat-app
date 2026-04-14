/**
 * ============================================================================
 * TYPING INDICATOR — Animated "someone is typing" bubble.
 * ============================================================================
 *
 * WHAT: Three animated dots in a message bubble shape, shown when another
 * user is typing in the conversation.
 *
 * WHY: Provides real-time feedback that the other person is engaged and
 * about to send a message. Reduces perceived wait time.
 *
 * FUTURE: Driven by WebSocket typing events:
 *   - When user starts typing: socket.emit('typing:start', { conversationId })
 *   - Server relays to other participants
 *   - Displayed for 3 seconds, reset on each new typing event
 *   - Cleared on 'typing:stop' or when message is sent
 *
 * DATA FLOW:
 *   Parent passes: typingUsers (array of user names currently typing)
 *   If empty, component returns null (nothing rendered)
 * ============================================================================
 */

import Avatar from "@/components/ui/avatar";

interface TypingIndicatorProps {
  userName?: string;
  userAvatar?: string;
}

export default function TypingIndicator({
  userName = "Someone",
  userAvatar,
}: TypingIndicatorProps) {
  return (
    <div className="flex items-end gap-2 px-4 py-1 animate-fade-in">
      <Avatar src={userAvatar} name={userName} size="sm" />
      <div className="bg-bubble-received rounded-2xl rounded-bl-md px-4 py-3">
        <div className="flex items-center gap-1">
          <span
            className="w-1.5 h-1.5 rounded-full bg-text-muted"
            style={{ animation: "typing-dot 1.4s infinite 0s" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-text-muted"
            style={{ animation: "typing-dot 1.4s infinite 0.2s" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-text-muted"
            style={{ animation: "typing-dot 1.4s infinite 0.4s" }}
          />
        </div>
      </div>
    </div>
  );
}
