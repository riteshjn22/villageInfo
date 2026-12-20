"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navigation from "./navigation";

function Header() {
  const pathname = usePathname();
  const isDashboard = pathname?.includes("/dashboard");

  return (
    <header className="sticky top-0 z-50 bg-sky-950 p-4 text-white shadow-md shadow-indigo-200">
      <div className="m-auto flex w-full flex-wrap items-center justify-between md:max-w-275">
        <Link prefetch={false} href="/">
          <h1 className="text-2xl font-bold">Village Trends</h1>
        </Link>
        {!isDashboard && <Navigation />}

      </div>
    </header>
  );
}

export default Header;
