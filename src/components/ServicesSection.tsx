'use client';

import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    title: 'Career Awareness Project (CAP)',
    description: 'An awareness program where we visit schools and talk to students about modern careers they should know — exposing them to opportunities that exist beyond traditional paths.',
    meta: 'School outreach',
    icon: '01',
    gradient: 'from-[#5b19e0] to-[#7a3af4]',
  },
  {
    id: 2,
    title: 'Street Career Orientation (SCOT)',
    description: 'We interview random young people on the street — asking about their interests, skills, what they are doing, and what they know about career options available to them.',
    meta: 'Community engagement',
    icon: '02',
    gradient: 'from-[#7a3af4] to-[#5b19e0]',
  },
  {
    id: 3,
    title: 'Career Webinar Series',
    description: 'A series where we host career professionals to talk or teach about career-related topics — giving young people direct access to real industry insights and guidance.',
    meta: 'Online learning',
    icon: '03',
    gradient: 'from-[#3dc95b] to-[#2dba4d]',
  },
];

export default function ServicesSection() {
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
    <section id="programs" className="bg-gradient-to-b from-[#f7f3ff] to-[#f2ecff] px-4 py-16 sm:py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 w-80 h-80 bg-gradient-to-br from-[rgba(91,25,224,0.08)] to-transparent rounded-full blur-3xl"></div>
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
            <span className="text-sm font-semibold">What we do</span>
          </div>
          <h2 className="font-[family:var(--font-heading)] text-4xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">
            What Orienteen offers
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Three programs bridging school learning and real-world opportunity for teenagers and young people.
          </p>
        </motion.div>

        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -12, boxShadow: '0 20px 50px rgba(91,25,224,0.18)' }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-white to-[rgba(255,255,255,0.8)] p-6 shadow-[0_12px_30px_rgba(91,25,224,0.12)] transition-all cursor-pointer sm:p-8"
            >
              <div
                className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${service.gradient}`}
              />

              <div className="relative z-10 flex items-start gap-4 sm:gap-6">
                <div className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-[1.4rem] bg-gradient-to-br ${service.gradient} font-[family:var(--font-heading)] text-lg font-bold text-white shadow-[0_10px_28px_rgba(91,25,224,0.24)]`}>
                  {service.icon}
                </div>

                <div className="flex-1">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                    {service.meta}
                  </p>
                  <h3 className="mb-2 text-xl font-bold text-slate-950 transition-colors group-hover:text-[color:var(--primary)] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="max-w-2xl text-base text-slate-700 sm:text-lg">
                    {service.description}
                  </p>
                </div>

                <div className="flex-shrink-0 mt-1">
                  <motion.svg
                    className="w-6 h-6 text-slate-400 transition-colors group-hover:text-[color:var(--primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    whileHover={{ x: 4 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </motion.svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
