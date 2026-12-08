import React, { useRef } from 'react';
import { Project, PROJECTS_DATA } from '../data/portfolioData';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
  onOpenAssetGuide: () => void;
}

interface PolaroidConfig {
  id: string;
  rotation: string;
  stackTilt: number;
  tapeColor: string;
  handwrittenNote: string;
  liveUrl: string;
  category: string;
  artGraphic: React.ReactNode;
}

interface StackedProjectCardProps {
  project: Project;
  config: PolaroidConfig;
  index: number;
  total: number;
  cardRef: React.RefObject<HTMLDivElement | null>;
  nextCardRef?: React.RefObject<HTMLDivElement | null>;
  onSelectProject: (project: Project) => void;
}

const StackedProjectCard: React.FC<StackedProjectCardProps> = ({
  project,
  config,
  index,
  total,
  cardRef,
  nextCardRef,
  onSelectProject,
}) => {
  const isLast = index === total - 1;
  const stickyTopPx = 76 + index * 18;
  const nextStickyTopPx = 76 + (index + 1) * 18;

  const { scrollYProgress } = useScroll({
    target: isLast || !nextCardRef ? cardRef : nextCardRef,
    offset: ['start end', `start ${isLast ? stickyTopPx : nextStickyTopPx}px`],
  });

  const targetScale = isLast ? 1 : 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    isLast ? [1, 1] : [1, targetScale]
  );

  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    isLast ? [1.2, 0] : [0, config.stackTilt]
  );

  const veilOpacity = useTransform(
    scrollYProgress,
    [0.15, 1],
    isLast ? [0, 0] : [0, 0.07]
  );

  return (
    <div
      ref={cardRef}
      style={{
        top: `${stickyTopPx}px`,
        zIndex: 10 + index,
      }}
      className="sticky"
    >
      <motion.div
        style={{
          scale,
          rotate,
          transformOrigin: 'top center',
        }}
        onClick={() => {
          if (!project.caseStudyUrl) {
            onSelectProject(project);
          }
        }}
        className="relative group cursor-pointer bg-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.14)] hover:shadow-[0_28px_60px_-14px_rgba(15,23,42,0.2)] hover:border-slate-300/90 transition-shadow duration-300 ease-out will-change-transform"
      >
        {/* Subtle depth shading as the next lower Polaroid stacks over this one */}
        <motion.div
          style={{ opacity: veilOpacity }}
          aria-hidden="true"
          className="absolute inset-0 bg-slate-900 rounded-3xl pointer-events-none z-10"
        />

        {project.caseStudyUrl && (
          <a
            href={project.caseStudyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} case study in a new tab`}
            className="absolute inset-0 z-20 rounded-3xl"
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Column: Vintage Polaroid Photo Frame */}
          <div className="md:col-span-5 lg:col-span-5 max-w-[260px] sm:max-w-[320px] md:max-w-none mx-auto w-full">
            <div className={`transition-transform duration-300 ease-out ${config.rotation}`}>
              <div className="relative bg-white rounded-md p-3 pb-6 sm:p-4 sm:pb-8 border border-[#E5E5E5] shadow-lg group-hover:shadow-2xl transition-all duration-300">
                {/* Translucent washi tape at top */}
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 ${config.tapeColor} border rounded-xs shadow-2xs transform -rotate-1 pointer-events-none z-20 backdrop-blur-xs opacity-90`} />

                {/* Square Photo Viewport (1:1 Ratio) */}
                <div className="relative w-full aspect-square rounded-xs overflow-hidden border border-slate-200/70 shadow-inner group-hover:scale-[1.01] transition-transform duration-300">
                  {config.artGraphic}

                  {/* Camera snapshot overlay on hover */}
                  <div className="absolute inset-0 bg-slate-950/25 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[1px]">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs font-medium shadow-md flex items-center gap-1.5">
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Polaroid Chin with Caption */}
                <div className="pt-3 sm:pt-3.5 flex items-center justify-between px-1">
                  <span className="font-heading italic text-lg sm:text-2xl text-slate-800 tracking-wide select-none">
                    {config.handwrittenNote}
                  </span>
                  <span className="text-[10px] font-sans font-medium text-slate-400 uppercase tracking-wider">
                    No. 0{index + 1}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Notion Heading, Description, Tags & Links */}
          <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-center space-y-3.5 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-sans font-medium uppercase tracking-widest text-slate-500">
                {project.category} · {project.year}
              </span>

              <a
                href={config.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="relative z-30 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-black hover:underline underline-offset-2 transition-colors"
                title={`Visit ${project.title} live website`}
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            <h3 className="text-xl sm:text-3xl lg:text-[32px] font-serif-display font-medium text-slate-950 leading-snug tracking-tight group-hover:text-slate-700 transition-colors">
              {project.caseStudyTitle ?? project.title}
            </h3>

            <p
              style={{ lineHeight: '26px', fontWeight: 'normal' }}
              className="text-sm sm:text-base text-slate-600 leading-[26px] font-normal"
            >
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-0.5 sm:pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-normal font-sans text-slate-600 bg-slate-50/90 border border-slate-200/80 px-3 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-1 sm:pt-2 flex items-center gap-2 text-sm font-medium text-slate-900">
              <span className="underline underline-offset-4 decoration-slate-300 group-hover:decoration-slate-900 transition-colors">
                View Case Study on Notion
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 transition-all" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const featuredProjects = PROJECTS_DATA.slice(0, 3);
  const cardRef0 = useRef<HTMLDivElement>(null);
  const cardRef1 = useRef<HTMLDivElement>(null);
  const cardRef2 = useRef<HTMLDivElement>(null);
  const cardRefs = [cardRef0, cardRef1, cardRef2];

  const polaroidConfigs: PolaroidConfig[] = [
    {
      id: 'watobu',
      rotation: 'transform md:-rotate-2 hover:rotate-0',
      stackTilt: -1.6,
      tapeColor: 'bg-amber-100/80 border-amber-200/60',
      handwrittenNote: 'Watobu · 2025',
      liveUrl: 'https://watobu.com/',
      category: 'Product Design',
      artGraphic: (
        <img
          src="/assets/projects/Watobu.png"
          alt="Watobu - AI SaaS Feature Moodboarding for Product Teams"
          className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-500 ease-out"
          draggable={false}
        />
      ),
    },
    {
      id: 'nihongo-nepal',
      rotation: 'transform md:rotate-1 hover:rotate-0',
      stackTilt: 1.4,
      tapeColor: 'bg-rose-100/80 border-rose-200/60',
      handwrittenNote: 'Nihongo Nepal · 2026',
      liveUrl: 'https://nihongonepal.com/',
      category: 'Brand & Systems',
      artGraphic: (
        <img
          src="/assets/projects/Nihongo.png"
          alt="Nihongo Nepal - Japanese Learning Platform. Built for Nepal."
          className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-500 ease-out"
          draggable={false}
        />
      ),
    },
    {
      id: 'foundery-usa',
      rotation: 'transform md:rotate-2 hover:rotate-0',
      stackTilt: 0,
      tapeColor: 'bg-indigo-100/80 border-indigo-200/60',
      handwrittenNote: 'Foundery USA · 2026',
      liveUrl: 'https://founderyusa.com/',
      category: 'Creative Tech',
      artGraphic: (
        <img
          src="/assets/projects/Foundery USA.png"
          alt="Foundery USA - Launch, Operate and Comply with your U.S. Business"
          className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-500 ease-out"
          draggable={false}
        />
      ),
    },
  ];

  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-display font-medium text-slate-950 tracking-tight leading-tight">
           Things I've Designed
          </h2>
          <p 
            style={{ lineHeight: '28px', fontWeight: 'normal' }}
            className="mt-3 text-base sm:text-lg text-slate-600 leading-[28px] font-normal"
          >
           A collection of ideas, problems, and experiences I've had the chance to bring to life.
          </p>
        </div>

        {/* Sticky Polaroid Stacking Project Rows */}
        <div className="relative flex flex-col gap-14 sm:gap-20 lg:gap-28 pb-6">
          {featuredProjects.map((project, index) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              config={polaroidConfigs[index]}
              index={index}
              total={featuredProjects.length}
              cardRef={cardRefs[index]}
              nextCardRef={cardRefs[index + 1]}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>

        {/* Graphic & Marketing Design Editorial Frame */}
        <div className="mt-14 sm:mt-20 lg:mt-24 bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-slate-200/90 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-2xl space-y-3.5 sm:space-y-4">
            <h3 className="text-xl sm:text-3xl lg:text-[32px] font-serif-display font-medium text-slate-950 leading-snug tracking-tight">
              Beyond Product Design — Graphic &amp; Marketing Design
            </h3>
            <p
              style={{ lineHeight: '26px', fontWeight: 'normal' }}
              className="text-sm sm:text-base text-slate-600 leading-[26px] font-normal font-sans"
            >
              Alongside designing digital product experiences, I create visual content that helps businesses communicate their products, maintain brand consistency, and engage their audiences.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="https://pin.it/6jGEQRJjR"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-slate-950 hover:bg-slate-800 transition-all duration-200 shadow-xs hover:shadow-sm active:scale-98 whitespace-nowrap"
            >
              <span>Explore Graphic Design Gallery</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
