import type { Lang } from '../data/profile';
import { profile } from '../data/profile';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="mt-12 border-t border-[#2d2d2d] bg-[#1b1b1b] py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#71717a] sm:flex-row sm:px-6">
        <span>
          © {new Date().getFullYear()} {profile.nickname}.{' '}
          {lang === 'ru' ? 'Все права защищены.' : 'All rights reserved.'}
        </span>
        <span>React + Vite + Tailwind CSS</span>
      </div>
    </footer>
  );
}
