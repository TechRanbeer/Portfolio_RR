import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  AlertCircle,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectImageFrame } from '../components/ui/ProjectImageFrame';

interface ProjectDetailProps {
  onOpenContact: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ onOpenContact }) => {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;
  const prevProject =
    projectIndex >= 0
      ? PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length]
      : undefined;
  const nextProject =
    projectIndex >= 0
      ? PROJECTS[(projectIndex + 1) % PROJECTS.length]
      : undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setLightboxOpen(false);
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen || !project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight' && project.images.length > 1) {
        setActiveImage((i) => (i + 1) % project.images.length);
      }
      if (e.key === 'ArrowLeft' && project.images.length > 1) {
        setActiveImage((i) => (i - 1 + project.images.length) % project.images.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, project]);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#f1f5f9]">
          Project not found
        </h1>
        <p className="mt-3 text-sm text-[#9aa5b4]">
          The requested project page does not exist.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white rounded-lg text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const currentMedia = project.images[activeImage] ?? {
    src: project.thumbnail,
    alt: project.thumbnailAlt,
    caption: '',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-[#9aa5b4] hover:text-[#f1f5f9] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      {/* Header */}
      <header className="max-w-4xl mb-10 sm:mb-12">
        <p className="text-xs sm:text-sm text-[#9aa5b4] mb-3">
          {project.category} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> {project.year} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> {project.role}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f1f5f9] leading-[1.08]">
          {project.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#cbd5e1] leading-relaxed max-w-3xl">
          {project.summary}
        </p>
        {project.outcomeLine && (
          <p className="mt-4 text-sm font-medium text-[#ef4444]">
            {project.outcomeLine}
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-12">
          {/* Media Gallery */}
          <div>
            {currentMedia.src ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group relative block w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#232933] bg-[#111419] text-left"
                aria-label="Open full-size image viewer"
              >
                <ProjectImageFrame
                  src={currentMedia.src}
                  alt={currentMedia.alt}
                  fallbackTitle={project.title}
                  category={project.category}
                  projectId={project.id}
                  loading="eager"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/70 text-white text-xs font-medium backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Inspect
                </span>
              </button>
            ) : (
              <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#232933] bg-[#111419]">
                <ProjectImageFrame
                  src=""
                  alt={currentMedia.alt}
                  fallbackTitle={project.title}
                  category={project.category}
                  projectId={project.id}
                />
              </div>
            )}
            {currentMedia.caption && (
              <p className="mt-3 text-xs text-[#6e7a8a] leading-relaxed">
                {currentMedia.caption}
              </p>
            )}

            {project.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {project.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`w-28 sm:w-32 aspect-[16/10] shrink-0 rounded-lg overflow-hidden border transition-colors ${
                      activeImage === idx
                        ? 'border-[#ef4444]'
                        : 'border-[#232933] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Objective */}
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#f1f5f9]">
              Objective
            </h2>
            <p className="text-[15px] text-[#cbd5e1] leading-relaxed max-w-[70ch]">
              {project.objective}
            </p>
          </section>

          {/* Pipeline / Architecture Flow */}
          {project.pipeline && (
            <section className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#f1f5f9]">
                {project.pipeline.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {project.pipeline.steps.map((step, idx) => (
                  <div
                    key={step.label}
                    className="relative p-4 rounded-xl bg-[#111419] border border-[#232933] flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#ef4444] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {idx < project.pipeline!.steps.length - 1 && (
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#6e7a8a] hidden lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#f1f5f9]">
                        {step.label}
                      </h3>
                      {step.detail && (
                        <p className="text-xs text-[#9aa5b4] mt-1 leading-snug">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Technical Sections */}
          <div className="space-y-10 divide-y divide-[#232933]">
            {project.sections.map((section) => (
              <section key={section.heading} className="pt-10 first:pt-0 space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#f1f5f9]">
                  {section.heading}
                </h2>
                <p className="text-[15px] text-[#cbd5e1] leading-relaxed max-w-[72ch]">
                  {section.body}
                </p>

                {section.equationLines && section.equationLines.length > 0 && (
                  <div className="p-4 sm:p-5 rounded-xl bg-[#111419] border border-[#232933] font-mono text-sm sm:text-base text-[#f1f5f9] space-y-1.5 overflow-x-auto">
                    {section.equationLines.map((eq) => (
                      <div key={eq}>{eq}</div>
                    ))}
                  </div>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#cbd5e1] leading-relaxed max-w-[72ch]">
                    {section.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#ef4444] shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="p-5 rounded-xl bg-[#171b22] border border-[#323a47] space-y-2 max-w-[72ch]">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#f87171]">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {section.callout.label}
                    </p>
                    <p className="text-sm text-[#cbd5e1] leading-relaxed">
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Limitations & Scope */}
          <section className="p-6 rounded-2xl bg-[#111419] border border-[#232933] space-y-3">
            <h2 className="font-display text-lg font-bold text-[#f1f5f9]">
              Scope &amp; Documented Limitations
            </h2>
            <ul className="space-y-2 text-sm text-[#9aa5b4] leading-relaxed">
              {project.limitations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#6e7a8a] shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky Sidebar Specs */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="p-6 rounded-2xl bg-[#111419] border border-[#232933] space-y-6">
            <div>
              <h2 className="font-display text-base font-bold text-[#f1f5f9] mb-4">
                Key Specifications
              </h2>
              <dl className="divide-y divide-[#232933] text-sm">
                {project.specs.map((row) => (
                  <div
                    key={row.label}
                    className="py-2.5 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-[#9aa5b4] shrink-0">{row.label}</dt>
                    <dd className="font-mono text-xs sm:text-[13px] text-[#f1f5f9] text-right tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-4 border-t border-[#232933]">
              <h3 className="text-xs font-semibold text-[#e2e8f0] mb-2">
                Tools &amp; Technologies
              </h3>
              <p className="text-xs text-[#9aa5b4] leading-6">
                {project.tools.join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="w-full py-3 px-4 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white rounded-lg text-sm font-semibold transition-colors min-h-[44px]"
            >
              Discuss this project
            </button>
          </div>
        </aside>
      </div>

      {/* Previous / Next Navigation */}
      {(prevProject || nextProject) && (
        <nav
          aria-label="Adjacent projects"
          className="mt-16 pt-8 border-t border-[#232933] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevProject && (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group p-5 rounded-xl border border-[#232933] hover:border-[#323a47] bg-[#111419] transition-colors flex items-center gap-4"
            >
              <ChevronLeft className="w-5 h-5 text-[#6e7a8a] group-hover:text-[#ef4444] shrink-0" />
              <div className="min-w-0">
                <span className="block text-xs text-[#6e7a8a]">Previous</span>
                <span className="block font-display font-semibold text-[#f1f5f9] group-hover:text-[#ef4444] truncate">
                  {prevProject.shortTitle}
                </span>
              </div>
            </Link>
          )}
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group p-5 rounded-xl border border-[#232933] hover:border-[#323a47] bg-[#111419] transition-colors flex items-center justify-end text-right gap-4"
            >
              <div className="min-w-0">
                <span className="block text-xs text-[#6e7a8a]">Next</span>
                <span className="block font-display font-semibold text-[#f1f5f9] group-hover:text-[#ef4444] truncate">
                  {nextProject.shortTitle}
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#6e7a8a] group-hover:text-[#ef4444] shrink-0" />
            </Link>
          )}
        </nav>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Full-size image viewer"
            className="fixed inset-0 z-[110] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <div className="w-full max-w-6xl flex items-center justify-between gap-4 mb-4">
              <div className="min-w-0">
                <p className="font-display font-semibold text-white truncate">
                  {project.title}
                </p>
                <p className="text-xs text-[#9aa5b4]">
                  {project.category} <span aria-hidden="true" className="mx-1.5">·</span> {project.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image viewer"
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-w-6xl flex-1 min-h-0 flex items-center justify-center">
              <img
                src={currentMedia.src}
                alt={currentMedia.alt}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain rounded-lg"
              />
              {project.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage(
                        (i) => (i - 1 + project.images.length) % project.images.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage((i) => (i + 1) % project.images.length)
                    }
                    aria-label="Next image"
                    className="absolute right-2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {currentMedia.caption && (
              <p className="mt-4 max-w-3xl text-center text-xs sm:text-sm text-[#9aa5b4]">
                {currentMedia.caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
