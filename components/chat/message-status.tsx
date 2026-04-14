/**
 * ============================================================================
 * MESSAGE STATUS — Delivery status checkmarks (sent/delivered/seen).
 * ============================================================================
 *
 * WHAT: Displays checkmark icons below message bubbles indicating delivery status.
 *
 * WHY: Users expect visual feedback about whether their message was sent,
 * delivered to the recipient's device, or actually read.
 *
 * FUTURE: Status updates come via WebSocket acknowledgment events:
 *   - Server receives message → 'sent'
 *   - Recipient's device receives → 'delivered'
 *   - Recipient opens conversation → 'seen'
 *   Each event triggers a state update for the specific message.
 * ============================================================================
 */

import { Check, CheckCheck, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MessageStatus as MessageStatusType } from "@/lib/types";

interface MessageStatusProps {
  status: MessageStatusType;
  className?: string;
}

export default function MessageStatus({ status, className }: MessageStatusProps) {
  const iconClass = cn("w-3.5 h-3.5", className);

  switch (status) {
    case "sending":
      return <Clock className={cn(iconClass, "text-text-muted")} />;
    case "sent":
      return <Check className={cn(iconClass, "text-text-muted")} />;
    case "delivered":
      return <CheckCheck className={cn(iconClass, "text-text-muted")} />;
    case "seen":
      return <CheckCheck className={cn(iconClass, "text-accent")} />;
  }
}
