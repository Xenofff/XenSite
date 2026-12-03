import { Link } from 'react-router-dom';
import { Terminal, Globe } from 'lucide-react';
import type { Lang } from '../data/profile';

interface HeaderProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export function Header({ lang, setLang }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#2d2d2d] bg-[#1b1b1b]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-[#e4e4e7] transition-colors hover:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#228e5d]/15 text-[#2bad72] ring-1 ring-[#228e5d]/30">
            <Terminal className="h-4 w-4" />
          </span>
          <span>
            xenoff<span className="text-[#2bad72]">.</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="text-sm font-medium text-[#a1a1aa] transition-colors hover:text-[#2bad72]"
          >
            {lang === 'ru' ? 'Проекты' : 'Projects'}
          </Link>

          <button
            onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
            className="flex items-center gap-1.5 rounded-lg border border-[#2d2d2d] bg-[#212121] px-2.5 py-1.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#228e5d]/50 hover:bg-[#262626]"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#2bad72]" />
            <span>{lang === 'ru' ? 'RU' : 'EN'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
