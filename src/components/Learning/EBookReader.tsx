import React, { useState, useEffect } from 'react';
import { Language } from '../../types';
import { EBOOK_CHAPTERS, EBookChapter } from '../../data/ebookContentData';
import {
  BookOpen,
  List,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  X,
  Type,
  Clock,
  Sparkles,
} from 'lucide-react';

interface EBookReaderProps {
  lang: Language;
}

const EBOOK_STORAGE_KEY = 'fixbench_ebook_progress_v1';

export const EBookReader: React.FC<EBookReaderProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  const [currentChapterId, setCurrentChapterId] = useState<number>(1);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [bookmarkedChapters, setBookmarkedChapters] = useState<number[]>([]);
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);

  // Load progress from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(EBOOK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.currentChapterId) setCurrentChapterId(parsed.currentChapterId);
        if (parsed.fontSize) setFontSize(parsed.fontSize);
        if (parsed.bookmarks) setBookmarkedChapters(parsed.bookmarks);
        if (parsed.completed) setCompletedChapters(parsed.completed);
      }
    } catch (e) {
      console.error('Failed to load eBook progress from localStorage', e);
    }
  }, []);

  // Save progress helper
  const persistProgress = (
    chapId: number,
    size: 'sm' | 'base' | 'lg' | 'xl',
    bookmarks: number[],
    completed: number[]
  ) => {
    try {
      localStorage.setItem(
        EBOOK_STORAGE_KEY,
        JSON.stringify({
          currentChapterId: chapId,
          fontSize: size,
          bookmarks,
          completed,
        })
      );
    } catch (e) {
      console.error('Failed to save eBook progress', e);
    }
  };

  const handleSelectChapter = (id: number) => {
    setCurrentChapterId(id);
    setIsDrawerOpen(false);
    persistProgress(id, fontSize, bookmarkedChapters, completedChapters);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = () => {
    const next = bookmarkedChapters.includes(currentChapterId)
      ? bookmarkedChapters.filter((id) => id !== currentChapterId)
      : [...bookmarkedChapters, currentChapterId];
    setBookmarkedChapters(next);
    persistProgress(currentChapterId, fontSize, next, completedChapters);
  };

  const handleToggleComplete = () => {
    const next = completedChapters.includes(currentChapterId)
      ? completedChapters.filter((id) => id !== currentChapterId)
      : [...completedChapters, currentChapterId];
    setCompletedChapters(next);
    persistProgress(currentChapterId, fontSize, bookmarkedChapters, next);
  };

  const handleChangeFontSize = (delta: -1 | 1) => {
    const sizes: ('sm' | 'base' | 'lg' | 'xl')[] = ['sm', 'base', 'lg', 'xl'];
    const curIdx = sizes.indexOf(fontSize);
    const nextIdx = Math.max(0, Math.min(sizes.length - 1, curIdx + delta));
    const nextSize = sizes[nextIdx];
    setFontSize(nextSize);
    persistProgress(currentChapterId, nextSize, bookmarkedChapters, completedChapters);
  };

  const currentChapter = EBOOK_CHAPTERS.find((c) => c.id === currentChapterId) || EBOOK_CHAPTERS[0];
  const isBookmarked = bookmarkedChapters.includes(currentChapterId);
  const isCompleted = completedChapters.includes(currentChapterId);
  const totalChapters = EBOOK_CHAPTERS.length;
  const progressPercent = Math.round((completedChapters.length / totalChapters) * 100);

  // Font size class mapping
  const textSizeClass = {
    sm: 'text-xs leading-relaxed',
    base: 'text-sm leading-relaxed',
    lg: 'text-base leading-loose',
    xl: 'text-lg leading-loose',
  }[fontSize];

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Sticky Reader Toolbar */}
      <div className="sticky top-20 z-30 bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-xl p-3 shadow-xl">
        <div className="flex items-center justify-between gap-3">
          {/* Table of Contents Drawer Button */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition"
          >
            <List className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">{isMl ? 'അധ്യായങ്ങൾ (TOC)' : 'Chapters (TOC)'}</span>
            <span className="font-mono text-cyan-400">#{currentChapterId}</span>
          </button>

          {/* Center Progress Meter */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-center">
              <span className="text-[10px] text-slate-400 font-mono">
                {isMl ? `അധ്യായം ${currentChapterId} / ${totalChapters}` : `Chapter ${currentChapterId} of ${totalChapters}`}
              </span>
              <div className="w-28 h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mt-0.5">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 hidden sm:inline">
              {progressPercent}%
            </span>
          </div>

          {/* Right Action Controls: Font Size, Bookmark, Complete */}
          <div className="flex items-center gap-1.5">
            {/* Font scale buttons */}
            <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 p-0.5">
              <button
                onClick={() => handleChangeFontSize(-1)}
                className="px-2 py-1 text-slate-400 hover:text-white text-xs font-mono font-bold transition"
                title="Decrease Font Size"
              >
                A-
              </button>
              <button
                onClick={() => handleChangeFontSize(1)}
                className="px-2 py-1 text-slate-400 hover:text-white text-xs font-mono font-bold transition"
                title="Increase Font Size"
              >
                A+
              </button>
            </div>

            {/* Bookmark button */}
            <button
              onClick={handleToggleBookmark}
              className={`p-2 rounded-lg border transition ${
                isBookmarked
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                  : 'bg-slate-950 text-slate-400 hover:text-white border-slate-800'
              }`}
              title={isBookmarked ? 'Bookmarked' : 'Bookmark this chapter'}
            >
              <Bookmark className="w-4 h-4" />
            </button>

            {/* Mark completed */}
            <button
              onClick={handleToggleComplete}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                  : 'bg-slate-950 text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isCompleted ? (isMl ? 'പൂർത്തിയായി' : 'Completed') : (isMl ? 'മാർക്ക് ചെയ്യുക' : 'Mark Read')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Distraction-Free Reading Canvas */}
      <article className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
        {/* Chapter Title & Header */}
        <header className="border-b border-slate-800 pb-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono text-cyan-400 font-bold uppercase tracking-wider">
              FixBench Pocket Repair eBook · 100% Offline
            </span>
            <span className="flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              {currentChapter.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            {isMl ? currentChapter.titleMl : currentChapter.titleEn}
          </h1>
        </header>

        {/* Chapter Content Sections */}
        <div className="space-y-8">
          {currentChapter.sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-cyan-300 flex items-center gap-2">
                <span>{isMl ? sec.headingMl : sec.headingEn}</span>
              </h2>

              <p className={`text-slate-200 font-serif ${textSizeClass}`}>
                {isMl ? sec.contentMl : sec.contentEn}
              </p>

              {sec.benchTipEn && (
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-sans space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isMl ? 'പ്രത്യേക ബെഞ്ച് ടിപ്പ്:' : 'Microscope Bench Tip:'}</span>
                  </div>
                  <p className="leading-relaxed pl-5">
                    {isMl ? sec.benchTipMl : sec.benchTipEn}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Chapter Navigation Footer Buttons */}
        <footer className="pt-8 border-t border-slate-800 flex items-center justify-between gap-4 font-sans text-xs">
          <button
            onClick={() => handleSelectChapter(currentChapterId - 1)}
            disabled={currentChapterId <= 1}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{isMl ? 'മുൻപത്തെ അധ്യായം' : 'Previous Chapter'}</span>
          </button>

          <button
            onClick={() => handleSelectChapter(currentChapterId + 1)}
            disabled={currentChapterId >= totalChapters}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold shadow disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <span>{isMl ? 'അടുത്ത അധ്യായം' : 'Next Chapter'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </footer>
      </article>

      {/* Slide-over Table of Contents Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer Box */}
          <div className="relative w-full max-w-sm bg-slate-950 border-r border-slate-800 p-6 flex flex-col justify-between shadow-2xl z-10 animate-slideRight">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    {isMl ? 'അധ്യായങ്ങളുടെ സൂചിക' : 'Table of Contents'}
                  </h3>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Summary in Drawer */}
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">{isMl ? 'പൂർത്തിയായത്:' : 'Progress:'}</span>
                <span className="font-mono text-emerald-400 font-bold">
                  {completedChapters.length} / {totalChapters} ({progressPercent}%)
                </span>
              </div>

              {/* Chapters List */}
              <div className="space-y-2 max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
                {EBOOK_CHAPTERS.map((chap) => {
                  const isCurrent = chap.id === currentChapterId;
                  const isChapCompleted = completedChapters.includes(chap.id);
                  const isChapBookmarked = bookmarkedChapters.includes(chap.id);

                  return (
                    <button
                      key={chap.id}
                      onClick={() => handleSelectChapter(chap.id)}
                      className={`w-full text-left p-3 rounded-xl border transition flex items-start justify-between gap-2 ${
                        isCurrent
                          ? 'bg-cyan-500/15 border-cyan-500/50 text-white shadow-sm'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-850 hover:text-white'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono text-cyan-400 font-bold block">
                          CHAPTER {chap.id}
                        </span>
                        <h4 className="text-xs font-bold leading-snug">
                          {isMl ? chap.titleMl.split(':')[1] || chap.titleMl : chap.titleEn.split(':')[1] || chap.titleEn}
                        </h4>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 mt-1">
                        {isChapBookmarked && (
                          <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        )}
                        {isChapCompleted && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-500 font-mono text-center">
              FixBench Pocket eBook · Stored 100% Offline
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
