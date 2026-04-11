'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const resources = [
  {
    id: 1,
    title: 'Career Guide PDF',
    description: 'Comprehensive guide to career exploration and planning',
    type: 'PDF resource',
    icon: 'CG',
    color: 'from-[#5b19e0] to-[#7a3af4]',
  },
  {
    id: 2,
    title: 'University Prep Checklist',
    description: 'Step-by-step checklist for university preparation',
    type: 'Checklist',
    icon: 'UP',
    color: 'from-orange-400 to-orange-600',
  },
  {
    id: 3,
    title: 'Future Skills Handbook',
    description: 'Essential skills for the future workplace',
    type: 'Handbook',
    icon: 'FS',
    color: 'from-purple-400 to-purple-600',
  },
  {
    id: 4,
    title: 'Career Discovery Workbook',
    description: 'Interactive workbook for self-reflection and discovery',
    type: 'Workbook',
    icon: 'CD',
    color: 'from-pink-400 to-pink-600',
  },
];

export default function ResourcesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="resources" className="bg-[linear-gradient(180deg,#ffffff_0%,#ede8f8_100%)] px-4 py-16 sm:py-24">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="eyebrow mb-5">
            <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]"></span>
            <span className="text-sm font-semibold">Resources</span>
          </div>
          <h2 className="font-[family:var(--font-heading)] text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
            Free Career Resources for Students
          </h2>
          <p className="mt-4 text-lg text-slate-600">Download practical tools that help students reflect, compare paths, and make informed decisions.</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {resources.map((resource) => (
            <motion.div
              key={resource.id}
              variants={cardVariants}
              whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(18,33,63,0.10)' }}
              className="group relative overflow-hidden rounded-[1.8rem] border border-[color:var(--border)] bg-white p-8 transition-all cursor-pointer"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${resource.color}`}
              />

              <div className="relative z-10">
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${resource.color} font-[family:var(--font-heading)] text-sm font-bold tracking-[0.08em] text-white`}>
                  {resource.icon}
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{resource.type}</p>

                <h3 className="mb-2 text-xl font-bold text-slate-950 transition-colors group-hover:text-[color:var(--primary)] sm:text-2xl">
                  {resource.title}
                </h3>

                <p className="mb-6 text-slate-600">{resource.description}</p>

                <div className="flex items-center justify-between gap-4">
                  <div className="text-sm text-slate-500">Instant access</div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center space-x-2 rounded-full bg-gradient-to-r ${resource.color} px-5 py-2.5 font-semibold text-white hover:shadow-lg`}
                  >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3v-10.5" />
                  </svg>
                  <span>Download</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">Looking for more resources?</p>
          <Link
            href="#community"
            className="focus-ring inline-flex items-center justify-center rounded-full border border-[color:var(--primary)] px-8 py-3 font-semibold text-[color:var(--primary)] hover:bg-white/60"
          >
            Explore All Resources
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
