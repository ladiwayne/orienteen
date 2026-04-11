'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function SocialCommunitySection() {
  return (
    <section id="community-online" className="bg-gradient-to-b from-[#ffffff] via-[#faf6ff] to-[#f7f3ff] px-4 py-16 sm:py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-[rgba(61,201,91,0.08)] to-transparent rounded-full blur-3xl"></div>
      </div>
      <div className="section-shell relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div className="eyebrow mb-5">
            <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]"></span>
            <span className="text-sm font-semibold">Stay connected</span>
          </div>
          <h2 className="font-[family:var(--font-heading)] text-4xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">
            Join the Orienteen community online
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Get the most recent updates, opportunities, and community moments on our WhatsApp and Instagram channels.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(18,33,63,0.12)' }}
            className="group overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_12px_30px_rgba(91,25,224,0.08)]"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src="/uploads/1775851183570-team-connecto-dHld3ZfxWOc-unsplash-(1).jpg"
                alt="Young people in an active community session"
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 to-transparent"></div>
              <div className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                WhatsApp
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <h3 className="text-2xl font-bold text-slate-950">Join our WhatsApp community</h3>
              <p className="mt-3 text-slate-600">
                Connect with young people, stay close to new opportunities, and get quick updates from Orienteen.
              </p>
              <a
                href="https://chat.whatsapp.com/JYipPqkyWYiCtcWeBe4RxO"
                target="_blank"
                rel="noreferrer"
                className="focus-ring mt-5 inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 font-semibold text-slate-950 shadow-[0_12px_30px_rgba(37,211,102,0.32)] hover:-translate-y-0.5 transition-all"
              >
                Join WhatsApp Community
              </a>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(18,33,63,0.12)' }}
            className="group overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_12px_30px_rgba(91,25,224,0.08)]"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src="/uploads/1775851183318-paulstern-madegwa-1LYR6g1sVQs-unsplash.jpg"
                alt="Students in an outreach and learning environment"
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 to-transparent"></div>
              <div className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Instagram
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <h3 className="text-2xl font-bold text-slate-950">Follow us on Instagram</h3>
              <p className="mt-3 text-slate-600">
                See recent highlights, event recaps, and upcoming programs as they happen.
              </p>
              <a
                href="https://www.instagram.com/orienteenafrica/"
                target="_blank"
                rel="noreferrer"
                className="focus-ring mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#feda75] via-[#d62976] to-[#4f5bd5] px-6 py-3 font-semibold text-white shadow-[0_12px_30px_rgba(79,91,213,0.28)] hover:-translate-y-0.5 transition-all"
              >
                Follow on Instagram
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}