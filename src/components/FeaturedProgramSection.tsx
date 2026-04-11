'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function FeaturedProgramSection() {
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
    <section id="featured" className="bg-[linear-gradient(180deg,#ffffff_0%,#ede8f8_100%)] px-4 py-16 sm:py-24">
      <div className="section-shell">
        <motion.div
          className="mb-12 grid items-center gap-8 md:grid-cols-2 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <div className="eyebrow mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]"></span>
                <span className="text-sm font-semibold">Next Webinar</span>
              </div>
              <h2 className="font-[family:var(--font-heading)] text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
                Career Proof Webinar
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg leading-8 text-slate-600"
            >
              Join our next live webinar where a real professional breaks down what their career actually looks like, what they wish they knew as a student, and how you can start preparing now.
            </motion.p>

            <motion.ul
              className="space-y-2 text-slate-700"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                'Live session with a real working professional',
                'Honest career stories — not the polished version',
                'Paths and options you probably haven\'t been shown yet',
                'Open Q&A — ask anything about their career journey',
              ].map((item, index) => (
                <motion.li key={index} variants={itemVariants} className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#5b19e0] to-[#3dc95b] flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.a
              variants={itemVariants}
              href="https://bit.ly/orienteenwebinar"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="focus-ring inline-block rounded-full bg-[color:var(--primary)] px-8 py-3 font-semibold text-white shadow-[0_18px_40px_rgba(91,25,224,0.28)] hover:-translate-y-0.5"
            >
              Register for the Next Webinar
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="space-y-4"
          >
            <div className="card-soft relative rounded-[2rem] p-4 shadow-xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-slate-900">
                <Image
                  src="/uploads/1775854511954-christian-agbede-Hyuv791GX-U-unsplash.jpg"
                  alt="Young Africans engaged in a conversation and learning exchange"
                  fill
                  loading="lazy"
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent"></div>
                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
                  Live Webinar
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/65">Upcoming session</p>
                  <p className="mt-2 max-w-sm text-xl font-semibold leading-tight">Real professionals. Honest stories. Paths you have not been shown yet.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}