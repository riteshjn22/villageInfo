"use client";
import { SessionProvider } from "next-auth/react";

// Used only by app/dashboard/layout.js (public pages need no session).
// No refetchInterval: the dashboard layout already checks the session every 60s.
export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
