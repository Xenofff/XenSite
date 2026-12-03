import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import type { Lang } from '../data/profile';
import { projects } from '../data/projects';
import { Sidebar } from '../components/Sidebar';

interface HomePageProps {
  lang: Lang;
}

export function HomePage({ lang }: HomePageProps) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start">
      <Sidebar lang={lang} />

      <main className="min-w-0 flex-1">
        <div className="mb-4 flex items-center justify-between rounded-xl border border-[#2d2d2d] bg-[#1b1b1b] px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#e4e4e7]">
            <FolderGit2 className="h-4 w-4 text-[#2bad72]" />
            <span>{lang === 'ru' ? 'Проекты' : 'Projects'}</span>
          </div>
          <span className="rounded-md bg-[#212121] px-2 py-0.5 text-xs font-medium text-[#a1a1aa]">
            {projects.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
            >
              <Link
                to={`/project/${project.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#2d2d2d] bg-[#1b1b1b] p-4 transition-all duration-200 hover:scale-[1.015] hover:border-[#228e5d]/60 hover:bg-[#212121]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-[#e4e4e7] transition-colors group-hover:text-[#2bad72]">
                        {project.title}
                      </h3>
                      {project.status === 'wip' && (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-400 ring-1 ring-amber-500/30">
                          WIP
                        </span>
                      )}
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717a] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2bad72]" />
                  </div>

                  <p className="mt-1.5 text-sm text-[#a1a1aa]">
                    {project.shortDesc[lang]}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#262626] px-2 py-0.5 text-[11px] font-medium text-[#a1a1aa]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
