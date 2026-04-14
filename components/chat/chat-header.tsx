"use client";

/**
 * ============================================================================
 * CHAT HEADER — Top bar of the chat panel.
 * ============================================================================
 *
 * WHAT: Displays the conversation name, avatar, online status, and action
 * buttons (info panel toggle, phone, video — placeholders).
 *
 * WHY: Provides context about who the user is chatting with and quick
 * access to conversation-level actions.
 *
 * ON MOBILE: Shows a back arrow to return to the sidebar.
 *
 * FUTURE:
 * - Status will be real-time via WebSocket presence
 * - Phone/video buttons will initiate WebRTC calls
 * - Info button will toggle the right-side contact panel
 * - "Last seen" will update in real-time
 *
 * DATA FLOW:
 *   Conversation + participants → render name/status
 *   Action buttons → emit callbacks to parent
 * ============================================================================
 */

import Avatar from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import StatusIndicator from "@/components/ui/status-indicator";
import {
  getConversationName,
  getConversationAvatar,
  getOtherParticipant,
  cn,
} from "@/lib/utils";
import type { Conversation } from "@/lib/types";
import {
  Phone,
  Video,
  Info,
  ArrowLeft,
  Users,
} from "lucide-react";

interface ChatHeaderProps {
  conversation: Conversation;
  currentUserId: string;
  onToggleInfoPanel?: () => void;
  onBack?: () => void; // mobile: go back to sidebar
  showBackButton?: boolean;
}

export default function ChatHeader({
  conversation,
  currentUserId,
  onToggleInfoPanel,
  onBack,
  showBackButton = false,
}: ChatHeaderProps) {
  const name = getConversationName(conversation, currentUserId);
  const avatar = getConversationAvatar(conversation, currentUserId);
  const otherUser = getOtherParticipant(conversation, currentUserId);
  const isGroup = conversation.type === "group";

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-bg-surface/80 backdrop-blur-sm">
      {/* Back button (mobile) */}
      {showBackButton && (
        <Button variant="icon" size="sm" onClick={onBack} aria-label="Back to conversations">
          <ArrowLeft className="w-5 h-5" />
        </Button>
      )}

      {/* Avatar */}
      <Avatar
        src={avatar}
        name={name}
        size="md"
        status={!isGroup ? otherUser?.status : undefined}
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h2 className="text-sm font-semibold text-text-primary truncate">
          {name}
        </h2>
        <div className="flex items-center gap-1.5 mt-0.5">
          {isGroup ? (
            <span className="text-xs text-text-muted flex items-center gap-1">
              <Users className="w-3 h-3" />
              {conversation.participants.length} members
            </span>
          ) : otherUser ? (
            <StatusIndicator status={otherUser.status} showLabel />
          ) : null}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-0.5">
        <Button
          variant="icon"
          size="sm"
          aria-label="Voice call"
          title="Voice call (coming soon)"
        >
          <Phone className="w-4 h-4" />
        </Button>
        <Button
          variant="icon"
          size="sm"
          aria-label="Video call"
          title="Video call (coming soon)"
        >
          <Video className="w-4 h-4" />
        </Button>
        <Button
          variant="icon"
          size="sm"
          onClick={onToggleInfoPanel}
          aria-label="Conversation info"
        >
          <Info className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
