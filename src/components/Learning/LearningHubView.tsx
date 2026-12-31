import React, { useState } from 'react';
import { Language } from '../../types';
import { translations } from '../../i18n/translations';
import { EBookReader } from './EBookReader';
import { ConverterCalc } from './ConverterCalc';
import { StorageGuide } from './StorageGuide';
import { SchematicDictionary } from './SchematicDictionary';
import { CoursesList } from './CoursesList';
import {
  BookOpen,
  Calculator,
  HardDrive,
  BookA,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface LearningHubViewProps {
  lang: Language;
}

export type LearningSubTab = 'ebook' | 'calculators' | 'storage' | 'dictionary' | 'courses';

export const LearningHubView: React.FC<LearningHubViewProps> = ({ lang }) => {
  const t = translations[lang];
  const isMl = lang === 'ml';

  const [activeSubTab, setActiveSubTab] = useState<LearningSubTab>('ebook');

  const subTabs = [
    {
      id: 'ebook' as const,
      labelEn: 'Pocket eBook',
      labelMl: 'പോക്കറ്റ് ഇ-ബുക്ക്',
      icon: BookOpen,
      color: 'text-cyan-400',
    },
    {
      id: 'calculators' as const,
      labelEn: "Ohm's & Converters",
      labelMl: 'ഓംസ് & കാൽക്കുലേറ്ററുകൾ',
      icon: Calculator,
      color: 'text-amber-400',
    },
    {
      id: 'storage' as const,
      labelEn: 'eMMC & UFS Matrix',
      labelMl: 'eMMC & UFS മെമ്മറി',
      icon: HardDrive,
      color: 'text-purple-400',
    },
    {
      id: 'dictionary' as const,
      labelEn: 'Schematic Dictionary',
      labelMl: 'സ്കീമാറ്റിക് നിഘണ്ടു',
      icon: BookA,
      color: 'text-emerald-400',
    },
    {
      id: 'courses' as const,
      labelEn: 'Courses Directory',
      labelMl: 'കോഴ്സുകൾ & ട്രെയിനിംഗ്',
      icon: GraduationCap,
      color: 'text-blue-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Learning Hub Navigation Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 shadow-md">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? tab.color : 'text-slate-500'}`} />
                <span>{isMl ? tab.labelMl : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Active Sub-Module View */}
      {activeSubTab === 'ebook' && <EBookReader lang={lang} />}
      {activeSubTab === 'calculators' && <ConverterCalc lang={lang} />}
      {activeSubTab === 'storage' && <StorageGuide lang={lang} />}
      {activeSubTab === 'dictionary' && <SchematicDictionary lang={lang} />}
      {activeSubTab === 'courses' && <CoursesList lang={lang} />}
    </div>
  );
};
