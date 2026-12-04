import React from 'react';
import { motion } from 'motion/react';

interface AboutSectionProps {
  onOpenCV?: () => void;
}

const SixPointStar: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <polygon points="16,1 20,9 29,8.5 24,16 29,23.5 20,23 16,31 12,23 3,23.5 8,16 3,8.5 12,9" />
  </svg>
);

export const AboutSection: React.FC<AboutSectionProps> = () => {
  const philosophyPillars = [
    {
      step: '1',
      title: 'Explore',
      tagline: 'Wandering without preconceptions',
      description:
        'I research the product, observe user behavior, and understand their needs.',
    },
    {
      step: '2',
      title: 'Question',
      tagline: 'Challenging established defaults',
      description:
        'I challenge assumptions, identify gaps, and dig deeper into the real problem.',
    },
    {
      step: '3',
      title: 'Design',
      tagline: 'Crafting with obsessive rigor',
      description:
        'I translate insights into meaningful ideas, flows, and user experiences.',
    },
    {
      step: '4',
      title: 'Simplify',
      tagline: 'Subtracting until only essence remains',
      description:
        'I refine solutions, remove unnecessary steps, and make experiences easier to use.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        
        {/* Two-Column About Story: Left Column Image, Right Column Story Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center mb-16 lg:mb-20">
          
          {/* Left Column: Aboutme.png retro camera graphic, center aligned */}
          <div className="lg:col-span-5 flex justify-center items-center w-full">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none flex justify-center items-center">
              {/* Soft background glow */}
              <div className="absolute inset-0 bg-amber-200/20 rounded-full blur-3xl pointer-events-none transform -rotate-3" />
              
              <div className="relative transform hover:scale-[1.02] hover:-rotate-1 transition-transform duration-500 ease-out drop-shadow-2xl">
                <img
                  src="/assets/Aboutme.png"
                  alt="Jessica Dangol - Retro camera with flower and stickers"
                  className="w-full h-auto object-contain select-none filter drop-shadow-xl"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Personal Story Text */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-serif-display font-medium text-slate-950 tracking-tight leading-tight">
              Get to Know Me
            </h2>

            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                I started my journey in Computer Engineering, where I developed an interest in technology. However, I soon realized I was more fascinated by the experiences behind it than the code itself. This curiosity led me to UI/UX Design, where creativity, technology, and problem-solving come together.
              </p>
              <p>
                Since then, I've been exploring product design through user research, understanding behavior, designing intuitive interfaces, and simplifying complex problems. I'm also exploring AI and emerging technologies to understand how they can shape better digital experiences.
              </p>
              <p>
                For me, design isn't just about creating beautiful interfaces; it's about making technology work better for people. ✨
              </p>
            </div>
          </div>

        </div>

        {/* The 4 Ethos Pillars — Serpentine Editorial Process Map */}
        <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-xs px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          
          {/* Desktop Serpentine Path (lg+) */}
          <div className="hidden lg:block relative w-full aspect-[1000/520] select-none">
            {/* Continuous Winding Line SVG */}
            <svg
              viewBox="0 0 1000 520"
              fill="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <motion.path
                d="M 85 60 L 620 60 A 100 100 0 0 1 620 260 L 240 260 A 100 100 0 0 0 240 460 L 845 460"
                stroke="#020617"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </svg>

            {/* Start 6-Pointed Star Marker */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              style={{ left: '13.5%', top: '11.54%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-slate-950"
            >
              <SixPointStar className="w-8 h-8" />
            </motion.div>

            {/* Start Uppercase Label */}
            <div
              style={{ left: '13.5%', top: '18.5%' }}
              className="absolute -translate-x-1/2 text-center w-36"
            >
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-slate-500 leading-relaxed">
                My Design
                <br />
                Process
              </p>
            </div>

            {/* Step 1: Explore (Top Line Center) */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              style={{ left: '40%', top: '11.54%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-sans font-medium shadow-sm"
            >
              1
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              style={{ left: '40%', top: '19%' }}
              className="absolute -translate-x-1/2 text-center w-[26%] px-2"
            >
              <h3 className="text-xl font-serif-display font-semibold text-slate-950">
                {philosophyPillars[0].title}
              </h3>
              <div className="text-xs font-sans font-medium text-slate-500 mt-0.5 mb-2">
                {philosophyPillars[0].tagline}
              </div>
              <p className="text-sm font-sans text-slate-600 leading-[24px] font-normal">
                {philosophyPillars[0].description}
              </p>
            </motion.div>

            {/* Step 2: Question (Right U-Turn Apex) */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              style={{ left: '72%', top: '30.77%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-sans font-medium shadow-sm"
            >
              2
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.45 }}
              style={{ left: '76.5%', top: '20.5%' }}
              className="absolute text-left w-[22.5%]"
            >
              <h3 className="text-xl font-serif-display font-semibold text-slate-950">
                {philosophyPillars[1].title}
              </h3>
              <div className="text-xs font-sans font-medium text-slate-500 mt-0.5 mb-2">
                {philosophyPillars[1].tagline}
              </div>
              <p className="text-sm font-sans text-slate-600 leading-[24px] font-normal">
                {philosophyPillars[1].description}
              </p>
            </motion.div>

            {/* Step 3: Design (Middle Line Center) */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              style={{ left: '54%', top: '50%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-sans font-medium shadow-sm"
            >
              3
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.65 }}
              style={{ left: '54%', top: '57.5%' }}
              className="absolute -translate-x-1/2 text-center w-[25%] px-2"
            >
              <h3 className="text-xl font-serif-display font-semibold text-slate-950">
                {philosophyPillars[2].title}
              </h3>
              <div className="text-xs font-sans font-medium text-slate-500 mt-0.5 mb-2">
                {philosophyPillars[2].tagline}
              </div>
              <p className="text-sm font-sans text-slate-600 leading-[24px] font-normal">
                {philosophyPillars[2].description}
              </p>
            </motion.div>

            {/* Step 4: Simplify (Left U-Turn Apex) */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.8 }}
              style={{ left: '14%', top: '69.23%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-sans font-medium shadow-sm"
            >
              4
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.85 }}
              style={{ left: '18.5%', top: '59.5%' }}
              className="absolute text-left w-[22%]"
            >
              <h3 className="text-xl font-serif-display font-semibold text-slate-950">
                {philosophyPillars[3].title}
              </h3>
              <div className="text-xs font-sans font-medium text-slate-500 mt-0.5 mb-2">
                {philosophyPillars[3].tagline}
              </div>
              <p className="text-sm font-sans text-slate-600 leading-[24px] font-normal">
                {philosophyPillars[3].description}
              </p>
            </motion.div>

            {/* End 6-Pointed Star Marker */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 1.0 }}
              style={{ left: '84.5%', top: '88.46%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-slate-950"
            >
              <SixPointStar className="w-6 h-6" />
            </motion.div>
          </div>

          {/* Mobile & Tablet Connected Path Layout (< lg) */}
          <div className="lg:hidden relative">
            {/* Start Badge */}
            <div className="flex items-center gap-4 pb-8 relative">
              <div className="relative z-10 w-10 h-10 flex items-center justify-center text-slate-950 shrink-0">
                <SixPointStar className="w-7 h-7" />
              </div>
              <span className="text-xs font-sans font-semibold uppercase tracking-widest text-slate-500">
                My Design Process
              </span>
              {/* Connector down to Step 1 */}
              <div className="absolute left-5 top-10 bottom-0 w-px bg-slate-950 -translate-x-1/2" />
            </div>

            <div className="space-y-0">
              {philosophyPillars.map((pillar, idx) => {
                const isLast = idx === philosophyPillars.length - 1;
                return (
                  <div key={pillar.title} className="relative flex items-start gap-5 pb-9 last:pb-2">
                    {/* Vertical Line */}
                    {!isLast && (
                      <div className="absolute left-5 top-10 bottom-0 w-px bg-slate-950 -translate-x-1/2" />
                    )}

                    {/* Numbered Dark Circle */}
                    <div className="relative z-10 w-10 h-10 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-sans font-medium shrink-0 shadow-xs">
                      {pillar.step}
                    </div>

                    {/* Text Content */}
                    <div className="pt-0.5 space-y-1">
                      <h3 className="text-xl font-serif-display font-semibold text-slate-950">
                        {pillar.title}
                      </h3>
                      <div className="text-xs font-sans font-medium text-slate-500">
                        {pillar.tagline}
                      </div>
                      <p className="text-sm font-sans text-slate-600 leading-[24px] font-normal pt-1">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
