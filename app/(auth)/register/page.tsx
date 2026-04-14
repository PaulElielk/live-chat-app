"use client";

/**
 * ============================================================================
 * REGISTER PAGE — UI-only registration form.
 * ============================================================================
 *
 * WHAT: Full name, email, password, confirm password registration form.
 * Does not create a real account — navigates to /messenger on submit.
 *
 * WHY: Provides a realistic registration experience for the UI demo.
 *
 * FUTURE:
 * - Form submission → POST /api/auth/register
 * - Client-side validation (password strength, email format)
 * - Server-side validation (unique email, password requirements)
 * - Email verification flow
 * - Avatar upload during registration
 *
 * DATA FLOW (current):
 *   Form submit → router.push('/messenger')
 *
 * DATA FLOW (future):
 *   Form submit → createAccount(data) → verify email → redirect to /messenger
 * ============================================================================
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordsMatch = password === confirmPassword || confirmPassword === "";
  const isValid =
    name.trim().length > 0 &&
    email.trim().length > 0 &&
    password.length >= 1 &&
    confirmPassword.length >= 1 &&
    password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push("/messenger");
  };

  return (
    <div className="bg-bg-surface border border-border rounded-2xl p-8 shadow-lg">
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-3 shadow-glow">
          <MessageCircle className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary">
          Create your account
        </h1>
        <p className="text-sm text-text-muted mt-1">
          Join Pulse and start messaging
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
        />
        <Input
          label="Confirm password"
          type="password"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="new-password"
          error={!passwordsMatch ? "Passwords don't match" : undefined}
        />

        <div className="pt-1">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!isValid || loading}
            className="w-full"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating account...
              </span>
            ) : (
              "Create account"
            )}
          </Button>
        </div>
      </form>

      {/* Terms */}
      <p className="text-xs text-text-muted text-center mt-4 leading-relaxed">
        By signing up, you agree to our{" "}
        <button className="text-accent hover:text-accent-hover cursor-pointer transition-colors">
          Terms of Service
        </button>{" "}
        and{" "}
        <button className="text-accent hover:text-accent-hover cursor-pointer transition-colors">
          Privacy Policy
        </button>
      </p>

      {/* Footer */}
      <p className="text-sm text-text-muted text-center mt-6">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-accent hover:text-accent-hover font-medium transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
