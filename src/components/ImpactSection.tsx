'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const impactPoints = [
  {
    id: 1,
    title: 'SDG 4 & SDG 8 in action',
    description:
      'We align with Quality Education and Decent Work by helping young people move beyond exams into practical, future-ready learning — building the career awareness and skills that lead to meaningful employment and entrepreneurship.',
  },
  {
    id: 2,
    title: 'Exposure and Mentorship before and after graduation',
    description:
      'Teenagers and young people discover what careers look like in practice and gain mentorship to guide their next steps.',
  },
  {
    id: 3,
    title: 'Value-focused outcomes',
    description:
      'We shift mindsets from only getting a degree to creating value with knowledge across industries and communities.',
  },
];


export default function ImpactSection() {
  return (
    <section id="impact" className="bg-[linear-gradient(180deg,#f8f8ff_0%,#ffffff_100%)] px-4 py-16 sm:py-24">
      <div className="section-shell">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="eyebrow">
              <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]"></span>
              <span className="text-sm font-semibold">Education impact</span>
            </div>
            <h2 className="font-[family:var(--font-heading)] text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
              Bridging classroom learning and real-world readiness
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-700">
              Orienteen helps students think beyond traditional paths and helps schools improve guidance quality. We make career options visible, practical, and actionable while learners are still in school, out of school or done with school.
            </p>

            <div className="space-y-3">
              {impactPoints.map((point) => (
                <motion.article
                  key={point.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-[0_10px_24px_rgba(18,33,63,0.06)]"
                >
                  <h3 className="text-lg font-bold text-slate-950">{point.title}</h3>
                  <p className="mt-2 text-slate-600">{point.description}</p>
                </motion.article>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-soft overflow-hidden rounded-[2rem] p-4"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/uploads/1775854514131-emmanuel-ikwuegbu-VC6MGt9ZoBA-unsplash.jpg"
                alt="Nigerian students actively learning in a classroom"
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent"></div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">Orienteen outcomes</p>
                <p className="mt-2 text-xl font-semibold leading-tight sm:text-2xl">
                  Helping students choose paths with clarity, confidence, and purpose.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
