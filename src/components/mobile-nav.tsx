"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Sidebar } from "@/components/sidebar";

/** Mobile-only top bar with a hamburger trigger that opens the sidebar nav
 * in a sheet. The persistent two-column layout is desktop-only; this is the
 * nice-to-have mobile fallback so small screens aren't left without nav. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex items-center justify-between border-b border-border p-3 md:hidden">
      <span className="px-2 text-base font-semibold tracking-tight">
        BusinessOS
      </span>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Abrir navegação" />
          }
        >
          <Menu />
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">Navegação</SheetTitle>
          <Sidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}
