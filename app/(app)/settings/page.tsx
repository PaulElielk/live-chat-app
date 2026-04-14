"use client";

/**
 * ============================================================================
 * SETTINGS PAGE — Profile and account settings UI.
 * ============================================================================
 *
 * WHAT: A settings page with sections for:
 *   1. Profile (avatar, name, bio, username)
 *   2. Appearance (theme toggle placeholder)
 *   3. Notifications (toggle switches, UI only)
 *   4. Account (email, password change — UI only)
 *
 * WHY: Every production app needs a settings page. This establishes the
 * layout and component patterns for when real settings are implemented.
 *
 * FUTURE:
 * - Profile updates → PATCH /api/users/me
 * - Avatar upload → POST /api/upload + PATCH /api/users/me
 * - Password change → POST /api/auth/change-password
 * - Notifications → PATCH /api/users/me/settings
 * - Theme preference → localStorage + CSS class toggle
 * - Account deletion → DELETE /api/users/me
 *
 * DATA FLOW (current):
 *   currentUser mock data → display in form fields
 *   Changes stay in local state (not persisted)
 *
 * DATA FLOW (future):
 *   useQuery('user', fetchCurrentUser) → populate form
 *   Form submit → useMutation(updateProfile) → invalidate cache
 * ============================================================================
 */

import { useState } from "react";
import { currentUser } from "@/lib/mock-data";
import Avatar from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import {
  ArrowLeft,
  Camera,
  Moon,
  Sun,
  Bell,
  Shield,
  Trash2,
} from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const [name, setName] = useState(currentUser.name);
  const [username, setUsername] = useState(currentUser.username);
  const [bio, setBio] = useState(currentUser.bio ?? "");
  const [email, setEmail] = useState(currentUser.email ?? "");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [notifyMessages, setNotifyMessages] = useState(true);
  const [notifyMentions, setNotifyMentions] = useState(true);
  const [notifySounds, setNotifySounds] = useState(false);

  return (
    <div className="h-full overflow-y-auto bg-bg-base">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/messenger"
            className="p-2 rounded-full text-text-muted hover:text-text-primary
                       hover:bg-bg-surface-hover transition-colors focus-ring"
            aria-label="Back to messenger"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-xl font-bold text-text-primary">Settings</h1>
        </div>

        {/* ── Profile Section ────────────────────────────────────────── */}
        <section className="bg-bg-surface border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-5">
            Profile
          </h2>

          {/* Avatar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative group">
              <Avatar
                src={currentUser.avatar}
                name={currentUser.name}
                size="xl"
                status={currentUser.status}
              />
              <button
                className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center
                           opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                aria-label="Change avatar"
              >
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>
            <div>
              <p className="text-base font-semibold text-text-primary">
                {currentUser.name}
              </p>
              <p className="text-sm text-text-muted">@{currentUser.username}</p>
              <Button variant="secondary" size="sm" className="mt-2 text-xs">
                <Camera className="w-3.5 h-3.5" />
                Change photo
              </Button>
            </div>
          </div>

          {/* Profile fields */}
          <div className="space-y-4">
            <Input
              label="Display name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-secondary">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full px-3.5 py-2.5 rounded-lg resize-none text-sm
                           bg-bg-elevated border border-border text-text-primary
                           placeholder:text-text-muted
                           hover:border-border-strong
                           focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30
                           transition-colors duration-[var(--duration-fast)]"
                placeholder="Write something about yourself..."
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <Button variant="primary" size="md">
              Save changes
            </Button>
          </div>
        </section>

        {/* ── Appearance Section ─────────────────────────────────────── */}
        <section className="bg-bg-surface border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-5">
            Appearance
          </h2>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDarkMode ? (
                <Moon className="w-5 h-5 text-accent" />
              ) : (
                <Sun className="w-5 h-5 text-status-away" />
              )}
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Dark mode
                </p>
                <p className="text-xs text-text-muted">
                  Toggle between light and dark themes
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer ${
                isDarkMode ? "bg-accent" : "bg-bg-elevated border border-border"
              }`}
              aria-label="Toggle dark mode"
            >
              <span
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                  isDarkMode ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </section>

        {/* ── Notifications Section ──────────────────────────────────── */}
        <section className="bg-bg-surface border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-5 flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </h2>

          <div className="space-y-4">
            {[
              {
                label: "Message notifications",
                desc: "Get notified for new messages",
                checked: notifyMessages,
                onChange: setNotifyMessages,
              },
              {
                label: "Mention notifications",
                desc: "Get notified when mentioned in groups",
                checked: notifyMentions,
                onChange: setNotifyMentions,
              },
              {
                label: "Sound effects",
                desc: "Play sounds for incoming messages",
                checked: notifySounds,
                onChange: setNotifySounds,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {item.label}
                  </p>
                  <p className="text-xs text-text-muted">{item.desc}</p>
                </div>
                <button
                  onClick={() => item.onChange(!item.checked)}
                  className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer ${
                    item.checked
                      ? "bg-accent"
                      : "bg-bg-elevated border border-border"
                  }`}
                  aria-label={`Toggle ${item.label}`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                      item.checked ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ── Account Section ────────────────────────────────────────── */}
        <section className="bg-bg-surface border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-5 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Account
          </h2>

          <div className="space-y-4">
            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Current password"
              type="password"
              placeholder="••••••••"
            />
            <Input
              label="New password"
              type="password"
              placeholder="••••••••"
            />
          </div>

          <div className="mt-5 flex justify-end">
            <Button variant="primary" size="md">
              Update password
            </Button>
          </div>
        </section>

        {/* ── Danger Zone ────────────────────────────────────────────── */}
        <section className="bg-bg-surface border border-status-busy/20 rounded-2xl p-6 mb-8">
          <h2 className="text-sm font-semibold text-status-busy uppercase tracking-wider mb-3 flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            Danger Zone
          </h2>
          <p className="text-sm text-text-muted mb-4">
            Once you delete your account, there is no going back. Please be
            certain.
          </p>
          <Button
            variant="secondary"
            size="md"
            className="border-status-busy/30 text-status-busy hover:bg-status-busy/10"
          >
            Delete account
          </Button>
        </section>
      </div>
    </div>
  );
}
