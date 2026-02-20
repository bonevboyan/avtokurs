"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Circle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Начало" },
  { href: "/iziskvania", label: "Изисквания" },
  { href: "/ceni", label: "Цени" },
  { href: "/kontrolni-tochki", label: "Контролни точки" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-[#333] bg-[#0a0a0a]">
      {/* Top hazard stripe */}
      <div className="h-1 w-full hazard-stripe" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo - Industrial/Raw */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center border-2 border-[#f7c600] bg-[#0a0a0a] group-hover:bg-[#f7c600] transition-all duration-300">
                <Circle className="h-7 w-7 text-[#f7c600] group-hover:text-[#0a0a0a] transition-colors fill-current" />
              </div>
              {/* Corner accents */}
              <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#f7c600]" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#f7c600]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl tracking-wider text-white">
                СТАРТ-02
              </span>
              <span className="font-mono text-[10px] text-[#888] tracking-[0.3em] uppercase">
                Автошкола
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Industrial tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-6 py-3 font-mono text-sm tracking-wider uppercase transition-all duration-200 ${
                    isActive 
                      ? 'text-[#f7c600] bg-[#1a1a1a]' 
                      : 'text-[#888] hover:text-white hover:bg-[#1a1a1a]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f7c600]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button - Industrial style */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:0887640603">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2 border-[#333] text-[#888] hover:text-white hover:border-[#f7c600] font-mono text-xs tracking-wider"
              >
                <Phone className="h-3 w-3" />
                0887 640 603
              </Button>
            </a>
            <Button 
              size="sm" 
              className="bg-[#f7c600] text-black hover:bg-[#ffdb4d] font-mono text-xs tracking-wider uppercase font-bold rounded-none border-2 border-[#f7c600] hover:border-[#ffdb4d]"
            >
              Запиши се
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-3 border border-[#333] hover:border-[#f7c600] transition-colors"
          >
            {isOpen ? (
              <X className="h-5 w-5 text-[#f7c600]" />
            ) : (
              <Menu className="h-5 w-5 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t-2 border-[#333] py-4">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 font-mono text-sm tracking-wider uppercase transition-colors ${
                      isActive 
                        ? 'text-[#f7c600] bg-[#1a1a1a]' 
                        : 'text-[#888] hover:text-white hover:bg-[#1a1a1a]'
                    }`}
                  >
                    {isActive && <span className="text-[#f7c600] mr-2">›</span>}
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-4 pt-4 border-t border-[#333] flex flex-col gap-2">
                <a href="tel:0887640603">
                  <Button variant="outline" className="w-full gap-2 border-[#333] text-[#888] font-mono text-xs">
                    <Phone className="h-3 w-3" />
                    0887 640 603
                  </Button>
                </a>
                <Button className="w-full bg-[#f7c600] text-black font-mono text-xs uppercase font-bold rounded-none">
                  Запиши се
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
