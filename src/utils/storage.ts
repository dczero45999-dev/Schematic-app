import { DeviceBoard, SparePart, JobSheet, DiagnosticFault, AppBackupData, DiodeStatus, Language, HardwareSolution } from '../types';
import { INITIAL_BOARDS, INITIAL_PARTS, INITIAL_FAULTS, INITIAL_JOBS } from '../data/seedData';
import { INITIAL_HARDWARE_SOLUTIONS } from '../data/hardwareSolutionsData';

const KEYS = {
  LANG: 'fixbench_lang',
  BOARDS: 'fixbench_boards_v1',
  PARTS: 'fixbench_parts_v1',
  JOBS: 'fixbench_jobs_v1',
  FAULTS: 'fixbench_faults_v1',
  SOLUTIONS: 'mst_hw_solutions_v2',
};

// Hardware Solutions
export function getHardwareSolutions(): HardwareSolution[] {
  try {
    const data = localStorage.getItem(KEYS.SOLUTIONS);
    if (data) {
      const parsed = JSON.parse(data) as HardwareSolution[];
      const existingIds = new Set(parsed.map((s) => s.id));
      const missing = INITIAL_HARDWARE_SOLUTIONS.filter((s) => !existingIds.has(s.id));
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        saveHardwareSolutions(merged);
        return merged;
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to load hardware solutions from localStorage', e);
  }
  saveHardwareSolutions(INITIAL_HARDWARE_SOLUTIONS);
  return INITIAL_HARDWARE_SOLUTIONS;
}

export function saveHardwareSolutions(solutions: HardwareSolution[]): void {
  try {
    localStorage.setItem(KEYS.SOLUTIONS, JSON.stringify(solutions));
  } catch (e) {
    console.error('Failed to save hardware solutions to localStorage', e);
  }
}


// Language
export function getSavedLanguage(): Language {
  try {
    const lang = localStorage.getItem(KEYS.LANG);
    if (lang === 'ml' || lang === 'en') return lang;
  } catch {
    // ignore
  }
  return 'en';
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(KEYS.LANG, lang);
  } catch {
    // ignore
  }
}

// Boards
export function getBoards(): DeviceBoard[] {
  try {
    const data = localStorage.getItem(KEYS.BOARDS);
    if (data) {
      const parsed = JSON.parse(data) as DeviceBoard[];
      const seenIds = new Set<string>();
      const seenModels = new Set<string>();
      const sanitized: DeviceBoard[] = [];
      let hadDuplicates = false;

      for (const b of parsed) {
        if (!b || !b.id) continue;
        const normModel = (b.model || '').toLowerCase().trim();
        // If we've already seen this exact model, skip duplicate
        if (normModel && seenModels.has(normModel)) {
          hadDuplicates = true;
          continue;
        }
        // If the ID was already seen, assign a guaranteed unique ID
        let safeId = b.id;
        if (seenIds.has(safeId)) {
          hadDuplicates = true;
          safeId = `${safeId}-${normModel.replace(/[^a-z0-9]/g, '') || Math.random().toString(36).slice(2, 6)}`;
        }
        seenIds.add(safeId);
        if (normModel) seenModels.add(normModel);
        sanitized.push({
          ...b,
          id: safeId,
        });
      }

      // Check if any initial boards are missing
      const missing = INITIAL_BOARDS.filter((b) => {
        const norm = b.model.toLowerCase().trim();
        return !seenModels.has(norm) && !seenIds.has(b.id);
      });

      const finalBoards = missing.length > 0 ? [...sanitized, ...missing] : sanitized;

      // Always write back if duplicates were found or missing boards were merged
      if (hadDuplicates || missing.length > 0 || finalBoards.length !== parsed.length) {
        saveBoards(finalBoards);
      }

      return finalBoards;
    }
  } catch (e) {
    console.error('Failed to load boards from localStorage', e);
  }
  // Initialize with seed data
  saveBoards(INITIAL_BOARDS);
  return INITIAL_BOARDS;
}

export function saveBoards(boards: DeviceBoard[]): void {
  try {
    localStorage.setItem(KEYS.BOARDS, JSON.stringify(boards));
  } catch (e) {
    console.error('Failed to save boards to localStorage', e);
  }
}

// Spare Parts
export function getSpareParts(): SparePart[] {
  try {
    const data = localStorage.getItem(KEYS.PARTS);
    if (data !== null) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Failed to load parts from localStorage', e);
  }
  saveSpareParts([]);
  return [];
}

export function saveSpareParts(parts: SparePart[]): void {
  try {
    localStorage.setItem(KEYS.PARTS, JSON.stringify(parts));
  } catch (e) {
    console.error('Failed to save parts to localStorage', e);
  }
}

// Job Sheets
export function getJobSheets(): JobSheet[] {
  try {
    const data = localStorage.getItem(KEYS.JOBS);
    if (data !== null) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Failed to load jobs from localStorage', e);
  }
  saveJobSheets([]);
  return [];
}

export function saveJobSheets(jobs: JobSheet[]): void {
  try {
    localStorage.setItem(KEYS.JOBS, JSON.stringify(jobs));
  } catch (e) {
    console.error('Failed to save jobs to localStorage', e);
  }
}

// Diagnostic Faults
export function getDiagnosticFaults(): DiagnosticFault[] {
  try {
    const data = localStorage.getItem(KEYS.FAULTS);
    if (data) {
      const parsed = JSON.parse(data) as DiagnosticFault[];
      const existingKeys = new Set(parsed.map((f) => f.key));
      const missing = INITIAL_FAULTS.filter((f) => !existingKeys.has(f.key));
      if (missing.length > 0 || !parsed[0]?.probableFaultyICEn) {
        // Update to comprehensive faults
        saveDiagnosticFaults(INITIAL_FAULTS);
        return INITIAL_FAULTS;
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to load faults from localStorage', e);
  }
  saveDiagnosticFaults(INITIAL_FAULTS);
  return INITIAL_FAULTS;
}

export function saveDiagnosticFaults(faults: DiagnosticFault[]): void {
  try {
    localStorage.setItem(KEYS.FAULTS, JSON.stringify(faults));
  } catch (e) {
    console.error('Failed to save faults to localStorage', e);
  }
}

// Calculate approximate local storage usage
export function getLocalStorageUsage(): { bytes: number; formatted: string; percentage: number } {
  let totalBytes = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        const val = localStorage.getItem(key) || '';
        totalBytes += (key.length + val.length) * 2; // UTF-16 characters
      }
    }
  } catch {
    // fallback
  }

  // 5MB typical browser quota = 5 * 1024 * 1024 bytes
  const quotaBytes = 5 * 1024 * 1024;
  const percentage = Math.min(100, Math.round((totalBytes / quotaBytes) * 100));

  let formatted = '';
  if (totalBytes < 1024) {
    formatted = `${totalBytes} B`;
  } else if (totalBytes < 1024 * 1024) {
    formatted = `${(totalBytes / 1024).toFixed(1)} KB`;
  } else {
    formatted = `${(totalBytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  return { bytes: totalBytes, formatted, percentage };
}

// Export JSON Backup
export function exportBackupJSON(): void {
  const backup: AppBackupData = {
    version: 1,
    timestamp: new Date().toISOString(),
    boards: getBoards(),
    parts: getSpareParts(),
    jobs: getJobSheets(),
    solutions: getHardwareSolutions(),
    customFaults: getDiagnosticFaults(),
  };

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `fixbench-backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Import JSON Backup
export function importBackupJSON(file: File): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content) as AppBackupData;

        if (!parsed.boards || !Array.isArray(parsed.boards)) {
          reject(new Error('Invalid backup format: missing boards'));
          return;
        }

        saveBoards(parsed.boards);
        if (parsed.parts && Array.isArray(parsed.parts)) {
          saveSpareParts(parsed.parts);
        }
        if (parsed.jobs && Array.isArray(parsed.jobs)) {
          saveJobSheets(parsed.jobs);
        }
        if (parsed.solutions && Array.isArray(parsed.solutions)) {
          saveHardwareSolutions(parsed.solutions);
        }
        if (parsed.customFaults && Array.isArray(parsed.customFaults)) {
          saveDiagnosticFaults(parsed.customFaults);
        }

        resolve(true);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsText(file);
  });
}

// Reset to initial factory data (restores all sample jobs, parts, and reference data)
export function resetFactoryData(): void {
  saveBoards(INITIAL_BOARDS);
  saveSpareParts(INITIAL_PARTS);
  saveJobSheets(INITIAL_JOBS);
  saveDiagnosticFaults(INITIAL_FAULTS);
  saveHardwareSolutions(INITIAL_HARDWARE_SOLUTIONS);
  try {
    localStorage.removeItem('mst_gr_models_worldwide_v1');
    localStorage.removeItem('mst_fault_solutions_v1');
    localStorage.removeItem('mst_universal_entries_v6');
    localStorage.removeItem('mst_universal_entries_v5');
    localStorage.removeItem('mst_universal_entries_v3');
    localStorage.removeItem('fixbench_universal_list');
    localStorage.removeItem('mst_universal_entries_v2');
    localStorage.removeItem('mst_ai_chat_history');
    localStorage.removeItem('mst_gr');
    localStorage.removeItem('keypad_phones_custom_v1');
    localStorage.removeItem('fixbench_courses_notes_v1');
    localStorage.removeItem('fixbench_ebook_progress_v1');
    localStorage.removeItem('fixbench_active_checklist');
    localStorage.setItem('fixbench_bench_cleared_v5', 'true');
  } catch {
    // ignore
  }
}

// Clear all bench data (completely clears technician repair tickets, parts inventory, and live multimeter readings)
export function clearAllData(): void {
  // Wipe all bench job sheets
  saveJobSheets([]);
  // Wipe all custom parts inventory
  saveSpareParts([]);

  // Reset reference boards to clean baseline with all live diode readings and pin notes cleared
  const cleanBoards = INITIAL_BOARDS.map((b) => ({
    ...b,
    connectors: b.connectors.map((c) => ({
      ...c,
      pins: c.pins.map((p) => ({
        ...p,
        measuredGR: undefined,
        notes: undefined,
      })),
    })),
  }));
  saveBoards(cleanBoards);
  saveDiagnosticFaults(INITIAL_FAULTS);
  saveHardwareSolutions(INITIAL_HARDWARE_SOLUTIONS);

  try {
    localStorage.removeItem('mst_gr_models_worldwide_v1');
    localStorage.removeItem('mst_fault_solutions_v1');
    localStorage.removeItem('mst_ai_chat_history');
    localStorage.removeItem('mst_gr');
    localStorage.removeItem('keypad_phones_custom_v1');
    localStorage.removeItem('fixbench_courses_notes_v1');
    localStorage.removeItem('fixbench_ebook_progress_v1');
    localStorage.removeItem('fixbench_active_checklist');
    localStorage.removeItem('mst_universal_entries_v6');
    localStorage.removeItem('mst_universal_entries_v5');
    localStorage.removeItem('mst_universal_entries_v3');
    localStorage.removeItem('fixbench_universal_list');
    localStorage.removeItem('mst_universal_entries_v2');
    localStorage.setItem('fixbench_bench_cleared_v5', 'true');
  } catch {
    // ignore
  }
}

/**
 * Diode-Mode Status Evaluation Helper
 * Red probe on GND, Black probe on Pin.
 * Expected: e.g. "0.450" or "OL" or "0.000"
 * Measured: e.g. "0.442" or "0.000" or "OL"
 */
export function evaluateDiodeReading(expectedStr: string, measuredStr?: string): {
  status: DiodeStatus;
  deviationPercent?: number;
  messageEn: string;
  messageMl: string;
} {
  const expUpper = (expectedStr || '').trim().toUpperCase();
  const measUpper = (measuredStr || '').trim().toUpperCase();

  if (!measUpper) {
    return {
      status: 'untested' as unknown as DiodeStatus,
      messageEn: 'Pending probe',
      messageMl: 'പരിശോധിച്ചിട്ടില്ല',
    };
  }

  // Handle expected GND (0.000)
  if (expUpper === '0.000' || expUpper === 'GND' || expUpper === '0') {
    if (measUpper === '0.000' || measUpper === '0' || measUpper === 'GND' || parseFloat(measUpper) <= 0.015) {
      return {
        status: 'gnd',
        messageEn: 'Normal Ground (0.000)',
        messageMl: 'ശരിയായ ഗ്രൗണ്ട് (0.000)',
      };
    } else {
      return {
        status: 'open',
        messageEn: 'Ground Pad Broken / Floating!',
        messageMl: 'ഗ്രൗണ്ട് കണക്ഷൻ വിട്ടുപോയി!',
      };
    }
  }

  // Handle expected OL (Open Loop / NC)
  if (expUpper === 'OL' || expUpper === 'NC' || expUpper === 'OPEN') {
    if (measUpper === 'OL' || measUpper === 'OPEN' || measUpper === 'NC' || parseFloat(measUpper) >= 2.5) {
      return {
        status: 'nc',
        messageEn: 'Normal OL (No Connection)',
        messageMl: 'കണക്ഷൻ ഇല്ല (OL ശരിയാണ്)',
      };
    } else {
      return {
        status: 'leakage',
        messageEn: 'Abnormal reading on NC pin (Leakage / Short)!',
        messageMl: 'NC പിന്നിൽ അസ്വാഭാവിക വാല്യൂ (ലീക്കേജ്)!',
      };
    }
  }

  // Parse numerical values
  const expNum = parseFloat(expUpper);
  const isMeasOL = measUpper === 'OL' || measUpper === 'OPEN';
  const measNum = isMeasOL ? 999 : parseFloat(measUpper);

  if (isNaN(measNum) && !isMeasOL) {
    return {
      status: 'untested' as unknown as DiodeStatus,
      messageEn: 'Invalid reading',
      messageMl: 'തെറ്റായ റീഡിംഗ്',
    };
  }

  // Short to GND: measured is near zero when expected is significantly positive (> 0.080)
  if (!isMeasOL && measNum <= 0.040 && expNum >= 0.120) {
    return {
      status: 'short',
      messageEn: 'CRITICAL SHORT TO GND! (0.000V)',
      messageMl: 'ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ആയിരിക്കുന്നു! (0.000V)',
    };
  }

  // Open line: measured is OL when expected has a diode drop
  if (isMeasOL || measNum >= 2.2) {
    return {
      status: 'open',
      messageEn: 'OPEN LINE (OL) - Broken Trace or Blown Coil!',
      messageMl: 'ലൈൻ കട്ട് ആയിരിക്കുന്നു (OL) - ട്രാക്ക് പൊട്ടി!',
    };
  }

  // Deviation calculation
  const diff = measNum - expNum;
  const deviation = Math.round((diff / expNum) * 100);

  // Leakage / Low reading (e.g. measured is < 60% of expected)
  if (measNum < expNum * 0.65) {
    return {
      status: 'leakage',
      deviationPercent: deviation,
      messageEn: `Partial Short / Leakage (${deviation}%)`,
      messageMl: `ഭാഗിക ഷോർട്ട് / ലീക്കേജ് (${deviation}%)`,
    };
  }

  // Normal tolerance range: typical multimeter discrepancy is within ±20%
  if (Math.abs(deviation) <= 22) {
    return {
      status: 'normal',
      deviationPercent: deviation,
      messageEn: `Normal (${deviation >= 0 ? '+' : ''}${deviation}%)`,
      messageMl: `റീഡിംഗ് ശരിയാണ് (${deviation >= 0 ? '+' : ''}${deviation}%)`,
    };
  }

  // Higher than expected (e.g. series resistance increased)
  return {
    status: 'leakage',
    deviationPercent: deviation,
    messageEn: `High Value (${deviation >= 0 ? '+' : ''}${deviation}%)`,
    messageMl: `കൂടിയ റീഡിംഗ് (${deviation >= 0 ? '+' : ''}${deviation}%)`,
  };
}
