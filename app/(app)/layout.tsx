"use client";

/**
 * ============================================================================
 * APP LAYOUT — Messenger shell with sidebar + main content area.
 * ============================================================================
 *
 * WHAT: The main layout for authenticated pages (messenger, settings).
 * Renders a three-column responsive layout:
 *   [Sidebar | Main Content | Optional Info Panel]
 *
 * WHY: Separated from the auth layout because authenticated pages share
 * the sidebar navigation while auth pages do not.
 *
 * RESPONSIVE BEHAVIOR:
 * - Mobile (<768px): Sidebar is a drawer overlay, toggleable via hamburger icon.
 *   When a chat is selected, sidebar closes. Back arrow in chat header re-opens.
 * - Tablet (768-1024px): Sidebar always visible, narrower. No info panel.
 * - Desktop (>1024px): Sidebar always visible, full width. Info panel optional.
 *
 * FUTURE:
 * - Wrap with auth provider (NextAuth SessionProvider)
 * - Add middleware to protect these routes
 * - WebSocket connection established here (shared across all app pages)
 * - Global notification/toast provider
 *
 * DATA FLOW:
 *   This layout manages:
 *   - Mobile sidebar open/closed state
 *   - Sidebar renders conversation list
 *   - Children render in the main content area
 * ============================================================================
 */

import { useState, useCallback, createContext, useContext } from "react";
import Sidebar from "@/components/sidebar/sidebar";
import { currentUser, mockConversations } from "@/lib/mock-data";
import { Menu } from "lucide-react";
import Button from "@/components/ui/button";

// ─── Context for child components to control layout ─────────────────────────
interface AppLayoutContextType {
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  isMobileSidebarOpen: boolean;
  setMobileSidebarOpen: (open: boolean) => void;
}

const AppLayoutContext = createContext<AppLayoutContextType | null>(null);

export function useAppLayout() {
  const ctx = useContext(AppLayoutContext);
  if (!ctx) throw new Error("useAppLayout must be used within AppLayout");
  return ctx;
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleSelectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setMobileSidebarOpen(false); // Close drawer on mobile after selection
  }, []);

  return (
    <AppLayoutContext.Provider
      value={{
        activeConversationId,
        setActiveConversationId,
        isMobileSidebarOpen,
        setMobileSidebarOpen,
      }}
    >
      <div className="h-full flex overflow-hidden">
        {/* ── Mobile backdrop ─────────────────────────────────────────── */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-bg-overlay z-40 md:hidden animate-fade-in"
            onClick={() => setMobileSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ─────────────────────────────────────────────────── */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50 w-[var(--sidebar-width)]
            transform transition-transform duration-[var(--duration-normal)] ease-out
            md:relative md:z-auto md:translate-x-0
            border-r border-border
            ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <Sidebar
            conversations={mockConversations}
            currentUser={currentUser}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
          />
        </aside>

        {/* ── Main content ────────────────────────────────────────────── */}
        <main className="flex-1 min-w-0 flex flex-col relative">
          {/* Mobile menu button (only shown when no chat is selected on mobile) */}
          <div className="md:hidden absolute top-3 left-3 z-30">
            {!activeConversationId && (
              <Button
                variant="icon"
                size="md"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </Button>
            )}
          </div>

          {children}
        </main>
      </div>
    </AppLayoutContext.Provider>
  );
}
