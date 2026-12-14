"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import {
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  getFirebaseAuth,
  isFirebaseClientConfigured,
} from "@/lib/firebase/client";
import { Lock, Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/FormControls";

interface AdminAuthContextValue {
  user: User | null;
  token: string | null;
  logout: () => Promise<void>;
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  }
  return ctx;
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [authorized, setAuthorized] = useState(false);
  const configured = isFirebaseClientConfigured();
  const [checking, setChecking] = useState(configured);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!configured) {
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      return;
    }

    const unsubscribe = onIdTokenChanged(auth, async (nextUser) => {
      if (!nextUser) {
        setUser(null);
        setToken(null);
        setAuthorized(false);
        setChecking(false);
        return;
      }

      try {
        const idToken = await nextUser.getIdToken();
        const res = await fetch("/api/admin/session", {
          headers: { Authorization: `Bearer ${idToken}` },
        });
        if (res.ok) {
          setUser(nextUser);
          setToken(idToken);
          setAuthorized(true);
        } else {
          setUser(null);
          setToken(null);
          setAuthorized(false);
          setLoginError(
            "This account is not authorized for admin access. Contact the studio administrator."
          );
          await signOut(auth);
        }
      } catch {
        setAuthorized(false);
      } finally {
        setChecking(false);
      }
    });

    return () => unsubscribe();
  }, [configured]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const auth = getFirebaseAuth();
    if (!auth) {
      setLoginError("Firebase client environment variables are not configured.");
      return;
    }

    setSubmitting(true);
    try {
      const loginIdentifier = email.trim().includes("@")
        ? email.trim()
        : `${email.trim()}@thekrishyn.com`;
      await signInWithEmailAndPassword(auth, loginIdentifier, password);
      setPassword("");
    } catch (err) {
      setLoginError(
        err instanceof Error
          ? err.message
          : "Invalid credentials. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const logout = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (auth) await signOut(auth);
  }, []);

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const currentToken = user ? await user.getIdToken() : token;
      const headers = new Headers(options.headers);
      if (currentToken) {
        headers.set("Authorization", `Bearer ${currentToken}`);
      }
      if (!headers.has("Content-Type") && options.body) {
        headers.set("Content-Type", "application/json");
      }
      return fetch(url, { ...options, headers });
    },
    [user, token]
  );

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0D] text-[#F5F3EF]">
        <div className="flex items-center gap-3 text-sm text-[#8C8C94]">
          <Loader2 className="h-5 w-5 animate-spin text-[#C5F467]" />
          Verifying admin session...
        </div>
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0D] px-6 text-[#F5F3EF]">
        <div className="w-full max-w-md space-y-6 rounded-3xl border border-white/10 bg-[#171719] p-8">
          <div className="space-y-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C5F467]/15 text-[#C5F467]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl font-bold">
              THE KRISHYN Admin
            </h1>
            <p className="text-sm text-[#8C8C94]">
              Authorized studio access only. Public registration is disabled.
            </p>
          </div>

          {!configured && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200">
              Firebase client environment variables are missing in this
              deployment. Add <code>NEXT_PUBLIC_FIREBASE_*</code> to your Vercel
              Project Settings &gt; Environment Variables (and redeploy), or in{" "}
              <code>.env.local</code> for local development.
            </div>
          )}

          {loginError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8C8C94]"
              >
                Admin ID or Email
              </label>
              <Input
                id="admin-email"
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8C8C94]"
              >
                Password
              </label>
              <div className="relative">
                <Input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8C94] transition-colors hover:text-[#F5F3EF] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={submitting || !configured}
              className="w-full"
            >
              {submitting ? "Signing in..." : "Sign In to Dashboard"}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <AdminAuthContext.Provider value={{ user, token, logout, authFetch }}>
      {children}
    </AdminAuthContext.Provider>
  );
}
