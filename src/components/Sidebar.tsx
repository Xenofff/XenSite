import { MapPin, GraduationCap, Code2, Send, Calendar } from 'lucide-react';
import type { Lang } from '../data/profile';
import { profile } from '../data/profile';

interface SidebarProps {
  lang: Lang;
}

export function Sidebar({ lang }: SidebarProps) {
  return (
    <aside className="w-full lg:sticky lg:top-20 lg:w-80 lg:shrink-0">
      <div className="rounded-xl border border-[#2d2d2d] bg-[#1b1b1b] p-5 shadow-lg">
        {/* Avatar & Name */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={profile.avatar}
              alt={profile.nickname}
              className="h-16 w-16 rounded-xl border border-[#2d2d2d] object-cover"
            />
            <span
              className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#1b1b1b] bg-[#2bad72]"
              title={profile.status[lang]}
            />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e4e4e7]">{profile.name[lang]}</h1>
            <p className="text-xs font-medium text-[#2bad72]">@{profile.nickname}</p>
            <p className="mt-0.5 text-xs text-[#a1a1aa]">{profile.role[lang]}</p>
          </div>
        </div>

        {/* Status badge */}
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#228e5d]/15 px-2.5 py-1 text-xs font-medium text-[#2bad72] ring-1 ring-[#228e5d]/30">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2bad72]" />
          {profile.status[lang]}
        </div>

        {/* Bio */}
        <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{profile.bio[lang]}</p>

        {/* Meta: City & Age */}
        <div className="mt-4 flex flex-wrap gap-3 border-t border-[#2d2d2d] pt-4 text-xs text-[#a1a1aa]">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#71717a]" />
            <span>{profile.city[lang]}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#71717a]" />
            <span>{profile.age[lang]}</span>
          </div>
        </div>

        {/* Education */}
        <div className="mt-4 border-t border-[#2d2d2d] pt-4">
          <h2 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#71717a]">
            <GraduationCap className="h-3.5 w-3.5 text-[#2bad72]" />
            {lang === 'ru' ? 'Образование' : 'Education'}
          </h2>
          <div className="space-y-2.5">
            {profile.education.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-transparent bg-[#212121] p-2.5 text-xs transition-all duration-200 hover:scale-[1.02] hover:border-[#228e5d]/50 hover:bg-[#252525]"
              >
                <div className="flex items-center justify-between font-medium text-[#e4e4e7]">
                  <span>{edu.school[lang]}</span>
                  <span className="text-[#2bad72]">{edu.year}</span>
                </div>
                <div className="mt-0.5 text-[#a1a1aa]">
                  {edu.degree[lang]} • {edu.field[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stack */}
        <div className="mt-4 border-t border-[#2d2d2d] pt-4">
          <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#71717a]">
            {lang === 'ru' ? 'Стек технологий' : 'Tech Stack'}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {profile.stack.map((tech) => (
              <span
                key={tech}
                className="cursor-default rounded-md border border-[#2d2d2d] bg-[#212121] px-2 py-1 text-xs font-medium text-[#e4e4e7] transition-all duration-150 hover:scale-105 hover:border-[#228e5d]/60 hover:text-[#2bad72]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#2d2d2d] pt-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-[#2d2d2d] bg-[#212121] px-3 py-2 text-xs font-semibold text-[#e4e4e7] transition-all duration-200 hover:scale-[1.03] hover:border-[#3f3f46] hover:bg-[#262626] active:scale-[0.98]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Code2 className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.telegramBot}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#228e5d] px-3 py-2 text-xs font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#2bad72] active:scale-[0.98]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Send className="h-4 w-4" />
            Telegram
          </a>
        </div>
      </div>
    </aside>
  );
}
