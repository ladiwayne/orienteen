'use client';

import { motion } from 'framer-motion';

export default function CommunityCTASection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="community" className="relative overflow-hidden bg-gradient-to-br from-[#5b19e0] via-[#6430ed] to-[#5b19e0] px-4 py-16 sm:py-24">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/8 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#3dc95b]/10 blur-3xl"></div>
      </div>

      <motion.div
        className="section-shell relative"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid gap-10 rounded-[2.5rem] border border-white/15 bg-white/8 p-8 text-center backdrop-blur-xl shadow-[0_20px_60px_rgba(91,25,224,0.20)] sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:text-left">
          <div className="space-y-7">
            <motion.div variants={itemVariants} className="eyebrow border-white/20 bg-white/10 text-white w-fit mx-auto lg:mx-0">
              <span className="h-2.5 w-2.5 rounded-full bg-white"></span>
              <span className="text-sm font-semibold">Take the Survey</span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-[family:var(--font-heading)] text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl"
            >
              Your voice is shaping career guidance in Africa
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg leading-8 text-blue-100"
            >
              Help us understand what young Africans know about career options and what they aspire to. Your response shapes the programs we build.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col items-center gap-4 lg:items-start">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-white/30 bg-gradient-to-br from-[#9b6cf8] to-[#3dc95b] shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
                  ></div>
                ))}
              </div>
              <p className="text-base text-blue-100">
                <span className="font-semibold text-white">Takes 3 minutes</span> &nbsp;&middot;&nbsp; Anonymous &nbsp;&middot;&nbsp; Completely free
              </p>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="rounded-[2rem] bg-white p-6 text-left shadow-[0_20px_50px_rgba(8,17,38,0.25)] sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Orienteen Survey</p>
            <p className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">Young Africans&apos; Knowledge, Exposure, and Career Aspirations</p>
            <p className="mt-4 text-slate-600 leading-7">
              Share what you know, what you have been exposed to, and what you dream of doing.
            </p>
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeJzKwgM5CDTj0ZQoDEjMt0NzEc5U_NHyMlsQu6y1c5mdojSA/viewform?usp=dialog"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-[color:var(--primary)] shadow-[0_12px_30px_rgba(15,23,42,0.10)] hover:border-[color:var(--primary)] hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] transition-all"
            >
              Fill the Survey Now
            </motion.a>
            <p className="mt-4 text-xs text-slate-500">Anonymous and free. Takes about 3 minutes.</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
