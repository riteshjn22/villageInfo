"use client";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LeftSideBar from "@/components/dashboard/leftSideBar";
import Providers from "@/components/Providers";

// The session provider lives here (not in the root layout) so public pages
// never call /api/auth/session.
export default function DashboardLayout({ children }) {
  return (
    <Providers>
      <DashboardShell>{children}</DashboardShell>
    </Providers>
  );
}

function DashboardShell({ children }) {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Auto check session expiry every 60 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      const res = await fetch("/api/auth/session");
      const currentSession = await res.json();
      if (!currentSession || !currentSession.user) {
        await signOut({ redirect: false });
        router.push("/login");
      }
    }, 60 * 1000); // check every 60 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, [router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Checking session...</p>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <main className="mx-auto flex w-full flex-wrap gap-4 p-4 md:max-w-275 md:flex-nowrap">
      <LeftSideBar />
      {children}
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="fixed top-4 right-4 z-[60] rounded bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-700"
      >
        Logout
      </button>
    </main>
  );
}
