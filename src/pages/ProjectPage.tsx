import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Code2, Smartphone, CheckCircle2, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import type { Lang } from '../data/profile';
import { projects } from '../data/projects';

interface ProjectPageProps {
  lang: Lang;
}

export function ProjectPage({ lang }: ProjectPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState<{ src: string; caption: string } | null>(null);
  const [zoom, setZoom] = useState(1);

  const openImage = (src: string, caption: string) => {
    setZoom(1);
    setActiveImage({ src, caption });
  };

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#e4e4e7]">
          {lang === 'ru' ? 'Проект не найден' : 'Project not found'}
        </h1>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#228e5d] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2bad72]"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === 'ru' ? 'На главную' : 'Back to home'}
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-4xl px-4 py-6 sm:px-6"
    >
      <Link
        to="/"
        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#a1a1aa] transition-colors hover:text-[#2bad72]"
      >
        <ArrowLeft className="h-4 w-4" />
        {lang === 'ru' ? 'Все проекты' : 'All projects'}
      </Link>

      <div className="rounded-xl border border-[#2d2d2d] bg-[#1b1b1b] p-6 shadow-lg sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#e4e4e7] sm:text-3xl">
              {project.title}
            </h1>
            {project.status === 'wip' && (
              <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-400 ring-1 ring-amber-500/30">
                {lang === 'ru' ? 'В разработке' : 'In Progress'}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2d2d2d] bg-[#212121] px-3.5 py-2 text-xs font-semibold text-[#e4e4e7] transition-colors hover:border-[#3f3f46] hover:bg-[#262626]"
              >
                <Code2 className="h-4 w-4" />
                GitHub
              </a>
            )}
            {project.links.rustore && (
              <a
                href={project.links.rustore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2d2d2d] bg-[#212121] px-3.5 py-2 text-xs font-semibold text-[#e4e4e7] transition-colors hover:border-[#3f3f46] hover:bg-[#262626]"
              >
                <Smartphone className="h-4 w-4 text-[#2bad72]" />
                RuStore
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#228e5d] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2bad72]"
              >
                <ExternalLink className="h-4 w-4" />
                {lang === 'ru' ? 'Открыть проект' : 'Live Demo'}
              </a>
            )}
          </div>
        </div>

        <p className="mt-4 text-base leading-relaxed text-[#a1a1aa]">
          {project.fullDesc[lang]}
        </p>

        <div className="mt-6 border-t border-[#2d2d2d] pt-6">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#71717a]">
            {lang === 'ru' ? 'Ключевые особенности' : 'Key Features'}
          </h2>
          <ul className="space-y-2">
            {project.features[lang].map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#e4e4e7]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2bad72]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-[#2d2d2d] pt-6">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#71717a]">
            {lang === 'ru' ? 'Стек технологий' : 'Tech Stack'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#2d2d2d] bg-[#212121] px-2.5 py-1 text-xs font-medium text-[#e4e4e7]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mt-6 border-t border-[#2d2d2d] pt-6">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#71717a]">
              {lang === 'ru' ? 'Скриншоты' : 'Screenshots'}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => openImage(shot.src, shot.caption[lang])}
                  className="group overflow-hidden rounded-lg border border-[#2d2d2d] bg-[#141414] text-left transition-colors hover:border-[#228e5d]/60"
                >
                  <div className="aspect-video w-full overflow-hidden bg-[#141414]">
                    <img
                      src={shot.src}
                      alt={shot.caption[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="border-t border-[#2d2d2d] bg-[#212121] px-3 py-2 text-xs text-[#a1a1aa] group-hover:text-[#e4e4e7]">
                    {shot.caption[lang]}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[92vw] flex-col overflow-hidden rounded-xl border border-[#2d2d2d] bg-[#1b1b1b] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar with zoom controls */}
            <div className="flex items-center justify-between border-b border-[#2d2d2d] bg-[#1b1b1b] px-4 py-2.5">
              <span className="truncate pr-4 text-sm font-medium text-[#e4e4e7]">
                {activeImage.caption}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}
                  className="rounded-lg border border-[#2d2d2d] bg-[#212121] p-1.5 text-[#e4e4e7] transition-colors hover:border-[#228e5d]/60 hover:text-[#2bad72]"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[3.2rem] text-center text-xs font-medium text-[#a1a1aa]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
                  className="rounded-lg border border-[#2d2d2d] bg-[#212121] p-1.5 text-[#e4e4e7] transition-colors hover:border-[#228e5d]/60 hover:text-[#2bad72]"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="rounded-lg border border-[#2d2d2d] bg-[#212121] p-1.5 text-[#e4e4e7] transition-colors hover:border-[#228e5d]/60 hover:text-[#2bad72]"
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  className="ml-2 rounded-lg bg-[#212121] p-1.5 text-[#e4e4e7] transition-colors hover:bg-[#228e5d] hover:text-white"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable & zoomable image container */}
            <div className="flex-1 overflow-auto bg-[#141414] p-2 sm:p-4">
              <div className="flex min-h-full items-center justify-center">
                <img
                  src={activeImage.src}
                  alt={activeImage.caption}
                  onClick={() => setZoom((z) => (z === 1 ? 1.75 : 1))}
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                  className="max-h-[78vh] w-auto cursor-zoom-in object-contain transition-transform duration-200"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
