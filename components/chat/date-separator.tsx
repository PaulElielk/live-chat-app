/**
 * ============================================================================
 * DATE SEPARATOR — Visual divider showing the date between message groups.
 * ============================================================================
 *
 * WHAT: A horizontal line with a date label ("Today", "Yesterday", "Mon Jan 5")
 * displayed between messages from different days.
 *
 * WHY: Long conversations span multiple days. Date separators help users
 * orient themselves in the timeline without checking individual timestamps.
 *
 * FUTURE: No backend connection — pure presentation. The groupMessagesByDate()
 * utility generates the date labels, and this component renders them.
 * ============================================================================
 */

interface DateSeparatorProps {
  date: string;
}

export default function DateSeparator({ date }: DateSeparatorProps) {
  return (
    <div className="flex items-center gap-4 py-4 px-2">
      <div className="flex-1 h-px bg-border" />
      <span className="text-[11px] font-medium text-text-muted uppercase tracking-wider shrink-0">
        {date}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}
