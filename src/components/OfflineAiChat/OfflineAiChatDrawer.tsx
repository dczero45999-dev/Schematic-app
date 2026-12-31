import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../../types';
import {
  Bot,
  X,
  Send,
  Sparkles,
  Zap,
  Minimize2,
  Maximize2,
  Trash2,
  Copy,
  Check,
  ShieldCheck,
  HelpCircle,
  Cpu,
  Flame,
  BatteryCharging,
  Sun,
  Radio,
  Volume2,
  Droplets,
  Wrench,
} from 'lucide-react';

interface OfflineAiChatDrawerProps {
  lang: Language;
  onNavigateToTab?: (tab: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  chips?: { label: string; query: string }[];
}

export const OfflineAiChatDrawer: React.FC<OfflineAiChatDrawerProps> = ({
  lang,
  onNavigateToTab,
}) => {
  const isMl = lang === 'ml';
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const initialGreeting: ChatMessage = {
    id: 'msg-0',
    sender: 'ai',
    text: isMl
      ? `നമസ്കാരം! ഞാൻ നിങ്ങളുടെ **മാസ്റ്റർ സ്കീമാറ്റിക്സ് ഓഫ്‌ലൈൻ AI അസിസ്റ്റന്റ്** ആണ്.\n\nഇന്റർനെറ്റ് ഇല്ലാതെ തന്നെ മൊബൈൽ ഫോൺ റിപ്പയർ സംശയങ്ങൾ, വോൾട്ടേജ് ലൈനുകൾ (VBUS, VBAT, VPH, LDO, Buck), ഡയോഡ് മോഡ് (GR) റീഡിംഗുകൾ, DC പവർ സപ്ലൈ ആമ്പ് ഡ്രോ, ഷോർട്ട് ഫൈൻഡിങ് രീതികൾ എന്നിവ ഇവിടെ ചോദിക്കാം.\n\nതാഴെയുള്ള ചോദ്യങ്ങൾ ക്ലിക്ക് ചെയ്യുകയോ ടൈപ്പ് ചെയ്യുകയോ ചെയ്യാം:`
      : `Welcome! I am your **Master Schematics Offline AI Assistant**.\n\nRunning 100% on-device in your browser without internet. Ask me about hardware faults, boot sequences, VBUS/VBAT/VPH rails, multimeter Diode GR readings, DC Power Supply current draws, and short-finding tricks.\n\nSelect a quick topic below or type your repair question:`,
    timestamp: 'Just now',
    chips: [
      {
        label: isMl ? '⚡ ഡെഡ് ഫോൺ ബൂട്ടിംഗ്' : '⚡ Dead Phone / Boot',
        query: isMl ? 'ഫോൺ ഡെഡ് ആയി, എവിടെ തുടങ്ങണം?' : 'Phone is dead, how to troubleshoot boot sequence on DC supply?',
      },
      {
        label: isMl ? '🔌 ചാർജിങ് ആകുന്നില്ല / സ്ലോ' : '🔌 No Charging / Slow',
        query: isMl ? 'ചാർജിങ് ആകുന്നില്ല, VBUS പരിശോധിക്കുന്നത് എങ്ങനെ?' : 'No charging or fake charging repair steps for VBUS and PMIC?',
      },
      {
        label: isMl ? '💡 ഡിസ്പ്ലേ ലൈറ്റ് ഇല്ല' : '💡 Backlight Blank',
        query: isMl ? 'ഡിസ്പ്ലേ ലൈറ്റ് ഇല്ല, ബൂസ്റ്റ് കോയിൽ പരിശോധിക്കുന്നത് എങ്ങനെ?' : 'Display has no backlight or blank screen, how to test boost circuit?',
      },
      {
        label: isMl ? '🔥 CPU ചൂടാകുന്നു / VPH ഷോർട്ട്' : '🔥 CPU Heat / VPH Short',
        query: isMl ? 'ഫോൺ ചൂടാകുന്നു, VPH ലൈൻ ഷോർട്ട് കണ്ടെത്തുന്നത് എങ്ങനെ?' : 'Motherboard heating or VPH_PWR short-finding with rosin smoke?',
      },
      {
        label: isMl ? '📊 ഡയോഡ് (GR) റഫറൻസ്' : '📊 Diode (GR) Guide',
        query: isMl ? 'ഡയോഡ് മോഡ് (GR) റീഡിംഗ് റഫറൻസ്' : 'Diode GR mode multimeter readings guide for mobile repair',
      },
      {
        label: isMl ? '📶 നെറ്റ്‌വർക്ക് നോ സർവീസ്' : '📶 Network / No Service',
        query: isMl ? 'നെറ്റ്‌വർക്ക് നോ സർവീസ് ഫോൾട്ട്' : 'Network emergency or no service troubleshooting steps',
      },
    ],
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('mst_ai_chat_history');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return [initialGreeting];
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem('mst_ai_chat_history', JSON.stringify(messages));
    } catch {
      // ignore
    }
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Offline Expert Rule Engine
  const generateOfflineResponse = (query: string): string => {
    const q = query.toLowerCase();

    // 1. DEAD / BOOT SEQUENCE / DC POWER SUPPLY
    if (
      q.includes('dead') ||
      q.includes('boot') ||
      q.includes('power supply') ||
      q.includes('amp') ||
      q.includes('on aav') ||
      q.includes('ഡെഡ്')
    ) {
      if (isMl) {
        return `### ⚡ ഡെഡ് ഫോൺ ബൂട്ട് സീക്വൻസ് & DC പവർ സപ്ലൈ ഗൈഡ്

**1. പവർ ബട്ടൺ അമർത്തുന്നതിന് മുമ്പ് (Before Power Key):**
- **0.000A (സീറോ ഡ്രോ):** സാധാരണമാണ്. VBAT / VBUS സർക്യൂട്ടിൽ പ്രൈമറി ഷോർട്ട് ഇല്ല.
- **0.500A - 2.500A+ (ഹൈ ആമ്പ് ഡ്രോ):** പ്രൈമറി ഷോർട്ട്! VBAT അല്ലെങ്കിൽ VPH_PWR ലൈനിലെ കപ്പാസിറ്റർ അല്ലെങ്കിൽ ചാർജിങ് IC (BQ / SMB) ഷോർട്ട് ആണ്. റോസിൻ സ്മോക്ക് ഉപയോഗിച്ച് കണ്ടെത്തുക.
- **0.010A - 0.050A (ചെറിയ ലീക്കേജ്):** സെക്കൻഡറി കപ്പാസിറ്റർ ലീക്കേജ് അല്ലെങ്കിൽ വാട്ടർ ഡാമേജ്.

**2. പവർ ബട്ടൺ അമർത്തുമ്പോൾ (Pressing Power Key):**
- **0.000A (യാതൊരു പ്രതികരണവുമില്ല):** പവർ കീ വോൾട്ടേജ് (1.8V - 4.0V) ഉണ്ടോ എന്ന് നോക്കുക. ഇല്ലെങ്കിൽ പവർ കീ ലൈൻ ഓപ്പൺ അല്ലെങ്കിൽ മെയിൻ PMIC തകരാറിലാണ്.
- **0.030A - 0.080A-ൽ സ്റ്റക്ക് ആകുന്നു:** PMIC ക്രിസ്റ്റൽ ഓസിലേറ്റർ (19.2MHz / 38.4MHz) അല്ലെങ്കിൽ PMIC Buck/LDO കോയിലുകൾ പരിശോധിക്കുക.
- **0.120A - 0.180A എത്തി തിരികെ 0 ആവുക (Auto Drop):** CPU ഡിറ്റക്ട് ചെയ്യുന്നു, എന്നാൽ RAM / UFS മെമ്മറി റെസ്പോൺസ് തരുന്നില്ല. eMMC/UFS വോൾട്ടേജ് (VCC 3.0V, VCCQ 1.8V, VCCQ2 1.2V) പരിശോധിക്കുക.
- **0.250A - 0.850A ജമ്പിങ് (നോർമൽ ബൂട്ടിംഗ്):** ഫോൺ ഓൺ ആകുന്നുണ്ട്! ഡിസ്പ്ലേ ലൈറ്റ് അല്ലെങ്കിൽ ഗ്രാഫിക്സ് പരിശോധിക്കുക.`;
      }

      return `### ⚡ Dead Phone Boot Sequence & DC Power Supply Diagnosis

**1. Before Pressing Power Key (Standby State @ 4.2V):**
- **0.000A:** Normal condition. No primary short on VBAT or VBUS.
- **0.400A - 2.500A+ (Auto Draw):** Primary short on **VBAT** or **VPH_PWR/VDD_MAIN**. Check charging IC (e.g. BQ25890, SMB1351) or filter capacitors.
- **0.010A - 0.060A (Low Leakage):** Secondary rail leakage, corrosive flux residue, or partial capacitor failure.

**2. After Pressing Power Key (Trigger State):**
- **0.000A (No Response):** Check Power Key pad for 1.8V–4.0V pullup. If 0V, inspect pull-up resistor or PMIC power-on circuit.
- **Stuck at 0.030A - 0.080A:** PMIC is not generating clock or sleep clock. Test 19.2MHz / 38.4MHz crystal oscillator and Buck coils.
- **Reaches 0.120A - 0.180A and Drops to Zero:** CPU initial wake-up OK, but RAM / UFS storage handshake failed. Check eMMC/UFS rails: VCC (2.8V-3.3V), VCCQ (1.8V), VCCQ2 (1.2V).
- **Fluctuating 0.250A - 1.200A:** Normal boot sequence in progress. If screen is dark, inspect Display Backlight or Graphics lines!`;
    }

    // 2. CHARGING / VBUS / FAKE CHARGING
    if (
      q.includes('charge') ||
      q.includes('charging') ||
      q.includes('vbus') ||
      q.includes('fake') ||
      q.includes('slow') ||
      q.includes('ചാർജ്')
    ) {
      if (isMl) {
        return `### 🔌 ചാർജിങ് ട്രബിൾഷൂട്ടിംഗ് & സൊല്യൂഷൻ

**1. വോൾട്ടേജ് പരിശോധന (DC Voltage Mode):**
- **VBUS (5.0V - 5.2V):** ചാർജിങ് സബ്-ബോർഡ് പിൻ -> മെയിൻ ഫ്ലെക്സ് -> മെയിൻബോർഡ് OVP IC ഇൻപുട്ട് വഴി പരിശോധിക്കുക.
- **OVP IC ഔട്ട്പുട്ട്:** 5V ലഭിക്കുന്നില്ലെങ്കിൽ OVP IC ബൈപാസ് ചെയ്യാം (ഇൻപുട്ട് കപ്പാസിറ്ററിൽ നിന്ന് ഔട്ട്പുട്ടിലേക്ക് ജമ്പർ).
- **PMID കപ്പാസിറ്റർ:** ചാർജർ IC-ക്ക് അടുത്തുള്ള കപ്പാസിറ്ററിൽ 5.0V വരുന്നുണ്ടോ എന്ന് പരിശോധിക്കുക.
- **VBAT പിൻ (4.2V):** ബാറ്ററി ഘടിപ്പിക്കാതെ ടെസ്റ്റ് ചെയ്യുമ്പോൾ 3.7V - 4.2V പൾസിങ് വോൾട്ടേജ് വരണം.

**2. ഫേക്ക് ചാർജിങ് / സ്ലോ ചാർജിങ് (Fake / Slow Charge):**
- USB ഡോക്ടർ മീറ്ററിൽ **0.00A അല്ലെങ്കിൽ 0.10A** മാത്രം ആമ്പിയർ എടുക്കുന്നുവെങ്കിൽ:
  1. **USB DP / DM ലൈനുകൾ:** ഡയോഡ് വാല്യൂ 0.600V–0.750V ആയിരിക്കണം. DP/DM ട്രാക്ക് ബ്രേക്ക് ആയാൽ ഫാസ്റ്റ് ചാർജിങ് നടക്കില്ല.
  2. **ബാറ്ററി തെർമിസ്റ്റർ (NTC) / BSI പിൻ:** ബാറ്ററി കണക്ടറിലെ നടുവിലെ പിൻ 1.8V റെഫറൻസ് അല്ലെങ്കിൽ 0.500V GR ഉണ്ടോ എന്ന് ഉറപ്പുവരുത്തുക.
  3. **ബൂട്ട് കപ്പാസിറ്റർ (BOOT Cap):** ചാർജിങ് കോയിലിന് സമീപമുള്ള ബൂട്ട് കപ്പാസിറ്റർ മാറ്റുക.`;
      }

      return `### 🔌 Charging & VBUS Circuit Diagnostic Steps

**1. Live DC Voltage Flow (With Charger Connected):**
- **VBUS IN (5.0V - 5.2V):** Test from Sub-board CC/VBUS pin -> Main FPC flex -> Motherboard OVP IC input capacitor.
- **OVP IC Output:** Must pass through ~5.0V. If missing, OVP IC is blown; jumper Input to Output as temporary test.
- **PMID Pin / Cap:** Must read 5.0V–5.4V right beside the Charger IC (e.g. BQ25601 / PM660L).
- **VBAT Line (3.7V - 4.2V):** Without battery, VBAT should pulse 3.7V–4.2V. With battery, it must rise smoothly.

**2. Fake Charging / Slow Charging (Shows % icon but 0.00A):**
- **Data Lines (USB_DP / USB_DM):** Diode GR must read 0.550V–0.750V and match within 0.030V. If open, CPU cannot negotiate QC/PD protocol.
- **Battery Thermistor (NTC) & ID Pin:** Check battery center pin for ~1.8V pull-up or 0.500V GR. If open, phone displays "Battery Temperature Too Low/High" warning.
- **Charging Buck Coil (1.0uH / 2.2uH):** Check for heat or swelling; replace if cracked.`;
    }

    // 3. BACKLIGHT / DISPLAY BLANK / LED_A
    if (
      q.includes('light') ||
      q.includes('backlight') ||
      q.includes('led_a') ||
      q.includes('display') ||
      q.includes('ലൈറ്റ്') ||
      q.includes('ബ്ലാങ്ക്')
    ) {
      if (isMl) {
        return `### 💡 ഡിസ്പ്ലേ ബാക്ക്‌ലൈറ്റ് & ഗ്രാഫിക്സ് റിപ്പയർ ഗൈഡ്

**1. ലൈറ്റ് സർക്യൂട്ട് കൺപോണന്റുകൾ (Light Section):**
- **LED_A (ആനോഡ് ലൈൻ):** ഡിസ്പ്ലേ ഓൺ ആകുമ്പോൾ **+20V മുതൽ +35V വരെ** വോൾട്ടേജ് ബൂസ്റ്റ് ചെയ്യണം. ഡിസ്പ്ലേ ഓഫ് ആകുമ്പോൾ VPH (3.7V - 4.2V) വരും.
- **LED_K1 / LED_K2 (കാഥോഡ് ലൈനുകൾ):** ഗ്രൗണ്ട് ഫീഡ്ബാക്ക് ലൈനുകൾ. ഡയോഡ് വാല്യൂ: 0.500V - 0.700V.
- **ബൂസ്റ്റ് കോയിൽ (10uH Boost Coil):** കോയിലിന്റെ രണ്ട് അറ്റത്തും VPH_PWR (4.0V) വരണം. കോയിൽ ഓപ്പൺ ആയാൽ ലൈറ്റ് കട്ടില്ല.
- **ഷോട്ട്കി ഡയോഡ് (Schottky Diode):** ആനോഡിൽ 0.200V–0.350V GR. റിവേഴ്സിൽ OL (Open).

**2. ഗ്രാഫിക്സ് ലൈനുകൾ (Display Graphics / OLED):**
- **AVDD (+5.0V / +5.5V) & AVEE (-5.0V / -5.5V):** ഡിസ്പ്ലേ IC-യിൽ നിന്നും വരണം.
- **MIPI ലൈനുകൾ (MIPI_D0, D1, D2, D3, CLK):** ഡയോഡ് മോഡിൽ എല്ലാം 0.350V–0.450V ഒരേ റീഡിംഗ് ആയിരിക്കണം. ഒരെണ്ണം വ്യത്യാസപ്പെട്ടാൽ ഡിസ്പ്ലേ വരില്ല.`;
      }

      return `### 💡 Display Backlight & Graphics Repair Guide

**1. Backlight Boost Circuit Flow:**
- **LED_A (Anode Line):** Must output **+20V to +38V Boosted DC** when screen is awake. If reading only 3.7V–4.2V (VPH), the boost circuit is NOT oscillating.
- **LED_K1 / LED_K2 (Cathodes):** Feedback current sink pins to driver IC. Normal GR = 0.500V–0.700V.
- **10uH Boost Coil:** Must pass VPH voltage to both pins. If burnt or high ESR, no boost occurs.
- **Schottky Diode:** Diode reading ~0.200V–0.350V. Must not conduct in reverse direction.
- **PWM / EN Pin:** Must receive 1.8V High enable signal from CPU.

**2. OLED / Graphics Power Rails:**
- **AVDD (+5.0V to +5.5V) & AVEE (-5.0V to -5.5V):** Generated by Display PMIC (e.g. NT50358 / SM5109).
- **VDD_IO / 1.8V:** Logic rail for screen driver IC.
- **MIPI Differential Pairs (D0-D3, CLK):** Diode GR 0.350V–0.450V. All pairs must balance within 0.015V!`;
    }

    // 4. CPU HEAT / VPH SHORT / SHORT FINDING / ROSIN SMOKE
    if (
      q.includes('heat') ||
      q.includes('hot') ||
      q.includes('short') ||
      q.includes('rosin') ||
      q.includes('vph') ||
      q.includes('ചൂട്') ||
      q.includes('ഷോർട്ട്')
    ) {
      if (isMl) {
        return `### 🔥 മദർബോർഡ് ചൂടാകലും ഷോർട്ട് കണ്ടുപിടിക്കലും (Rosin Smoke Method)

**1. ഷോർട്ട് എവിടെയാണെന്ന് തിരിച്ചറിയാം:**
- **ബാറ്ററി ഘടിപ്പിക്കുമ്പോൾ തന്നെ ചൂടാകുന്നു:** VBAT അല്ലെങ്കിൽ VPH_PWR പ്രൈമറി ഷോർട്ട്.
- **പവർ കീ അമർത്തുമ്പോൾ മാത്രം ചൂടാകുന്നു:** സെക്കൻഡറി ബക്ക് ലൈൻ (VDD_CORE, VDD_CPU, VDD_MEM 0.8V–1.2V) ഷോർട്ട്.
- **CPU ചൂടാകുന്നു എന്നാൽ CPU കുറ്റക്കാരനല്ലായിരിക്കാം:** CPU-വിലേക്ക് പോകുന്ന VDD_CORE ലൈനിലെ ഫിൽട്ടർ കപ്പാസിറ്റർ ഷോർട്ട് ആയാൽ കറന്റ് CPU വഴി കടന്ന് CPU ചൂടാകും!

**2. റോസിൻ സ്മോക്ക് ടെക്നിക് (Rosin Smoke Step-by-Step):**
1. സോൾഡറിംഗ് അയൺ ഉപയോഗിച്ച് റോസിൻ ഫ്ലക്സ് പുക ബോർഡിലെ ഘടകങ്ങളിൽ വെളുത്ത പൊടി പോലെ പടർത്തുക.
2. DC പവർ സപ്ലൈ വോൾട്ടേജ് സെറ്റ് ചെയ്യുക:
   - **VPH / VBAT ലൈനിന്:** 3.8V, 2.0A - 3.0A ആമ്പ് ലിമിറ്റ്.
   - **സെക്കൻഡറി ബക്ക് ലൈനിന് (CPU/GPU):** പരമാവധി **1.2V മാത്രം, 2.0A**. (കൂടുതൽ വോൾട്ടേജ് നൽകിയാൽ CPU കത്തിപ്പോകും!).
3. ഗ്രൗണ്ട് നെഗറ്റീവ് പ്രോബിലും, വോൾട്ടേജ് ഷോർട്ടായ ലൈനിലെ കപ്പാസിറ്ററിലും നൽകുക.
4. ആദ്യം ഉരുകുന്ന (Melting) കപ്പാസിറ്റർ അല്ലെങ്കിൽ IC ആണ് യഥാർത്ഥ തകരാർ! അത് നീക്കം ചെയ്യുക.`;
      }

      return `### 🔥 Motherboard Heating & Short Finding (Rosin Smoke Protocol)

**1. Diagnose Short Location:**
- **Heats Instantly on Battery Connect:** Primary short on **VBAT** or **VPH_PWR/VDD_MAIN**.
- **Heats Only After Power Button Press:** Secondary rail short on **VDD_CORE, VDD_CPU, or VDD_GPU** (0.8V–1.2V rails).
- **Golden Rule:** When CPU gets warm, it often means a decoupling capacitor ON the CPU power rail is shorted, drawing excess current through the PMIC/CPU. Do NOT immediately remove CPU!

**2. Rosin Smoke Detection Procedure:**
1. Coat the suspected section with white rosin vapor using a soldering iron tip.
2. Configure DC Power Supply:
   - **For VBAT / VPH lines:** 3.8V, 2.0A–3.0A limit.
   - **For CPU / GPU Buck lines:** STRICTLY **1.0V to 1.2V maximum, 2.0A limit** (higher voltage will instantly destroy the processor core!).
3. Connect black probe to chassis GND, tap red probe to the shorted coil/capacitor.
4. Observe with microscope: The first component whose white frost liquefies is the defective part! Desolder and re-check GR.`;
    }

    // 5. DIODE GR MODE GUIDE
    if (
      q.includes('gr') ||
      q.includes('diode') ||
      q.includes('multimeter') ||
      q.includes('reading') ||
      q.includes('ഡയോഡ്') ||
      q.includes('റീഡിംഗ്')
    ) {
      if (isMl) {
        return `### 📊 മൾട്ടിമീറ്റർ ഡയോഡ് മോഡ് (GR / Reverse Bias) ഗൈഡ്

**എങ്ങനെ അളക്കണം:**
- മൾട്ടിമീറ്റർ **ഡയോഡ് ചിഹ്നത്തിലേക്ക് (Diode Mode)** മാറ്റുക.
- **റെഡ് പ്രോബ് (ചുവപ്പ്):** മദർബോർഡ് ഗ്രൗണ്ടിൽ (GND ഷീൽഡ് അല്ലെങ്കിൽ സ്ക്രൂ ഹോൾ) വെക്കുക.
- **ബ്ലാക്ക് പ്രോബ് (കറുപ്പ്):** പരിശോധിക്കേണ്ട പിന്നിൽ വെക്കുക.

**റീഡിംഗ് വ്യാഖ്യാനം:**
- **0.000V - 0.050V (ബസർ ശബ്ദം):** **Dead Short!** ലൈൻ ഗ്രൗണ്ടിലേക്ക് ഷോർട്ട് ആയിരിക്കുന്നു.
- **0.250V - 0.750V:** **Normal Healthy Line!** IC-യുമായി ബന്ധമുള്ള ശരിയായ ട്രാക്ക്.
- **0.100V - 0.240V:** കുറഞ്ഞ വോൾട്ടേജ് അല്ലെങ്കിൽ പാർഷ്യൽ ഷോർട്ട് (ചില CPU ലൈനുകളിൽ 0.150V സാധാരണമാണ്).
- **OL (Open Loop / 1.000V+):** ട്രാക്ക് ബ്രോക്കൺ (കട്ട് ആയിരിക്കുന്നു) അല്ലെങ്കിൽ NC (നോ കണക്ഷൻ).`;
      }

      return `### 📊 Multimeter Diode (GR / Reverse Bias) Reference Guide

**Test Setup:**
- Switch DMM to **Diode Mode**.
- Connect **RED probe to PCB Chassis Ground (GND)**.
- Connect **BLACK probe to Test Pin / Rail**.

**Reading Interpretation:**
- **0.000V – 0.050V:** **Dead Short to Ground!** Component or IC on this rail has failed short.
- **0.250V – 0.750V:** **Normal Healthy Rail.** Internal diode junction of the IC is intact.
- **0.120V – 0.220V:** Low-resistance buck rail (common on low-voltage CPU Core rails) or partial leakage.
- **OL (Open Loop / 1.000V+):** Track is disconnected (broken via/trace, missing coil/fuse, or unconnected NC pin).`;
    }

    // 6. NETWORK / NO SERVICE
    if (
      q.includes('network') ||
      q.includes('service') ||
      q.includes('sim') ||
      q.includes('imei') ||
      q.includes('നെറ്റ്‌വർക്ക്')
    ) {
      if (isMl) {
        return `### 📶 നെറ്റ്‌വർക്ക് നോ സർവീസ് / എമർജൻസി റിപ്പയർ

**1. സോഫ്റ്റ്‌വെയർ & ബേസ്ബാൻഡ് പരിശോധന:**
- **\*#06#** ഡയൽ ചെയ്ത് IMEI നമ്പർ വരുന്നുണ്ടോ എന്ന് നോക്കുക.
- സെറ്റിങ്സിൽ **Baseband Version** ഉണ്ടോ എന്ന് പരിശോധിക്കുക. 'Baseband Unknown' ആണെങ്കിൽ ട്രാൻസ്‌സീവർ IC (WTR / SDR) അല്ലെങ്കിൽ PMIC RF ലൈനുകൾ (1.0V, 1.8V) തകരാറിലാണ്.

**2. ഹാർഡ്‌വെയർ പരിശോധന:**
- **ആന്റിന സ്വിച്ച് & കേബിൾ:** കോക്സിയൽ കേബിൾ മുറിഞ്ഞിട്ടുണ്ടോ, ആന്റിന ടിപ്പുകൾ ബോഡിയിൽ തൊടുന്നുണ്ടോ എന്ന് നോക്കുക.
- **WTR2965 / SDR660:** ട്രാൻസ്‌സീവർ IC-ക്ക് 1.0V, 1.8V സപ്ലൈ ഉണ്ടോ എന്ന് ഉറപ്പുവരുത്തുക.
- **4G / 2G PA IC:** VPA_APT (2.8V - 3.4V) വോൾട്ടേജ് പരിശോധിക്കുക.`;
      }

      return `### 📶 Network / No Service / Emergency Only Diagnostic

**1. Verification Steps:**
- Dial **\*#06#** to verify both IMEI 1 and 2 exist.
- Go to Settings -> About Phone -> **Baseband Version**.
  - If **Unknown Baseband:** RF Transceiver (WTR2965, SDR660, Shannon) or its PMIC LDO power lines (1.0V, 1.8V) are absent.
  - If **Baseband Valid:** Transceiver is working; issue is in Front-End PA or antenna switch.

**2. Component Checklist:**
- **RF Coaxial Cable:** Check continuity of center core and outer shield.
- **Power Amplifier (4G / 2G PA):** Check VPA_APT voltage (2.8V–3.4V from PA PMIC).
- **Antenna Spring Clips:** Inspect for oxidation on back-cover frame contacts.`;
    }

    // DEFAULT / GENERAL KNOWLEDGE
    if (isMl) {
      return `### 🔧 മൊബൈൽ ഹാർഡ്‌വെയർ ട്രബിൾഷൂട്ടിംഗ് അസിസ്റ്റന്റ്

നിങ്ങൾ ചോദിച്ച വിഷയത്തിൽ പരിശോധിക്കേണ്ട പ്രധാന കാര്യങ്ങൾ:

1. **വോൾട്ടേജ് പരിശോധന:** VBUS (5V), VBAT (3.8V-4.2V), VPH_PWR (4.0V), LDO 1.8V/2.8V.
2. **ഡയോഡ് മോഡ് (GR):** റെഡ് പ്രോബ് GND-ൽ വെച്ച് ബ്ലാക്ക് പ്രോബ് കൊണ്ട് ടെസ്റ്റ് പോയിന്റുകൾ അളക്കുക (നോർമൽ: 0.250V-0.750V).
3. **ക്ലീനിംഗ് & ഇൻസ്പെക്ഷൻ:** മൈക്രോസ്കോപ്പ് ഉപയോഗിച്ച് വാട്ടർ ഡാമേജ്, കരിഞ്ഞ കമ്പോണന്റുകൾ എന്നിവ പരിശോധിക്കുക.

കൂടുതൽ വിശദമായി അറിയാൻ പ്രത്യേക ഫോൾട്ട് (ഉദാ: 'ഡെഡ് ഫോൺ', 'ചാർജിങ്', 'ഡിസ്പ്ലേ ലൈറ്റ്', 'ഷോർട്ട് കണ്ടെത്തൽ') നൽകുക.`;
    }

    return `### 🔧 Hardware Diagnostics Reference

Key checkpoints for your repair investigation:

1. **Power Rails:** Trace VBUS (5V) ➔ OVP IC ➔ PMIC ➔ VPH_PWR (4.0V) ➔ Buck/LDO Regulators.
2. **Diode Mode (GR):** Red probe to Ground, Black to test point (Normal: 0.250V–0.750V, Short: <0.050V).
3. **Thermal Rosin Check:** If experiencing short circuits, coat PCB in white rosin smoke and inject rail-safe voltage.

You can ask me specifically about: **Dead phone boot current**, **VBUS / Charging path**, **Backlight boost circuit**, **Rosin smoke voltage limits**, or **Baseband missing**!`;
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const answerText = generateOfflineResponse(query);
    const aiMessage: ChatMessage = {
      id: `ai-${Date.now() + 1}`,
      sender: 'ai',
      text: answerText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage, aiMessage]);
    setInputQuery('');
  };

  const handleClearChat = () => {
    setMessages([initialGreeting]);
    localStorage.removeItem('mst_ai_chat_history');
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold text-xs shadow-2xl shadow-red-600/30 border border-red-400/40 transition-all transform hover:scale-105 active:scale-95 group"
          title="Master Tech Offline AI Assistant"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white animate-bounce" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-pulse" />
          </div>
          <div className="text-left flex flex-col">
            <span className="tracking-wide uppercase font-extrabold text-[11px] flex items-center gap-1">
              {isMl ? 'ഓഫ്‌ലൈൻ AI അസിസ്റ്റന്റ്' : 'Offline Tech AI'}
              <Sparkles className="w-3 h-3 text-amber-300" />
            </span>
            <span className="text-[9px] text-amber-100 font-mono font-normal">
              100% On-Device · Zero Lag
            </span>
          </div>
        </button>
      )}

      {/* Floating / Docked Chat Drawer Window */}
      {isOpen && (
        <div
          className={`fixed z-50 transition-all duration-200 flex flex-col bg-slate-950 border border-red-500/30 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden ${
            isMinimized
              ? 'bottom-5 right-5 w-80 h-14'
              : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[480px] h-[580px] max-h-[85vh]'
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 px-4 py-3 border-b border-red-900/40 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-red-600/20 border border-red-500/50 flex items-center justify-center">
                {/* Ninja Emblem SVG */}
                <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-black text-white text-xs sm:text-sm tracking-tight">
                    {isMl ? 'മാസ്റ്റർ ടെക് AI അസിസ്റ്റന്റ്' : 'Master Tech Offline AI'}
                  </h3>
                  <span className="px-1.5 py-0.2 rounded bg-emerald-950/80 border border-emerald-500/50 text-[9px] font-mono font-bold text-emerald-400">
                    OFFLINE
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">
                  {isMl ? 'നെറ്റ് വർക്ക് ആവശ്യമില്ല · ലോക്കൽ എൻജിൻ' : 'No Internet Required · On-Bench Engine'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {!isMinimized && (
                <button
                  onClick={handleClearChat}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800/80 transition"
                  title="Clear chat"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition"
                title={isMinimized ? 'Expand' : 'Minimize'}
              >
                {isMinimized ? (
                  <Maximize2 className="w-3.5 h-3.5" />
                ) : (
                  <Minimize2 className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Body (Hidden when minimized) */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/95 pcb-grid text-xs">
                {messages.map((msg) => {
                  const isAi = msg.sender === 'ai';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 px-1">
                        <span className="text-[10px] font-mono text-slate-400">
                          {isAi ? (isMl ? 'മാസ്റ്റർ AI' : 'Master AI') : 'You'}
                        </span>
                        <span className="text-[9px] font-mono text-slate-600">
                          {msg.timestamp}
                        </span>
                      </div>

                      <div
                        className={`relative group max-w-[92%] rounded-xl p-3.5 leading-relaxed shadow-md ${
                          isAi
                            ? 'bg-slate-900/90 border border-slate-800 text-slate-200'
                            : 'bg-red-600/90 text-white border border-red-500/50'
                        }`}
                      >
                        {/* Copy button */}
                        <button
                          onClick={() => handleCopyMessage(msg.id, msg.text)}
                          className="absolute top-2 right-2 p-1 rounded bg-slate-800/70 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition"
                          title="Copy text"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>

                        {/* Render markdown headers and lists cleanly */}
                        <div className="space-y-2 whitespace-pre-wrap">
                          {msg.text.split('\n\n').map((block, idx) => {
                            if (block.startsWith('### ')) {
                              return (
                                <h4
                                  key={idx}
                                  className="font-black text-amber-400 text-xs sm:text-sm tracking-tight border-b border-slate-800 pb-1"
                                >
                                  {block.replace('### ', '')}
                                </h4>
                              );
                            }
                            return (
                              <p key={idx} className="text-slate-200 leading-relaxed">
                                {block}
                              </p>
                            );
                          })}
                        </div>

                        {/* Interactive Chips if attached */}
                        {msg.chips && msg.chips.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                            {msg.chips.map((chip, cIdx) => (
                              <button
                                key={cIdx}
                                onClick={() => handleSendMessage(chip.query)}
                                className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-red-950/80 border border-slate-700 hover:border-red-500/60 text-slate-300 hover:text-white text-[11px] font-medium transition"
                              >
                                {chip.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="p-3 bg-slate-900 border-t border-slate-800 shrink-0">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder={
                      isMl
                        ? 'ചോദ്യം ടൈപ്പ് ചെയ്യുക (ഉദാ: Dead phone, VBUS, Backlight)...'
                        : 'Ask fault diagnosis (e.g. Dead phone, VBUS, Backlight)...'
                    }
                    className="flex-1 rounded-xl bg-slate-950 border border-slate-700/80 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500/80 focus:ring-1 focus:ring-red-500/40"
                  />
                  <button
                    type="submit"
                    disabled={!inputQuery.trim()}
                    className="p-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-40 text-white font-bold shadow-md transition"
                    title="Send"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
                <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-slate-500 font-mono">
                  <span>⚡ On-Device Knowledge Base</span>
                  <span className="text-emerald-400">Zero Internet Required</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};
