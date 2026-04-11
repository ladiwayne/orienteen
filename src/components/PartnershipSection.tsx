'use client';

import { motion } from 'framer-motion';

export default function PartnershipSection() {
  const benefits = [
    'Practical career exposure for students',
    'Industry insights and real-world perspectives',
    'Enhanced career guidance curriculum',
    'Student engagement and motivation',
    'Impact on career readiness',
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
    <section id="partner" className="py-16 sm:py-24 px-4 bg-gradient-to-br from-white to-[#ede8f8]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                Bring Orienteen to Your School
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Partner with Orienteen to give your students practical career exposure and industry insights. Our proven programs help students make informed career decisions and build future-ready skills.
            </motion.p>

            <motion.ul
              className="space-y-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  className="flex items-center space-x-3"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-6 w-6 rounded-md bg-[#5b19e0] text-white">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#5b19e0] to-[#3dc95b] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow inline-block mt-4"
            >
              Book a School Session
            </motion.button>
          </motion.div>

          {/* Right: Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="rounded-2xl bg-white p-8 shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our School Partners</h3>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((item) => (
                  <motion.div
                    key={item}
                    whileHover={{ scale: 1.05 }}
                    className="aspect-square rounded-lg bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <span className="text-sm font-semibold text-gray-600">School {item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-xl bg-white p-6 shadow-md border border-gray-200"
              >
                <div className="text-3xl font-bold text-[#5b19e0] mb-2">50+</div>
                <p className="text-gray-600 text-sm">Schools Reached</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-xl bg-white p-6 shadow-md border border-gray-200"
              >
                <div className="text-3xl font-bold text-[#3dc95b] mb-2">5K+</div>
                <p className="text-gray-600 text-sm">Students Impacted</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
