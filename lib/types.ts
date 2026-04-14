/**
 * ============================================================================
 * TYPES — Core domain types for the messenger app.
 * ============================================================================
 *
 * WHAT: TypeScript interfaces that define the shape of all data in the app.
 *
 * WHY STRUCTURED THIS WAY:
 * - These types act as the "contract" between the frontend and any future backend.
 * - When a real API is connected, the API response shapes should match these types.
 * - Fields like `Message.status` directly map to WebSocket acknowledgment events
 *   (sending → sent → delivered → seen).
 * - `Conversation.type` distinguishes DMs from groups, enabling different UI rendering.
 *
 * FUTURE BACKEND INTEGRATION:
 * - These types will be shared or mirrored on the backend (e.g., Prisma schema → TS types).
 * - API responses (REST/GraphQL) should return objects matching these interfaces.
 * - WebSocket event payloads should use `Message` and `User` types.
 * - Consider generating these from an OpenAPI spec or GraphQL schema in production.
 *
 * DATA FLOW (current):
 *   mock-data.ts → imports these types → page components consume via props
 *
 * DATA FLOW (future):
 *   API response → React Query cache → components consume via hooks
 *   WebSocket events → Zustand store → components re-render automatically
 * ============================================================================
 */

// ─── User ───────────────────────────────────────────────────────────────────
/**
 * Represents any user in the system — the current user or other contacts.
 * When real auth is added, the "current user" will come from the auth session,
 * and contact users will be fetched from a users/contacts API.
 */
export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string; // URL — later served from CDN/object storage
  status: UserStatus;
  lastSeen?: string; // ISO 8601 date string
  bio?: string;
  email?: string;
}

export type UserStatus = "online" | "offline" | "away" | "busy";

// ─── Message ────────────────────────────────────────────────────────────────
/**
 * A single message within a conversation.
 *
 * `status` lifecycle (maps to WebSocket events):
 *   'sending'   → optimistic update (message added to UI before server confirms)
 *   'sent'      → server acknowledged receipt
 *   'delivered' → recipient's device received it
 *   'seen'      → recipient opened the conversation
 *
 * `type` is extensible — start with 'text', add 'image'/'file'/'voice' later.
 */
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  timestamp: string; // ISO 8601 date string
  status: MessageStatus;
  type: MessageType;
  replyTo?: string; // ID of the message being replied to (for threading)
}

export type MessageStatus = "sending" | "sent" | "delivered" | "seen";
export type MessageType = "text" | "image" | "file";

// ─── Conversation ───────────────────────────────────────────────────────────
/**
 * A conversation (DM or group chat).
 *
 * For 'direct' type: `name` and `avatar` are derived from the other participant.
 * For 'group' type: `name` and `avatar` are set explicitly.
 *
 * `unreadCount` is maintained server-side in production, pushed via WebSocket
 * when new messages arrive. Locally we just track it in state.
 *
 * `isPinned`, `isMuted`, `isArchived` represent user preferences — in production
 * these are per-user settings stored in a junction table (user_conversation_settings).
 */
export interface Conversation {
  id: string;
  type: "direct" | "group";
  name?: string; // Required for groups, optional for DMs (derived from participants)
  avatar?: string; // Group avatar URL
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  isPinned: boolean;
  isMuted: boolean;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Filter types ───────────────────────────────────────────────────────────
/**
 * Used by the sidebar filter tabs to determine which conversations to show.
 * 'all' shows everything (except archived), 'unread' shows only unread,
 * 'archived' shows only archived conversations.
 */
export type ChatFilter = "all" | "unread" | "archived";
