'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#impact', label: 'Impact' },
  { href: '#programs', label: 'Programs' },
  { href: '#community-online', label: 'Community' },
  { href: '#community', label: 'Survey' },
  { href: 'mailto:orienteenafrica@gmail.com', label: 'Contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3'
          : 'py-5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="section-shell px-1">
        <div className="rounded-[1.75rem] border border-[color:var(--border)] bg-white px-4 sm:px-6 shadow-[0_18px_50px_rgba(91,25,224,0.12)] backdrop-blur-xl transition-all duration-300">
          <div className="flex min-h-18 items-center justify-between gap-4 py-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5b19e0] via-[#7a3af4] to-[#3dc95b] text-lg font-black text-white shadow-[0_12px_24px_rgba(91,25,224,0.30)]">
                O
              </div>
              <div>
                <p className="font-[family:var(--font-heading)] text-lg font-bold tracking-tight text-slate-950 transition-colors">
                  Orienteen
                </p>

              </div>
            </Link>

            <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex">
              {navItems.map((item) => (
                item.href.startsWith('mailto:') ? (
                  <a key={item.href} href={item.href} className="hover:text-[color:var(--primary)] transition-colors relative group">
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[color:var(--accent)] group-hover:w-full transition-all duration-300"></span>
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} className="hover:text-[color:var(--primary)] transition-colors relative group">
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[color:var(--accent)] group-hover:w-full transition-all duration-300"></span>
                  </Link>
                )
              ))}
            </nav>

            <div className="hidden md:block">
              <a
                href="https://chat.whatsapp.com/JYipPqkyWYiCtcWeBe4RxO"
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center rounded-full bg-gradient-to-r from-[color:var(--accent)] to-[#2dba4d] px-6 py-3 font-semibold text-slate-950 shadow-[0_12px_30px_rgba(61,201,91,0.35)] hover:shadow-[0_16px_40px_rgba(61,201,91,0.45)] hover:-translate-y-0.5 transition-all"
              >
                Join Community
              </a>
            </div>

            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-900 md:hidden"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>

          <AnimatePresence>
            {isMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden md:hidden"
              >
                <div className="border-t border-slate-200 py-4">
                  <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                      item.href.startsWith('mailto:') ? (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          {item.label}
                        </Link>
                      )
                    ))}
                    <a
                      href="https://chat.whatsapp.com/JYipPqkyWYiCtcWeBe4RxO"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="mt-2 inline-flex items-center justify-center rounded-2xl bg-[color:var(--accent)] px-4 py-3 text-sm font-semibold text-slate-950"
                    >
                      Join Community
                    </a>
                  </nav>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
