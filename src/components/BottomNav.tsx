"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Flame, BookOpen, Search, User } from "lucide-react";

const items = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/explore", label: "Khám phá", icon: Flame },
  { href: "/library", label: "Thư viện", icon: BookOpen },
  { href: "/search", label: "Tìm kiếm", icon: Search },
  { href: "/account", label: "Tài khoản", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 flex justify-center pointer-events-none">
      <div className="w-full max-w-app pointer-events-auto bg-bg/95 backdrop-blur border-t border-border">
        <ul className="grid grid-cols-5">
          {items.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={
                    "flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] transition-colors " +
                    (active ? "text-brand" : "text-muted hover:text-fg")
                  }
                >
                  <Icon
                    size={22}
                    strokeWidth={active ? 2.4 : 2}
                    className={active ? "drop-shadow-[0_0_8px_rgba(124,58,237,0.6)]" : ""}
                  />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </nav>
  );
}
