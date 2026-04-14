/**
 * ============================================================================
 * MESSAGE BUBBLE — Individual chat message (sent or received).
 * ============================================================================
 *
 * WHAT: A styled message bubble with content, timestamp, and delivery status.
 * Sent messages are right-aligned with accent color; received are left-aligned.
 *
 * WHY: The core visual element of any chat app. Differentiated styling for
 * sent vs received provides instant visual orientation.
 *
 * VISUAL DETAILS:
 * - Sent (isMine): Right-aligned, indigo/accent background, white text
 * - Received: Left-aligned, dark background, light text
 * - Includes timestamp and delivery status (sent messages only)
 * - Group chats show sender name above received messages
 *
 * FUTURE:
 * - Message.type will determine rendering (text, image, file, voice)
 * - Replies (replyTo) will show a quoted message above the content
 * - Reactions will be shown below the bubble
 * - Long press / right-click for context menu (reply, forward, delete)
 * ============================================================================
 */

import { cn, formatTimestamp } from "@/lib/utils";
import MessageStatus from "./message-status";
import type { Message } from "@/lib/types";

interface MessageBubbleProps {
  message: Message;
  isMine: boolean;
  senderName?: string;
  showSender?: boolean; // Show sender name (for group chats)
}

export default function MessageBubble({
  message,
  isMine,
  senderName,
  showSender = false,
}: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "flex flex-col max-w-[75%] animate-slide-up",
        isMine ? "self-end items-end" : "self-start items-start"
      )}
    >
      {/* Sender name (group chats, received messages only) */}
      {showSender && !isMine && senderName && (
        <span className="text-[11px] font-medium text-accent ml-1 mb-1">
          {senderName}
        </span>
      )}

      {/* Bubble */}
      <div
        className={cn(
          "px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed break-words",
          isMine
            ? "bg-bubble-sent text-bubble-sent-text rounded-br-md"
            : "bg-bubble-received text-bubble-received-text rounded-bl-md"
        )}
      >
        {message.content}
      </div>

      {/* Timestamp + Status */}
      <div className="flex items-center gap-1 mt-1 px-1">
        <span className="text-[10px] text-text-muted">
          {formatTimestamp(message.timestamp, "time")}
        </span>
        {isMine && <MessageStatus status={message.status} />}
      </div>
    </div>
  );
}
