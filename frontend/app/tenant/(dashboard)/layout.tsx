"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, CalendarCheck, LayoutDashboard, LogOut, Plus } from "lucide-react";
import { fetchCurrentUser } from "@/lib/api";
import { clearSession } from "@/lib/session";
import { AuthUser } from "@/lib/types";

const links = [
  { href: "/tenant", label: "My buildings", icon: LayoutDashboard },
  { href: "/tenant/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/tenant/accommodations/new", label: "Add building", icon: Plus },
];

export default function TenantDashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("staywise_token");
    if (!token) {
      router.replace("/login");
      return;
    }

    fetchCurrentUser()
      .then((data) => {
        if (data.user.role !== "TENANT") {
          router.replace("/admin");
          return;
        }
        setUser(data.user);
      })
      .catch(() => {
        clearSession();
        router.replace("/login");
      });
  }, [router]);

  function logout() {
    clearSession();
    router.push("/login");
  }

  if (!user) {
    return <p className="p-8 text-sm text-muted">Checking tenant access...</p>;
  }

  return (
    <div className="min-h-screen bg-page md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-white p-5 md:min-h-screen md:border-b-0 md:border-r">
        <Link href="/" className="font-display text-lg leading-snug text-navy">
          AI-based Hotel & Guest House
        </Link>
        <p className="mt-1 text-xs text-muted">{user.tenant?.name || "Tenant"}</p>
        <nav className="mt-8 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm ${
                  active ? "bg-primary/10 text-primary" : "text-navy hover:bg-page"
                }`}
              >
                <Icon size={16} />
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/explore"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-navy hover:bg-page"
          >
            <Building2 size={16} />
            View public site
          </Link>
        </nav>
        <button
          type="button"
          onClick={logout}
          className="mt-8 flex items-center gap-3 px-3 text-sm text-muted"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </aside>
      <div className="p-5 md:p-8">{children}</div>
    </div>
  );
}
