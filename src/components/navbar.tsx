"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  name: string;
  availability: string;
}

const NAV_LINKS = [
  { label: "Overview", href: "#hero", num: "01" },
  { label: "Experience", href: "#experience", num: "02" },
  { label: "Selected Work", href: "#projects", num: "03" },
  { label: "Skills & Stack", href: "#skills", num: "04" },
  { label: "Contact", href: "#contact", num: "05" },
];

export function Navbar({ name, availability }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;
    const links = linksRef.current;
    if (!drawer || !backdrop || !links) return;

    const ctx = gsap.context(() => {
      gsap.set(drawer, { xPercent: 100, autoAlpha: 0 });
      gsap.set(backdrop, { autoAlpha: 0 });
      gsap.set(links.children, { y: 28, autoAlpha: 0 });

      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => {
          gsap.set(drawer, { autoAlpha: 0 });
        },
      });
      tl.set(drawer, { autoAlpha: 1 })
        .to(backdrop, {
          autoAlpha: 1,
          duration: 0.25,
          ease: "power2.out",
        })
        .to(
          drawer,
          {
            xPercent: 0,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.15"
        )
        .to(
          links.children,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.3,
            stagger: 0.05,
            ease: "power3.out",
          },
          "-=0.2"
        );

      tlRef.current = tl;
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!tlRef.current) return;
    if (menuOpen) {
      tlRef.current.play();
      document.body.style.overflow = "hidden";
    } else {
      tlRef.current.reverse();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E6E1D9]/80 bg-[#FAF8F5]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a
            href="#hero"
            className="flex items-center gap-3 text-sm font-medium tracking-tight text-[#141413]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141413] font-serif text-base text-[#FAF8F5]">
              {name.charAt(0)}
            </span>
            <span className="font-serif text-lg">{name}</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#57544F] transition-colors hover:text-[#141413]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="gap-2"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">Menu</span>
            </Button>
          </div>
        </div>
      </header>

      {/* GSAP Animated Backdrop & Slide-over Menu */}
      <div
        ref={backdropRef}
        onClick={() => setMenuOpen(false)}
        className="fixed inset-0 z-50 bg-[#141413]/30 backdrop-blur-xs"
        style={{ visibility: "hidden" }}
      />

      <aside
        ref={drawerRef}
        aria-label="Navigation Drawer"
        className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#E6E1D9] bg-[#FAF8F5] p-8 shadow-2xl"
        style={{ visibility: "hidden" }}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-[#6B6863]">
            Navigation
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div ref={linksRef} className="my-auto flex flex-col gap-5">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="group flex items-baseline justify-between border-b border-[#E6E1D9] pb-4 text-left transition-colors hover:border-[#2B4C7E]"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#8E8982]">
                  {item.num}
                </span>
                <span className="font-serif text-3xl text-[#141413] transition-colors group-hover:text-[#2B4C7E]">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#8E8982] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2B4C7E]" />
            </button>
          ))}
        </div>

        <div className="border-t border-[#E6E1D9] pt-5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#2B4C7E]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {availability}
          </div>
        </div>
      </aside>
    </>
  );
}
