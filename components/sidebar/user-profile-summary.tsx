"use client";

/**
 * ============================================================================
 * USER PROFILE SUMMARY — Current user info at the bottom of the sidebar.
 * ============================================================================
 *
 * WHAT: Shows the authenticated user's avatar, name, and status at the
 * bottom of the sidebar. Includes a settings gear icon.
 *
 * WHY: Provides quick visual confirmation of who is logged in and quick
 * access to the settings page.
 *
 * FUTURE: Will display data from the auth session:
 *   const { user } = useSession()
 * Status toggle will emit a WebSocket event to update presence:
 *   socket.emit('status:update', { status: 'away' })
 *
 * DATA FLOW:
 *   currentUser prop → render avatar + name
 *   Settings click → navigate to /settings
 * ============================================================================
 */

import Avatar from "@/components/ui/avatar";
import { Settings, LogOut } from "lucide-react";
import Link from "next/link";
import type { User } from "@/lib/types";

interface UserProfileSummaryProps {
  user: User;
}

export default function UserProfileSummary({ user }: UserProfileSummaryProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-t border-border">
      <Avatar src={user.avatar} name={user.name} size="md" status={user.status} />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-text-primary truncate">
          {user.name}
        </p>
        <p className="text-xs text-text-muted truncate">@{user.username}</p>
      </div>

      <div className="flex items-center gap-0.5">
        <Link
          href="/settings"
          className="p-2 rounded-full text-text-muted hover:text-text-primary
                     hover:bg-bg-surface-hover transition-colors focus-ring"
          aria-label="Settings"
        >
          <Settings className="w-4 h-4" />
        </Link>
        <Link
          href="/login"
          className="p-2 rounded-full text-text-muted hover:text-status-busy
                     hover:bg-bg-surface-hover transition-colors focus-ring"
          aria-label="Log out"
        >
          <LogOut className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
