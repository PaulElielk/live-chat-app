/**
 * ============================================================================
 * EMPTY STATE — Illustrated placeholder for empty/no-results states.
 * ============================================================================
 *
 * WHAT: A centered layout with an icon, title, and optional description.
 *
 * WHY: Good UX requires clear feedback when there's nothing to show —
 * no chat selected, no search results, empty conversation list, etc.
 *
 * FUTURE: No backend connection needed — pure UI component.
 * ============================================================================
 */

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 animate-fade-in",
        className
      )}
    >
      <div className="w-16 h-16 rounded-2xl bg-accent-muted flex items-center justify-center mb-4 text-accent">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-1.5">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-text-muted max-w-[280px] leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
