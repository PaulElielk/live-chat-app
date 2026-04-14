/**
 * ============================================================================
 * STATUS INDICATOR — Online/offline/away/busy dot.
 * ============================================================================
 *
 * WHAT: A small colored dot indicating user presence status.
 *
 * WHY: Used standalone (e.g., in chat header text) as opposed to the Avatar
 * component which has its own built-in status indicator.
 *
 * FUTURE: Driven by WebSocket presence channel — users broadcast their
 * status, and the server relays it to all connected peers.
 * ============================================================================
 */

import { cn } from "@/lib/utils";
import type { UserStatus } from "@/lib/types";

interface StatusIndicatorProps {
  status: UserStatus;
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}

const statusColors: Record<UserStatus, string> = {
  online: "bg-status-online",
  offline: "bg-status-offline",
  away: "bg-status-away",
  busy: "bg-status-busy",
};

const statusLabels: Record<UserStatus, string> = {
  online: "Online",
  offline: "Offline",
  away: "Away",
  busy: "Do not disturb",
};

export default function StatusIndicator({
  status,
  size = "sm",
  showLabel = false,
  className,
}: StatusIndicatorProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        className={cn(
          "rounded-full shrink-0",
          size === "sm" ? "w-2 h-2" : "w-2.5 h-2.5",
          statusColors[status]
        )}
      />
      {showLabel && (
        <span className="text-xs text-text-muted">{statusLabels[status]}</span>
      )}
    </span>
  );
}
