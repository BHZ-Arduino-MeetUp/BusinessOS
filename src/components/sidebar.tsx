"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { sections } from "@/lib/sections";
import { cn } from "@/lib/utils";

interface SidebarProps {
  /** Called whenever a nav link is clicked -- used by `MobileNav` to close
   * the sheet after navigating. */
  onNavigate?: () => void;
}

/** Persistent left nav: the four sections, each listing its pages. Follows
 * the `.sidebar-item` hover convention from globals.css; the current page
 * gets a filled background plus a left accent bar in purple so "active"
 * reads clearly and matches the dark-purple design system. */
export function Sidebar({ onNavigate }: SidebarProps = {}) {
  const pathname = usePathname();

  return (
    <nav className="flex h-full flex-col gap-6 overflow-y-auto bg-sidebar p-4">
      <Link
        href="/"
        onClick={onNavigate}
        className="rounded-lg px-3 py-1 text-lg font-bold tracking-tight transition-colors hover:bg-primary/10"
      >
        <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
          BusinessOS
        </span>
      </Link>

      {sections.map((section) => {
        const sectionHref = `/${section.id}`;
        const isSectionActive = pathname === sectionHref;

        return (
          <div key={section.id} className="flex flex-col gap-1">
            <Link
              href={sectionHref}
              onClick={onNavigate}
              className={cn(
                "sidebar-item px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase",
                isSectionActive && "bg-primary/15 text-primary"
              )}
            >
              {section.label}
            </Link>
            <ul className="flex flex-col gap-0.5">
              {section.pages.map((page) => {
                const href = `/${section.id}/${page.id}`;
                const isActive = pathname === href;

                return (
                  <li key={`${section.id}-${page.id}`}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "sidebar-item relative pl-4",
                        isActive &&
                          "bg-primary/15 font-medium text-primary before:absolute before:top-1/2 before:left-0 before:h-4 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-primary"
                      )}
                    >
                      {page.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
