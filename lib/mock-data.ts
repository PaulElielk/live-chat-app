/**
 * ============================================================================
 * MOCK DATA — Realistic sample data for the messenger app.
 * ============================================================================
 *
 * WHAT: Static mock data that simulates what would come from a real backend.
 *
 * WHY STRUCTURED THIS WAY:
 * - Each data set (users, conversations, messages) mirrors a separate API endpoint:
 *     GET /api/users          → mockUsers
 *     GET /api/conversations  → mockConversations
 *     GET /api/messages/:id   → mockMessages[conversationId]
 *
 * - Data relationships use IDs (e.g., Message.senderId references User.id),
 *   just like a real database would with foreign keys.
 *
 * FUTURE BACKEND INTEGRATION:
 * - Replace `import { mockConversations } from '@/lib/mock-data'` with
 *   `const { data } = useQuery('conversations', api.getConversations)`
 * - Replace `mockMessages[convId]` with
 *   `const { data } = useQuery(['messages', convId], () => api.getMessages(convId))`
 * - The `currentUser` will come from the auth session instead.
 *
 * DATA FLOW:
 *   This file → imported by page components → passed as props to UI components
 * ============================================================================
 */

import type { User, Message, Conversation } from "./types";

// ─── Current User (simulates authenticated user) ───────────────────────────
/**
 * In production, this comes from the auth session (e.g., NextAuth, Clerk, Supabase Auth).
 * Components receive this via React Context or a hook like `useCurrentUser()`.
 */
export const currentUser: User = {
  id: "user-0",
  name: "Alex Morgan",
  username: "alexmorgan",
  avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Alex",
  status: "online",
  bio: "Building the future, one line of code at a time ✨",
  email: "alex@example.com",
};

// ─── Other Users ────────────────────────────────────────────────────────────
export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "Sarah Chen",
    username: "sarahchen",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah",
    status: "online",
    bio: "UX Designer at Figma",
  },
  {
    id: "user-2",
    name: "Marcus Johnson",
    username: "marcusj",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Marcus",
    status: "offline",
    lastSeen: new Date(Date.now() - 2 * 3600000).toISOString(), // 2 hours ago
    bio: "Full-stack developer",
  },
  {
    id: "user-3",
    name: "Emma Wilson",
    username: "emmaw",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Emma",
    status: "away",
    lastSeen: new Date(Date.now() - 30 * 60000).toISOString(), // 30 min ago
    bio: "Product Manager",
  },
  {
    id: "user-4",
    name: "James Park",
    username: "jpark",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=James",
    status: "online",
    bio: "DevOps Engineer",
  },
  {
    id: "user-5",
    name: "Olivia Martinez",
    username: "oliviam",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Olivia",
    status: "busy",
    bio: "Engineering Lead",
  },
  {
    id: "user-6",
    name: "Daniel Lee",
    username: "danlee",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Daniel",
    status: "offline",
    lastSeen: new Date(Date.now() - 24 * 3600000).toISOString(), // yesterday
    bio: "Backend Developer",
  },
  {
    id: "user-7",
    name: "Sophie Turner",
    username: "sophiet",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sophie",
    status: "online",
    bio: "Data Scientist",
  },
  {
    id: "user-8",
    name: "Ryan Kim",
    username: "ryankim",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Ryan",
    status: "offline",
    lastSeen: new Date(Date.now() - 5 * 24 * 3600000).toISOString(), // 5 days ago
  },
];

// Helper to create timestamps relative to "now"
function timeAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60000).toISOString();
}

// ─── Messages per conversation ──────────────────────────────────────────────
/**
 * Structured as a Record<conversationId, Message[]> to mirror the API:
 *   GET /api/conversations/:id/messages → returns Message[]
 *
 * In production, messages are paginated (newest first with cursor pagination).
 * The client requests more pages as the user scrolls up.
 */
export const mockMessages: Record<string, Message[]> = {
  // ── Conversation with Sarah (DM, active) ──────────────────────────────
  "conv-1": [
    {
      id: "msg-1-1",
      conversationId: "conv-1",
      senderId: "user-1",
      content: "Hey Alex! Have you seen the new design specs?",
      timestamp: timeAgo(120),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-1-2",
      conversationId: "conv-1",
      senderId: "user-0",
      content: "Not yet! Can you send me the Figma link?",
      timestamp: timeAgo(118),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-1-3",
      conversationId: "conv-1",
      senderId: "user-1",
      content:
        "Sure! Here it is: figma.com/file/abc123. The main changes are on the dashboard page — we redesigned the sidebar navigation and added a new analytics widget.",
      timestamp: timeAgo(115),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-1-4",
      conversationId: "conv-1",
      senderId: "user-0",
      content: "Oh wow, these look amazing! Love the new color palette 🎨",
      timestamp: timeAgo(110),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-1-5",
      conversationId: "conv-1",
      senderId: "user-1",
      content: "Thanks! I spent a lot of time on the micro-interactions too",
      timestamp: timeAgo(108),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-1-6",
      conversationId: "conv-1",
      senderId: "user-0",
      content:
        "The hover states are really smooth. When do you think we can start implementing these?",
      timestamp: timeAgo(5),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-1-7",
      conversationId: "conv-1",
      senderId: "user-1",
      content:
        "I think we can start next sprint! Let me finalize the component specs first 🚀",
      timestamp: timeAgo(3),
      status: "delivered",
      type: "text",
    },
  ],

  // ── Conversation with Marcus (DM, unread) ─────────────────────────────
  "conv-2": [
    {
      id: "msg-2-1",
      conversationId: "conv-2",
      senderId: "user-0",
      content: "Hey Marcus, how's the API integration going?",
      timestamp: timeAgo(1440), // yesterday
      status: "seen",
      type: "text",
    },
    {
      id: "msg-2-2",
      conversationId: "conv-2",
      senderId: "user-2",
      content:
        "Making good progress! The auth endpoints are done. Working on the real-time messaging now.",
      timestamp: timeAgo(1420),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-2-3",
      conversationId: "conv-2",
      senderId: "user-2",
      content:
        "Actually, I had a question about the WebSocket architecture. Do you have a minute to discuss?",
      timestamp: timeAgo(45),
      status: "delivered",
      type: "text",
    },
    {
      id: "msg-2-4",
      conversationId: "conv-2",
      senderId: "user-2",
      content:
        "I'm thinking we should use Socket.IO instead of raw WebSockets for better fallback support",
      timestamp: timeAgo(44),
      status: "delivered",
      type: "text",
    },
  ],

  // ── Team Design group chat ────────────────────────────────────────────
  "conv-3": [
    {
      id: "msg-3-1",
      conversationId: "conv-3",
      senderId: "user-1",
      content: "Team, I've updated the design system in Figma 🎉",
      timestamp: timeAgo(300),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-3-2",
      conversationId: "conv-3",
      senderId: "user-3",
      content:
        "Great work Sarah! The new component library looks very comprehensive.",
      timestamp: timeAgo(295),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-3-3",
      conversationId: "conv-3",
      senderId: "user-5",
      content:
        "Agreed. Let's schedule a review session this week to walk through the changes with the eng team.",
      timestamp: timeAgo(290),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-3-4",
      conversationId: "conv-3",
      senderId: "user-0",
      content: "I can present the technical implementation plan 👍",
      timestamp: timeAgo(285),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-3-5",
      conversationId: "conv-3",
      senderId: "user-1",
      content:
        "Perfect! How about Thursday at 2pm? I'll send a calendar invite.",
      timestamp: timeAgo(10),
      status: "delivered",
      type: "text",
    },
  ],

  // ── Conversation with Emma (DM, pinned) ───────────────────────────────
  "conv-4": [
    {
      id: "msg-4-1",
      conversationId: "conv-4",
      senderId: "user-3",
      content: "Alex, can you review the PRD for the notifications feature?",
      timestamp: timeAgo(2880), // 2 days ago
      status: "seen",
      type: "text",
    },
    {
      id: "msg-4-2",
      conversationId: "conv-4",
      senderId: "user-0",
      content:
        "Sure, I'll take a look this afternoon. Any specific areas you want feedback on?",
      timestamp: timeAgo(2860),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-4-3",
      conversationId: "conv-4",
      senderId: "user-3",
      content:
        "Mainly the push notification strategy and the in-app notification center design. I want to make sure the technical approach is feasible before we commit.",
      timestamp: timeAgo(2855),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-4-4",
      conversationId: "conv-4",
      senderId: "user-0",
      content:
        "Reviewed it — looks solid! Left some comments about the batching strategy for push notifications. We should consider rate limiting per user.",
      timestamp: timeAgo(2000),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-4-5",
      conversationId: "conv-4",
      senderId: "user-3",
      content: "Thanks for the thorough review! I'll update the doc today 📝",
      timestamp: timeAgo(1990),
      status: "seen",
      type: "text",
    },
  ],

  // ── Backend Team group chat ───────────────────────────────────────────
  "conv-5": [
    {
      id: "msg-5-1",
      conversationId: "conv-5",
      senderId: "user-4",
      content: "Deployed the new Redis cluster. Latency dropped by 40% 🔥",
      timestamp: timeAgo(180),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-5-2",
      conversationId: "conv-5",
      senderId: "user-6",
      content: "Nice! What Redis version are we running now?",
      timestamp: timeAgo(175),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-5-3",
      conversationId: "conv-5",
      senderId: "user-4",
      content: "Redis 7.2 with cluster mode enabled. 3 shards, 6 replicas.",
      timestamp: timeAgo(170),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-5-4",
      conversationId: "conv-5",
      senderId: "user-2",
      content:
        "This should help with the message queue bottleneck we were seeing.",
      timestamp: timeAgo(165),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-5-5",
      conversationId: "conv-5",
      senderId: "user-0",
      content:
        "Great work James! Can you document the new architecture in Confluence?",
      timestamp: timeAgo(160),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-5-6",
      conversationId: "conv-5",
      senderId: "user-4",
      content: "Already on it! Should be done by EOD",
      timestamp: timeAgo(155),
      status: "delivered",
      type: "text",
    },
  ],

  // ── Conversation with Daniel (DM, archived) ───────────────────────────
  "conv-6": [
    {
      id: "msg-6-1",
      conversationId: "conv-6",
      senderId: "user-6",
      content: "Hey Alex, the old migration scripts have been cleaned up.",
      timestamp: timeAgo(10080), // 1 week ago
      status: "seen",
      type: "text",
    },
    {
      id: "msg-6-2",
      conversationId: "conv-6",
      senderId: "user-0",
      content: "Perfect, thanks Daniel!",
      timestamp: timeAgo(10070),
      status: "seen",
      type: "text",
    },
  ],

  // ── Conversation with Sophie (DM, muted) ──────────────────────────────
  "conv-7": [
    {
      id: "msg-7-1",
      conversationId: "conv-7",
      senderId: "user-7",
      content:
        "Hey! Are you coming to the ML workshop next week? The speaker is presenting on transformer architectures for real-time systems.",
      timestamp: timeAgo(60),
      status: "delivered",
      type: "text",
    },
    {
      id: "msg-7-2",
      conversationId: "conv-7",
      senderId: "user-0",
      content:
        "Definitely! I've been wanting to learn more about how transformers can be applied to chat systems",
      timestamp: timeAgo(55),
      status: "seen",
      type: "text",
    },
    {
      id: "msg-7-3",
      conversationId: "conv-7",
      senderId: "user-7",
      content: "Awesome! Let's grab coffee before it starts ☕",
      timestamp: timeAgo(50),
      status: "delivered",
      type: "text",
    },
  ],

  // ── Conversation with Ryan (DM, old) ──────────────────────────────────
  "conv-8": [
    {
      id: "msg-8-1",
      conversationId: "conv-8",
      senderId: "user-8",
      content: "Thanks for the help with the code review last week!",
      timestamp: timeAgo(7200), // 5 days ago
      status: "seen",
      type: "text",
    },
    {
      id: "msg-8-2",
      conversationId: "conv-8",
      senderId: "user-0",
      content: "No problem! Happy to help anytime 🙌",
      timestamp: timeAgo(7195),
      status: "seen",
      type: "text",
    },
  ],
};

// ─── Conversations ──────────────────────────────────────────────────────────
/**
 * Each conversation references participants by their full User objects.
 * In a real API, this might return participant IDs with a separate user lookup,
 * or embed user data directly (denormalized) for performance.
 */
export const mockConversations: Conversation[] = [
  // ── Pinned DM with Emma ───────────────────────────────────────────────
  {
    id: "conv-4",
    type: "direct",
    participants: [currentUser, mockUsers[2]], // Emma Wilson
    lastMessage: mockMessages["conv-4"]?.[mockMessages["conv-4"].length - 1],
    unreadCount: 0,
    isPinned: true,
    isMuted: false,
    isArchived: false,
    createdAt: timeAgo(20000),
    updatedAt: timeAgo(1990),
  },
  // ── DM with Sarah (active, recent) ────────────────────────────────────
  {
    id: "conv-1",
    type: "direct",
    participants: [currentUser, mockUsers[0]], // Sarah Chen
    lastMessage: mockMessages["conv-1"]?.[mockMessages["conv-1"].length - 1],
    unreadCount: 1,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: timeAgo(10000),
    updatedAt: timeAgo(3),
  },
  // ── DM with Marcus (unread) ───────────────────────────────────────────
  {
    id: "conv-2",
    type: "direct",
    participants: [currentUser, mockUsers[1]], // Marcus Johnson
    lastMessage: mockMessages["conv-2"]?.[mockMessages["conv-2"].length - 1],
    unreadCount: 2,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: timeAgo(15000),
    updatedAt: timeAgo(44),
  },
  // ── Team Design group ─────────────────────────────────────────────────
  {
    id: "conv-3",
    type: "group",
    name: "Team Design",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=TeamDesign",
    participants: [currentUser, mockUsers[0], mockUsers[2], mockUsers[4]],
    lastMessage: mockMessages["conv-3"]?.[mockMessages["conv-3"].length - 1],
    unreadCount: 1,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: timeAgo(30000),
    updatedAt: timeAgo(10),
  },
  // ── Backend Team group ────────────────────────────────────────────────
  {
    id: "conv-5",
    type: "group",
    name: "Backend Team",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=BackendTeam",
    participants: [currentUser, mockUsers[1], mockUsers[3], mockUsers[5]],
    lastMessage: mockMessages["conv-5"]?.[mockMessages["conv-5"].length - 1],
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: timeAgo(25000),
    updatedAt: timeAgo(155),
  },
  // ── DM with Sophie (muted) ────────────────────────────────────────────
  {
    id: "conv-7",
    type: "direct",
    participants: [currentUser, mockUsers[6]], // Sophie Turner
    lastMessage: mockMessages["conv-7"]?.[mockMessages["conv-7"].length - 1],
    unreadCount: 1,
    isPinned: false,
    isMuted: true,
    isArchived: false,
    createdAt: timeAgo(8000),
    updatedAt: timeAgo(50),
  },
  // ── DM with Ryan (old, no unread) ─────────────────────────────────────
  {
    id: "conv-8",
    type: "direct",
    participants: [currentUser, mockUsers[7]], // Ryan Kim
    lastMessage: mockMessages["conv-8"]?.[mockMessages["conv-8"].length - 1],
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: timeAgo(50000),
    updatedAt: timeAgo(7195),
  },
  // ── DM with Daniel (archived) ─────────────────────────────────────────
  {
    id: "conv-6",
    type: "direct",
    participants: [currentUser, mockUsers[5]], // Daniel Lee
    lastMessage: mockMessages["conv-6"]?.[mockMessages["conv-6"].length - 1],
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isArchived: true,
    createdAt: timeAgo(60000),
    updatedAt: timeAgo(10070),
  },
];
