import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import type { Lang } from './data/profile';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('xenoff_lang');
    return saved === 'en' ? 'en' : 'ru';
  });

  useEffect(() => {
    localStorage.setItem('xenoff_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#141414] text-[#e4e4e7]">
        <Header lang={lang} setLang={setLang} />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage lang={lang} />} />
            <Route path="/project/:slug" element={<ProjectPage lang={lang} />} />
            <Route path="*" element={<HomePage lang={lang} />} />
          </Routes>
        </div>
        <Footer lang={lang} />
      </div>
    </BrowserRouter>
  );
}

export default App;
