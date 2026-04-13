'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      label: 'Modern Career Awareness',
      title: 'Know your options. Own your path.',
      detail: 'Orienteen brings career guidance to teenagers and young people across Africa — before the pressure of choosing takes over.',
      image: '/uploads/1775854511837-lashawn-dobbs-EGumSv9ohcc-unsplash.jpg',
    },
    {
      id: 2,
      label: 'Real Skills. Real Opportunities.',
      title: 'Build skills. Access opportunities.',
      detail: 'From webinars to on-ground orientation, we help young Africans develop practical skills and connect to opportunities that matter.',
      image: '/uploads/1775854512231-emmanuel-ikwuegbu-Z-KCM4gK8C8-unsplash.jpg',
    },
    {
      id: 3,
      label: "Africa's Next Generation",
      title: 'The careers of tomorrow are already here.',
      detail: 'Modern careers look different from what you were taught. Orienteen helps you understand, explore, and step into your future with confidence.',
      image: '/uploads/1775854512357-iwaria-inc-vWqBjWbc_H4-unsplash.jpg',
    },
  ];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4800);

    return () => window.clearInterval(intervalId);
  }, [slides.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:pb-24 sm:pt-40">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#2c0875_0%,#1a0450_0%,#1a0450_56%,#f8f8ff_56%,#f8f8ff_100%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(61,201,91,0.18),transparent_28%)]"></div>
        <div className="absolute -right-24 top-28 h-72 w-72 rounded-full bg-[rgba(61,201,91,0.18)] blur-3xl"></div>
        <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-[rgba(91,25,224,0.20)] blur-3xl"></div>
      </div>

      <motion.div
        className="section-shell"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-8 text-center lg:text-left">
            <motion.div variants={itemVariants} className="eyebrow">
              <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]"></span>
              <span className="text-sm font-semibold">Career Discovery Community for Teens and Young People</span>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <h1 className="font-[family:var(--font-heading)] text-5xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                Don&apos;t guess your future. Discover it.
              </h1>
              <p className="mx-auto max-w-2xl text-base leading-8 text-white/78 sm:text-lg lg:mx-0">
                We give Africa&apos;s teenagers and young people the guidance to explore modern careers, build real skills, and access opportunities — so they can move forward with clarity and confidence.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <a
                href="https://linktr.ee/orienteen"
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-8 py-4 font-semibold text-slate-950 shadow-[0_16px_40px_rgba(61,201,91,0.40)] hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(61,201,91,0.50)] transition-all"
              >
                Join Orienteen
              </a>
            </motion.div>


          </div>

          <motion.div variants={itemVariants} className="lg:justify-self-end">
            <div className="card-soft relative overflow-hidden rounded-[2.5rem] p-5 sm:p-6 shadow-[0_20px_60px_rgba(91,25,224,0.20)] border-white/80">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900">
                <Image
                  key={slides[currentSlide].id}
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].label}
                  fill
                  className="object-cover transition-opacity duration-700"
                  sizes="(max-width: 768px) 100vw, 45vw"
                  priority
                />
                {/* Dark gradient overlay for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,17,38,0.80)] via-[rgba(8,17,38,0.20)] to-transparent"></div>

                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-5 text-white/80">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] backdrop-blur-sm">
                    Live Preview
                  </span>
                  <span className="text-xs uppercase tracking-[0.24em]">Career Spotlight</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <div className="rounded-[1.5rem] border border-white/18 bg-[rgba(8,17,38,0.45)] p-5 text-white backdrop-blur-md">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">
                      {slides[currentSlide].label}
                    </p>
                    <h3 className="mt-3 font-[family:var(--font-heading)] text-2xl font-bold leading-tight sm:text-3xl">
                      {slides[currentSlide].title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/80 sm:text-base">
                      {slides[currentSlide].detail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Stories in motion</p>
                  <p className="mt-1 text-sm text-slate-600">Our mission is captured in one bold phrase: <span className="font-semibold">&ldquo;From TEEN to THINGS&rdquo;</span></p>
                </div>
                <div className="flex items-center gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2.5 rounded-full transition-all ${index === currentSlide ? 'w-9 bg-[color:var(--primary)]' : 'w-2.5 bg-slate-300'}`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 flex justify-between items-center p-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                className="focus-ring rounded-full border border-slate-200 p-3 text-slate-700 hover:bg-slate-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="focus-ring rounded-full border border-slate-200 p-3 text-slate-700 hover:bg-slate-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
