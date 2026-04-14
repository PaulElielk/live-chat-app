"use client";

/**
 * ============================================================================
 * AVATAR — Displays a user's profile image with optional online status indicator.
 * ============================================================================
 *
 * WHAT: A circular avatar component with an optional colored status dot overlay.
 *
 * WHY: Avatars are used everywhere — sidebar, chat header, message bubbles, contact panel.
 * Having a single reusable component ensures consistent sizing and status display.
 *
 * FUTURE: When real user images are served from a CDN, just pass the URL. The status
 * indicator will be driven by a real-time presence system (WebSocket channel).
 *
 * PROPS:
 * - src: Image URL
 * - name: User name (used for alt text and fallback initials)
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 * - status: Optional online/offline/away/busy indicator
 * - className: Additional Tailwind classes
 * ============================================================================
 */

import { cn } from "@/lib/utils";
import type { UserStatus } from "@/lib/types";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  status?: UserStatus;
  className?: string;
}

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};

const statusSizeClasses = {
  sm: "w-2.5 h-2.5 border-[1.5px]",
  md: "w-3 h-3 border-2",
  lg: "w-3.5 h-3.5 border-2",
  xl: "w-4 h-4 border-2",
};

const statusColorClasses: Record<UserStatus, string> = {
  online: "bg-status-online",
  offline: "bg-status-offline",
  away: "bg-status-away",
  busy: "bg-status-busy",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function Avatar({
  src,
  name,
  size = "md",
  status,
  className,
}: AvatarProps) {
  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={cn(
            "rounded-full object-cover bg-bg-elevated",
            sizeClasses[size]
          )}
        />
      ) : (
        <div
          className={cn(
            "rounded-full flex items-center justify-center bg-accent-muted text-accent font-semibold",
            sizeClasses[size]
          )}
        >
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 rounded-full border-bg-surface",
            statusSizeClasses[size],
            statusColorClasses[status]
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}
