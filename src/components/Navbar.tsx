"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Container } from "@/src/components/ui/Container";

const navLinks = [
  "Home",
  "About",
  "Products",
  "Infrastructure",
  "Global Presence",
  "Blog",
  "Contact",
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 bg-[#0D1B2A] ${
        scrolled
          ? "shadow-[0_2px_8px_rgba(0,0,0,0.12)] border-b border-[rgba(0,0,0,0.1)]"
          : ""
      }`}
    >
      <Container className="flex h-20 items-center justify-between gap-4 py-2">
        <a href="#home" className="text-sm font-semibold uppercase tracking-[0.35em] text-white">
          SLEKA Industries
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm font-medium text-[rgba(255,255,255,0.7)] transition hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Button variant="ghost" className="px-5 py-2.5 text-sm border-white text-white hover:border-[color:var(--accent)]">
            Request Pricing
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-[color:var(--accent)] md:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </Container>

      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-[#0D1B2A] backdrop-blur-sm"
          >
            <Container className="flex h-full flex-col justify-between py-6">
              <div className="flex items-center justify-between">
                <a href="#home" className="text-sm font-semibold uppercase tracking-[0.35em] text-white">
                  SLEKA Industries
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-[color:var(--accent)]"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <motion.nav
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 pt-12"
              >
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => setDrawerOpen(false)}
                    className="block text-2xl font-semibold text-white transition hover:text-[color:var(--accent)]"
                  >
                    {link}
                  </a>
                ))}
              </motion.nav>

              <div className="space-y-4 pb-12">
                <Button variant="primary" className="w-full py-4 text-base">
                  Request Pricing <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
