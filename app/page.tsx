import { redirect } from "next/navigation";

/**
 * ============================================================================
 * ROOT PAGE — Redirects to the messenger.
 * ============================================================================
 *
 * WHAT: The root URL (/) immediately redirects to /messenger.
 *
 * WHY: The app opens directly to the main messenger experience.
 *
 * FUTURE: When real authentication is added:
 *   - Middleware checks auth session
 *   - Unauthenticated users → /login
 *   - Authenticated users → /messenger
 *   This redirect becomes unnecessary as middleware handles it.
 * ============================================================================
 */

export default function Home() {
  redirect("/messenger");
}
