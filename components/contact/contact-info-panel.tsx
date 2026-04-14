"use client";

/**
 * ============================================================================
 * CONTACT INFO PANEL — Right-side panel showing conversation/user details.
 * ============================================================================
 *
 * WHAT: A slide-out panel on the right side of the chat area (desktop only)
 * showing details about the selected conversation or contact.
 *
 * WHY: Provides quick access to user profile info, shared media, and
 * conversation settings without navigating away from the chat.
 *
 * SECTIONS:
 * - User/group avatar and name
 * - Status and bio
 * - Shared media placeholder
 * - Notification settings placeholder
 * - Group members list (for group chats)
 *
 * FUTURE:
 * - Shared media: GET /api/conversations/:id/media → thumbnails
 * - Notification toggle: PATCH /api/conversations/:id/settings
 * - Group member management: add/remove members
 * - Block/report user functionality
 *
 * DATA FLOW:
 *   Conversation prop → render details
 *   Close button → onClose() → parent hides panel
 * ============================================================================
 */

import Avatar from "@/components/ui/avatar";
import StatusIndicator from "@/components/ui/status-indicator";
import Button from "@/components/ui/button";
import {
  getConversationName,
  getConversationAvatar,
  getOtherParticipant,
  cn,
} from "@/lib/utils";
import type { Conversation } from "@/lib/types";
import { X, Bell, BellOff, Image, FileText, Users, Pin } from "lucide-react";

interface ContactInfoPanelProps {
  conversation: Conversation;
  currentUserId: string;
  onClose: () => void;
}

export default function ContactInfoPanel({
  conversation,
  currentUserId,
  onClose,
}: ContactInfoPanelProps) {
  const name = getConversationName(conversation, currentUserId);
  const avatar = getConversationAvatar(conversation, currentUserId);
  const otherUser = getOtherParticipant(conversation, currentUserId);
  const isGroup = conversation.type === "group";

  return (
    <div className="flex flex-col h-full bg-bg-surface border-l border-border animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-text-primary">
          {isGroup ? "Group Info" : "Contact Info"}
        </h3>
        <Button variant="icon" size="sm" onClick={onClose} aria-label="Close info panel">
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Profile section */}
        <div className="flex flex-col items-center py-6 px-4">
          <Avatar
            src={avatar}
            name={name}
            size="xl"
            status={!isGroup ? otherUser?.status : undefined}
          />
          <h4 className="text-base font-semibold text-text-primary mt-3">
            {name}
          </h4>
          {!isGroup && otherUser && (
            <>
              <p className="text-xs text-text-muted mt-0.5">@{otherUser.username}</p>
              <div className="mt-2">
                <StatusIndicator status={otherUser.status} showLabel size="md" />
              </div>
              {otherUser.bio && (
                <p className="text-sm text-text-secondary text-center mt-3 px-4 leading-relaxed">
                  {otherUser.bio}
                </p>
              )}
            </>
          )}
          {isGroup && (
            <p className="text-xs text-text-muted mt-1">
              {conversation.participants.length} members
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-border mx-4" />

        {/* Quick actions */}
        <div className="px-4 py-3 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                            text-sm text-text-secondary hover:bg-bg-surface-hover
                            transition-colors cursor-pointer text-left">
            {conversation.isMuted ? (
              <Bell className="w-4 h-4 text-text-muted" />
            ) : (
              <BellOff className="w-4 h-4 text-text-muted" />
            )}
            {conversation.isMuted ? "Unmute notifications" : "Mute notifications"}
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                            text-sm text-text-secondary hover:bg-bg-surface-hover
                            transition-colors cursor-pointer text-left">
            <Pin className="w-4 h-4 text-text-muted rotate-45" />
            {conversation.isPinned ? "Unpin conversation" : "Pin conversation"}
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mx-4" />

        {/* Shared media placeholder */}
        <div className="px-4 py-3">
          <h5 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            Shared Media
          </h5>
          <div className="grid grid-cols-3 gap-1.5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-lg bg-bg-elevated flex items-center justify-center"
              >
                <Image className="w-5 h-5 text-text-muted/50" />
              </div>
            ))}
          </div>
          <button className="w-full text-center text-xs text-accent hover:text-accent-hover
                            mt-2 py-1.5 cursor-pointer transition-colors">
            View all media
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mx-4" />

        {/* Shared files placeholder */}
        <div className="px-4 py-3">
          <h5 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            Shared Files
          </h5>
          <div className="space-y-2">
            {["design-specs.pdf", "api-docs.md"].map((file) => (
              <div
                key={file}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-bg-elevated"
              >
                <FileText className="w-4 h-4 text-accent shrink-0" />
                <span className="text-xs text-text-secondary truncate">
                  {file}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Group members (if group) */}
        {isGroup && (
          <>
            <div className="h-px bg-border mx-4" />
            <div className="px-4 py-3">
              <h5 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Members ({conversation.participants.length})
              </h5>
              <div className="space-y-1">
                {conversation.participants.map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-bg-surface-hover transition-colors"
                  >
                    <Avatar
                      src={participant.avatar}
                      name={participant.name}
                      size="sm"
                      status={participant.status}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-text-primary truncate">
                        {participant.name}
                        {participant.id === currentUserId && (
                          <span className="text-xs text-text-muted ml-1">(you)</span>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
