'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    { name: 'X', icon: '𝕏', href: 'https://x.com/orienteenafrica' },
    { name: 'LinkedIn', icon: 'in', href: 'https://www.linkedin.com/company/orienteen' },
    { name: 'Instagram', icon: 'IG', href: 'https://www.instagram.com/orienteenafrica/' },
    { name: 'Facebook', icon: 'f', href: 'https://web.facebook.com/orienteenafrica' },
  ];

  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <footer id="contact" className="bg-gradient-to-b from-[#5b19e0] to-[#3d0fa0] py-12 text-slate-300 sm:py-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>
      <div className="section-shell relative">
        <motion.div
          className="mb-10 grid gap-10 md:grid-cols-4"
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={columnVariants}>
            <div className="mb-4 flex items-center space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#5b19e0] to-[#3dc95b] text-sm font-bold text-white">
                O
              </div>
              <span className="font-[family:var(--font-heading)] text-lg font-bold text-white">Orienteen</span>
            </div>
            <p className="text-sm leading-7 text-slate-300/88">
              Africa&apos;s Career Discovery Platform for Teens and Young People. Helping students, schools, and families connect education to real-world pathways and future-ready outcomes.
            </p>
            <a
              href="mailto:orienteenafrica@gmail.com"
              className="mt-4 inline-block text-sm text-slate-400 transition-colors hover:text-[#3dc95b]"
            >
              orienteenafrica@gmail.com
            </a>
            <a
              href="https://linktr.ee/orienteen"
              target="_blank"
              rel="noreferrer"
              className="mt-2 block text-sm text-slate-400 transition-colors hover:text-[#3dc95b]"
            >
              linktr.ee/orienteen
            </a>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#about" className="hover:text-[#3dc95b] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#programs" className="hover:text-[#3dc95b] transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="#community-online" className="hover:text-[#3dc95b] transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link href="#community" className="hover:text-[#3dc95b] transition-colors">
                  Community
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h3 className="mb-4 font-semibold text-white">Focus Areas</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#programs" className="hover:text-[#3dc95b] transition-colors">
                  Career Proof Series
                </Link>
              </li>
              <li>
                <Link href="#programs" className="hover:text-[#3dc95b] transition-colors">
                  School Outreach
                </Link>
              </li>
              <li>
                <Link href="#programs" className="hover:text-[#3dc95b] transition-colors">
                  Mentorship and Resources
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h3 className="mb-4 font-semibold text-white">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#5b19e0] transition-colors text-sm font-semibold"
                  title={social.name}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <p className="mt-5 text-sm text-slate-400">Follow Orienteen for updates and highlights.</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="mb-8 h-px origin-left bg-white/10"
        ></motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row"
        >
          <p>
            &copy; {currentYear} Orienteen. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="https://linktr.ee/orienteen"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-200 transition-colors"
            >
              Linktree
            </a>
            <a
              href="mailto:orienteenafrica@gmail.com"
              className="hover:text-gray-200 transition-colors"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/company/orienteen"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-200 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
