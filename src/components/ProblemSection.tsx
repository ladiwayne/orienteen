'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ProblemSection() {
  const goals = [
    {
      id: 1,
      label: 'Education',
      description: 'We expose and train young people on modern career paths — what is possible, what skills are needed, and how different careers work in the real world.',
    },
    {
      id: 2,
      label: 'Empowerment',
      description: 'Structured learning focused on skill mastery. Young people build practical abilities to solve problems, start businesses, and create value.',
    },
    {
      id: 3,
      label: 'Employment',
      description: 'We connect learning to experience through internship opportunities — real work environments, hands-on exposure, and a path forward.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-16 sm:py-24 px-4 bg-[linear-gradient(180deg,#1a8038_0%,#136128_78%,#eaf7ee_100%)]">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-white mb-12 lg:mb-16 tracking-[-0.04em]"
        >
          Why Orienteen Exists
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center text-lg leading-8 text-white/85"
        >
          Africa&apos;s education system does not answer one key question: what career should you pursue? It leaves millions of young people unaware of modern career paths. Orienteen bridges that gap by filling the information deficit and exposing young Africans to real opportunities beyond traditional options.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Photo card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex"
          >
            <div className="w-full aspect-square overflow-hidden rounded-3xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
              <Image
                src="/uploads/1775854512040-creab-thepolymath-jDXMQf3LPX8-unsplash.jpg"
                alt="Young Africans at school, curious and engaged"
                width={900}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover"
                sizes="(max-width: 1024px) 90vw, 42vw"
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Our goal is to help teenagers and young people skill up and scale up.
              </h3>
            </motion.div>

            <motion.ul
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {goals.map((goal) => (
                <motion.li
                  key={goal.id}
                  variants={itemVariants}
                  className="rounded-2xl border border-white/20 bg-white/10 p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60 mb-2">{goal.label}</p>
                  <p className="text-base text-white/95">{goal.description}</p>
                </motion.li>
              ))}
            </motion.ul>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
