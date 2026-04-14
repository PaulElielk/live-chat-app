/**
 * ============================================================================
 * AUTH LAYOUT — Centered card layout for login/register pages.
 * ============================================================================
 *
 * WHAT: A full-screen centered layout with gradient background. Auth forms
 * are displayed in a card container.
 *
 * WHY: Auth pages have a completely different layout from the messenger.
 * Using a route group (auth) with its own layout prevents the sidebar
 * and messenger shell from rendering on these pages.
 *
 * FUTURE: When real auth is added (NextAuth, Clerk, etc.), this layout
 * stays the same — only the form components get real submission logic.
 * ============================================================================
 */

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pulse Messenger — Sign In",
  description: "Sign in to Pulse Messenger to start chatting with your team.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full flex items-center justify-center p-4 bg-bg-base relative overflow-hidden">
      {/* Background gradient decoration */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-30 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.15) 40%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.3) 0%, transparent 70%)",
        }}
      />

      {/* Auth card */}
      <div className="relative w-full max-w-md animate-slide-up">
        {children}
      </div>
    </div>
  );
}
