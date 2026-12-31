import React, { useState, useEffect } from 'react';
import { Language } from '../../types';
import { REPAIR_COURSES, RepairCourse } from '../../data/learningData';
import {
  GraduationCap,
  Clock,
  Wrench,
  ExternalLink,
  Save,
  CheckCircle2,
  Bookmark,
  BookOpen,
} from 'lucide-react';

interface CoursesListProps {
  lang: Language;
}

const STORAGE_KEY = 'fixbench_saved_courses_v1';

export const CoursesList: React.FC<CoursesListProps> = ({ lang }) => {
  const isMl = lang === 'ml';

  // Local storage for custom user links/notes per course
  const [userNotes, setUserNotes] = useState<Record<string, { notes: string; link: string }>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.notes) setUserNotes(parsed.notes);
        if (parsed.bookmarks) setBookmarkedIds(parsed.bookmarks);
      }
    } catch (e) {
      console.error('Failed to load courses notes from localStorage', e);
    }
  }, []);

  const handleSaveNotes = (courseId: string) => {
    const data = {
      notes: userNotes,
      bookmarks: bookmarkedIds,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setSavedSuccessMsg(courseId);
      setTimeout(() => setSavedSuccessMsg(null), 2500);
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  };

  const toggleBookmark = (courseId: string) => {
    const next = bookmarkedIds.includes(courseId)
      ? bookmarkedIds.filter((id) => id !== courseId)
      : [...bookmarkedIds, courseId];
    setBookmarkedIds(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes: userNotes, bookmarks: next }));
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex items-center gap-3">
          <span className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/40 text-blue-400">
            <GraduationCap className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {isMl ? 'മൊബൈൽ റിപ്പയറിംഗ് കോഴ്സുകൾ & ട്രെയിനിംഗ്' : 'Mobile Repairing Training & Curricula'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isMl
                ? 'L3/L4 ചിപ്‌ലെവൽ, eMMC/UFS ബോക്സ് പ്രോഗ്രാമിംഗ്, സിപിയു റീബോളിംഗ് കോഴ്സുകൾ & വ്യക്തിഗത കുറിപ്പുകൾ'
                : 'Chiplevel hardware, eMMC/UFS box programming, CPU/RAM double-decker reballing, and custom course study bookmarks'}
            </p>
          </div>
        </div>
      </div>

      {/* Courses Cards */}
      <div className="space-y-5">
        {REPAIR_COURSES.map((course) => {
          const isBookmarked = bookmarkedIds.includes(course.id);
          const currentData = userNotes[course.id] || { notes: '', link: '' };

          return (
            <div
              key={course.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4 hover:border-slate-700 transition"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 border border-blue-800 text-blue-300 font-bold uppercase">
                      {course.level}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-400 font-medium">
                      {course.mode}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">
                    {isMl ? course.titleMl : course.titleEn}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-300 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{course.duration}</span>
                  </div>

                  <button
                    onClick={() => toggleBookmark(course.id)}
                    className={`p-1.5 rounded-lg border transition ${
                      isBookmarked
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-950 text-slate-500 hover:text-white border-slate-800'
                    }`}
                    title="Bookmark course"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Curriculum Points */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  {isMl ? 'കോഴ്സ് സിലബസ് & പ്രധാന വിഷയങ്ങൾ:' : 'Comprehensive Syllabus & Practical Lab Topics:'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(isMl ? course.curriculumMl : course.curriculumEn).map((item, i) => (
                    <div
                      key={i}
                      className="p-2 rounded-lg bg-slate-950 border border-slate-800/80 text-xs text-slate-200 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Equipment */}
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
                <strong className="text-cyan-400 block mb-0.5">
                  {isMl ? 'ആവശ്യമായ ബെഞ്ച് ടൂളുകൾ:' : 'Recommended Lab Hardware & Equipment:'}
                </strong>
                <p>{isMl ? course.recommendedToolsMl : course.recommendedToolsEn}</p>
              </div>

              {/* User Notes & Institute Link (LocalStorage Saved) */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">
                    {isMl ? 'നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന ഇൻസ്റ്റിറ്റ്യൂട്ട് വിവരങ്ങളും കുറിപ്പുകളും:' : 'Institute Contact / Personal Study Notes (Saved Offline):'}
                  </span>
                  <button
                    onClick={() => handleSaveNotes(course.id)}
                    className="flex items-center gap-1 px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow transition"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{savedSuccessMsg === course.id ? (isMl ? 'സേവ് ചെയ്തു!' : 'Saved!') : (isMl ? 'സേവ് ചെയ്യുക' : 'Save Notes')}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="sm:col-span-1">
                    <label className="text-[10px] text-slate-400 block uppercase font-bold mb-1">
                      {isMl ? 'ഇൻസ്റ്റിറ്റ്യൂട്ട് വെബ്സൈറ്റ് / ഫോൺ:' : 'Institute Website or Phone:'}
                    </label>
                    <input
                      type="text"
                      value={currentData.link}
                      onChange={(e) =>
                        setUserNotes((prev) => ({
                          ...prev,
                          [course.id]: { ...currentData, link: e.target.value },
                        }))
                      }
                      placeholder="e.g. Penta Training Kochi / +91 98..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-slate-400 block uppercase font-bold mb-1">
                      {isMl ? 'വ്യക്തിഗത കുറിപ്പുകൾ:' : 'Personal Notes / Admission Details:'}
                    </label>
                    <input
                      type="text"
                      value={currentData.notes}
                      onChange={(e) =>
                        setUserNotes((prev) => ({
                          ...prev,
                          [course.id]: { ...currentData, notes: e.target.value },
                        }))
                      }
                      placeholder={isMl ? 'ഫീസ്, ക്ലാസ് സമയം, ബാച്ച് തീയതികൾ...' : 'Fees, batch timing, syllabus notes...'}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
