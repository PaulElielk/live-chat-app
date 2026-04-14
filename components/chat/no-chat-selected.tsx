/**
 * ============================================================================
 * NO CHAT SELECTED — Empty state shown when no conversation is active.
 * ============================================================================
 *
 * WHAT: A centered illustration/message shown in the main chat area when
 * the user hasn't selected any conversation yet.
 *
 * WHY: Avoids showing a blank screen. Encourages the user to select a chat.
 *
 * FUTURE: No backend connection needed — pure UI component.
 * ============================================================================
 */

import EmptyState from "@/components/ui/empty-state";
import { MessageSquareDashed } from "lucide-react";

export default function NoChatSelected() {
  return (
    <div className="flex-1 flex items-center justify-center bg-bg-base">
      <EmptyState
        icon={<MessageSquareDashed className="w-8 h-8" />}
        title="Select a conversation"
        description="Choose a chat from the sidebar to start messaging, or create a new conversation."
      />
    </div>
  );
}
