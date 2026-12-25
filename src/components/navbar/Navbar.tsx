"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LogIn, Search, ChevronDown, ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { cta, navigation } from "@/content/site";
import { SearchPanel } from "./SearchPanel";
import { MobileMenu } from "./MobileMenu";
import { SideMenuDrawer } from "../SideMenuDrawer";

function BrandLogoLockup({ orbit }: { orbit: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5 focus:outline-none shrink-0" aria-label="Anvaddya home">
      {/* Anvaddya Flame Mark */}
      <img
        src="/logo-flame.png"
        alt=""
        aria-hidden="true"
        className="h-8 w-auto select-none"
        width={39}
        height={65}
      />

      {/* Wordmark */}
      {orbit ? (
        <div className="flex flex-col leading-none">
          <span className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#6A625C]">ANVADDYA</span>
          <span className="font-sans text-[1.25rem] font-bold tracking-tight text-[#2B1810]">Orbit</span>
        </div>
      ) : (
        <span className="font-sans text-[1.35rem] font-bold leading-none tracking-tight text-[#2B1810]">Anvaddya</span>
      )}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Stable sticky scroll tracking without jittery timer collapses
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY || 0;
      setIsCompact(y > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full px-4 sm:px-6 transition-all duration-300 ease-out ${
          isCompact ? "pt-2 pb-1" : "pt-4 pb-2"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1360px] items-center justify-between rounded-full border border-[#2B1810]/12 bg-[#FCFBF8]/95 px-5 sm:px-8 shadow-[0_4px_24px_-4px_rgba(43,24,16,0.08)] relative transition-all duration-300 ${
            isCompact ? "h-[58px] shadow-md" : "h-[68px]"
          }`}
        >
          {/* ANIM-BG-05: Specular Sheen Sweep across Navbar Capsule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-full select-none"
          >
            <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F45A0A]/08 to-transparent animate-glass-sweep-nav pointer-events-none" />
          </div>

          {/* LEFT: Logo Lockup & Divider */}
          <div className="relative z-10 flex items-center">
            <BrandLogoLockup orbit={pathname.startsWith("/orbit")} />
            <div className="hidden lg:block h-6 w-px bg-[#2B1810]/12 ml-5 mr-5 xl:ml-6 xl:mr-8" aria-hidden="true" />
          </div>

          {/* CENTER: Navigation Links (Desktop) */}
          <nav ref={navRef} aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-8">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const isOpen = openMenu === item.href;
              const wide = (item.children?.length ?? 0) > 5;
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.children ? item.href : null)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`group relative whitespace-nowrap py-1 text-[0.92rem] font-medium transition-colors ${
                        isActive ? "text-[#F45A0A] font-semibold" : "text-[#2B1810] hover:text-[#F45A0A]"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-[#F45A0A] transition-transform duration-200 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                    {item.children ? (
                      <button
                        type="button"
                        onClick={() => setOpenMenu(isOpen ? null : item.href)}
                        aria-expanded={isOpen}
                        aria-label={`${item.label} menu`}
                        className="rounded p-1 text-[#6A625C] hover:text-[#F45A0A]"
                      >
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                    ) : null}
                  </div>
                  {item.children && isOpen ? (
                    <div className="absolute left-0 top-full z-50 pt-4">
                      <ul
                        className={`grid gap-1 rounded-2xl border border-[#2B1810]/12 bg-white p-2.5 shadow-xl ${
                          wide ? "w-[38rem] grid-cols-2" : "w-80"
                        }`}
                      >
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#E9D8C0]/45"
                            >
                              <span className="block text-sm font-semibold text-[#2B1810]">{child.label}</span>
                              <span className="block text-xs text-[#6A625C]">{child.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* RIGHT: Search, Partner CTA, Menu Button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3.5">
            {/* Divider */}
            <div className="hidden sm:block lg:hidden xl:block h-6 w-px bg-[#2B1810]/12 mr-1.5" aria-hidden="true" />

            {/* Circular Coffee Froth Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden min-[390px]:flex h-9 w-9 items-center justify-center rounded-full bg-[#E9D8C0]/55 text-[#2B1810] transition-all hover:bg-[#E9D8C0] active:scale-95 focus:outline-none"
              aria-label="Search website (Ctrl+K)"
              title="Search (Ctrl+K)"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Orbit One login. On phones it sits in the menu instead. */}
            <a
              href={cta.login.href}
              aria-label={cta.login.label}
              title={cta.login.label}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#2B1810]/25 px-4 py-2.5 text-sm font-semibold text-[#2B1810] transition-colors hover:border-[#2B1810] hover:bg-[#E9D8C0]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F45A0A]"
            >
              <LogIn className="h-4 w-4 lg:hidden xl:block" aria-hidden="true" />
              Log in
            </a>

            {/* Solid Orange Pill Button: Partner With Us ↗ */}
            <Link
              href={(pathname.startsWith("/orbit") ? cta.primary : cta.company).href}
              className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-xs sm:px-5 sm:text-sm font-semibold text-white transition-all duration-150 active:scale-95 shadow-sm"
              style={{ backgroundColor: "#F45A0A" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#D94B06")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F45A0A")}
            >
              <span>{cta.company.label}</span>
              <ArrowUpRight className="hidden h-4 w-4 sm:block lg:hidden xl:block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Circular Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9D8C0]/55 text-[#2B1810] transition-all hover:bg-[#E9D8C0] active:scale-95 focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              title="Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4 text-[#F45A0A]" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchPanel isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Menu Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Desktop Side Menu Drawer */}
      <div className="hidden lg:block">
        <SideMenuDrawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      </div>
    </>
  );
}
