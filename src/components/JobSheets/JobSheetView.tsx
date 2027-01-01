import React, { useState, useMemo, useRef } from 'react';
import { JobSheet, JobStatus, Language } from '../../types';
import { translations, getStatusText, formatWhatsAppMessage } from '../../i18n/translations';
import { saveJobSheets } from '../../utils/storage';
import { compressImage } from '../../utils/imageCompressor';
import {
  Search,
  Plus,
  Trash2,
  Edit2,
  Phone,
  MessageCircle,
  Copy,
  Camera,
  CheckCircle,
  Clock,
  Wrench,
  DollarSign,
  TrendingUp,
  Lock,
  User,
  Smartphone,
  Check,
} from 'lucide-react';

interface JobSheetViewProps {
  jobs: JobSheet[];
  onUpdateJobs: (jobs: JobSheet[]) => void;
  lang: Language;
  onOpenLightbox: (imageUrl: string, title?: string) => void;
}

export const JobSheetView: React.FC<JobSheetViewProps> = ({
  jobs,
  onUpdateJobs,
  lang,
  onOpenLightbox,
}) => {
  const t = translations[lang];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [copiedJobId, setCopiedJobId] = useState<string | null>(null);

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);

  // Form states
  const [formJobNumber, setFormJobNumber] = useState('');
  const [formCustomerName, setFormCustomerName] = useState('');
  const [formCustomerPhone, setFormCustomerPhone] = useState('');
  const [formDeviceModel, setFormDeviceModel] = useState('');
  const [formDeviceColor, setFormDeviceColor] = useState('');
  const [formPasscode, setFormPasscode] = useState('');
  const [formIssue, setFormIssue] = useState('');
  const [formStatus, setFormStatus] = useState<JobStatus>('received');
  const [formPartsCost, setFormPartsCost] = useState<number>(0);
  const [formLaborCost, setFormLaborCost] = useState<number>(0);
  const [formTotalQuote, setFormTotalQuote] = useState<number>(0);
  const [formAdvance, setFormAdvance] = useState<number>(0);
  const [formTechNotes, setFormTechNotes] = useState('');
  const [formPhotos, setFormPhotos] = useState<string[]>([]);

  // Hidden camera / gallery inputs
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [photoTargetJobId, setPhotoTargetJobId] = useState<string | null>(null);

  // Filtered jobs
  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return jobs.filter((j) => {
      const matchStatus = selectedStatus === 'all' || j.status === selectedStatus;
      if (!matchStatus) return false;
      if (!q) return true;

      return (
        j.jobNumber.toLowerCase().includes(q) ||
        j.customerName.toLowerCase().includes(q) ||
        j.customerPhone.includes(q) ||
        j.deviceModel.toLowerCase().includes(q) ||
        j.issueDescription.toLowerCase().includes(q)
      );
    });
  }, [jobs, selectedStatus, searchQuery]);

  // Overall Financial & Counter Summary
  const stats = useMemo(() => {
    const totalJobs = jobs.length;
    const activeJobs = jobs.filter((j) => j.status !== 'delivered' && j.status !== 'returned').length;
    const readyJobs = jobs.filter((j) => j.status === 'ready').length;
    const totalQuoteSum = jobs.reduce((acc, j) => acc + (j.totalQuote || 0), 0);
    const totalPartsSum = jobs.reduce((acc, j) => acc + (j.partsCost || 0), 0);
    const totalProfitSum = totalQuoteSum - totalPartsSum;

    return { totalJobs, activeJobs, readyJobs, totalQuoteSum, totalPartsSum, totalProfitSum };
  }, [jobs]);

  // Next Job Number generator
  const getNextJobNumber = (): string => {
    const numbers = jobs
      .map((j) => {
        const match = j.jobNumber.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const max = numbers.length > 0 ? Math.max(...numbers) : 1000;
    return `FB-${max + 1}`;
  };

  // Open Add modal
  const handleOpenAdd = () => {
    setEditingJobId(null);
    setFormJobNumber(getNextJobNumber());
    setFormCustomerName('');
    setFormCustomerPhone('');
    setFormDeviceModel('');
    setFormDeviceColor('');
    setFormPasscode('');
    setFormIssue('');
    setFormStatus('received');
    setFormPartsCost(0);
    setFormLaborCost(800);
    setFormTotalQuote(800);
    setFormAdvance(0);
    setFormTechNotes('');
    setFormPhotos([]);
    setIsModalOpen(true);
  };

  // Open Edit modal
  const handleOpenEdit = (job: JobSheet) => {
    setEditingJobId(job.id);
    setFormJobNumber(job.jobNumber);
    setFormCustomerName(job.customerName);
    setFormCustomerPhone(job.customerPhone);
    setFormDeviceModel(job.deviceModel);
    setFormDeviceColor(job.deviceColor || '');
    setFormPasscode(job.passcodePattern || '');
    setFormIssue(job.issueDescription);
    setFormStatus(job.status);
    setFormPartsCost(job.partsCost || 0);
    setFormLaborCost(job.laborCost || 0);
    setFormTotalQuote(job.totalQuote || 0);
    setFormAdvance(job.advancePaid || 0);
    setFormTechNotes(job.technicianNotes || '');
    setFormPhotos(job.photos || []);
    setIsModalOpen(true);
  };

  // Save Job
  const handleSaveJob = () => {
    if (!formCustomerName.trim() || !formDeviceModel.trim()) return;

    if (editingJobId) {
      const nextJobs = jobs.map((j) => {
        if (j.id !== editingJobId) return j;
        return {
          ...j,
          jobNumber: formJobNumber.trim(),
          customerName: formCustomerName.trim(),
          customerPhone: formCustomerPhone.trim(),
          deviceModel: formDeviceModel.trim(),
          deviceColor: formDeviceColor.trim() || undefined,
          passcodePattern: formPasscode.trim() || undefined,
          issueDescription: formIssue.trim(),
          status: formStatus,
          partsCost: Number(formPartsCost) || 0,
          laborCost: Number(formLaborCost) || 0,
          totalQuote: Number(formTotalQuote) || 0,
          advancePaid: Number(formAdvance) || 0,
          technicianNotes: formTechNotes.trim() || undefined,
          photos: formPhotos,
          completedDate: formStatus === 'ready' || formStatus === 'delivered' ? new Date().toISOString().slice(0, 10) : j.completedDate,
        };
      });
      onUpdateJobs(nextJobs);
      saveJobSheets(nextJobs);
    } else {
      const newJob: JobSheet = {
        id: `job-${Date.now()}`,
        jobNumber: formJobNumber.trim() || getNextJobNumber(),
        customerName: formCustomerName.trim(),
        customerPhone: formCustomerPhone.trim(),
        deviceModel: formDeviceModel.trim(),
        deviceColor: formDeviceColor.trim() || undefined,
        passcodePattern: formPasscode.trim() || undefined,
        issueDescription: formIssue.trim(),
        status: formStatus,
        partsCost: Number(formPartsCost) || 0,
        laborCost: Number(formLaborCost) || 0,
        totalQuote: Number(formTotalQuote) || 0,
        advancePaid: Number(formAdvance) || 0,
        technicianNotes: formTechNotes.trim() || undefined,
        photos: formPhotos,
        receivedDate: new Date().toISOString().slice(0, 10),
      };
      const nextJobs = [newJob, ...jobs];
      onUpdateJobs(nextJobs);
      saveJobSheets(nextJobs);
    }

    setIsModalOpen(false);
  };

  // Delete Job
  const handleDeleteJob = (id: string) => {
    if (!window.confirm(t.confirmDeleteJob)) return;
    const nextJobs = jobs.filter((j) => j.id !== id);
    onUpdateJobs(nextJobs);
    saveJobSheets(nextJobs);
  };

  // Photo uploads
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !files[0]) return;

    try {
      const base64 = await compressImage(files[0], 800, 0.65);

      if (isModalOpen) {
        // Adding to modal form
        setFormPhotos((prev) => [...prev, base64]);
      } else if (photoTargetJobId) {
        // Adding directly to job card
        const nextJobs = jobs.map((j) => {
          if (j.id !== photoTargetJobId) return j;
          return {
            ...j,
            photos: [...(j.photos || []), base64],
          };
        });
        onUpdateJobs(nextJobs);
        saveJobSheets(nextJobs);
      }
    } catch (err) {
      console.error('Image compression failed', err);
      alert('Could not attach image.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
    }
  };

  const triggerUpload = (jobId: string | null, isCamera = false) => {
    setPhotoTargetJobId(jobId);
    if (isCamera && cameraInputRef.current) {
      cameraInputRef.current.click();
    } else if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // WhatsApp Message handling
  const handleCopyWhatsApp = (job: JobSheet) => {
    const text = formatWhatsAppMessage(job, lang);
    navigator.clipboard.writeText(text);
    setCopiedJobId(job.id);
    setTimeout(() => setCopiedJobId(null), 3000);
  };

  const handleOpenWhatsAppDirect = (job: JobSheet) => {
    const cleanPhone = job.customerPhone.replace(/\D/g, '');
    const fullPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const text = formatWhatsAppMessage(job, lang);
    const url = `https://wa.me/${fullPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Hidden file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        capture="environment"
        className="hidden"
      />

      {/* Top Bench Financial & Status Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
            Active on Bench
          </span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xl font-bold font-mono text-cyan-400">
              {stats.activeJobs}
            </span>
            <Wrench className="w-4 h-4 text-slate-500" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
            Ready for Delivery
          </span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xl font-bold font-mono text-emerald-400">
              {stats.readyJobs}
            </span>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
            Total Quote Pipeline
          </span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xl font-bold font-mono text-white">
              ₹{stats.totalQuoteSum.toLocaleString('en-IN')}
            </span>
            <DollarSign className="w-4 h-4 text-slate-500" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block">
            Estimated Net Profit
          </span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xl font-bold font-mono text-emerald-400">
              +₹{stats.totalProfitSum.toLocaleString('en-IN')}
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* Search & Actions Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchJobs}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          <div className="flex items-center gap-2">
            {jobs.length > 0 && (
              <button
                onClick={() => {
                  if (window.confirm(lang === 'ml' ? 'എല്ലാ ബെഞ്ച് ജോബ് ഷീറ്റുകളും മായ്ക്കണമെന്ന് ഉറപ്പാണോ?' : 'Are you sure you want to clear all bench job sheets?')) {
                    onUpdateJobs([]);
                    saveJobSheets([]);
                  }
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-red-950/40 hover:bg-red-900/60 border border-red-800/60 text-red-300 rounded-lg text-xs font-semibold transition whitespace-nowrap"
                title={lang === 'ml' ? 'എല്ലാ ജോബുകളും മായ്ക്കുക' : 'Clear all bench jobs'}
              >
                <Trash2 className="w-3.5 h-3.5 text-red-400" />
                <span>{lang === 'ml' ? 'ജോബുകൾ മായ്ക്കുക' : 'Clear All Jobs'}</span>
              </button>
            )}

            <button
              onClick={handleOpenAdd}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold shadow transition whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              {t.newJob}
            </button>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-slate-800/80">
          {(
            [
              { key: 'all', label: 'All Jobs' },
              { key: 'received', label: t.status_received },
              { key: 'diagnosing', label: t.status_diagnosing },
              { key: 'waiting_parts', label: t.status_waiting_parts },
              { key: 'ready', label: t.status_ready },
              { key: 'delivered', label: t.status_delivered },
              { key: 'returned', label: t.status_returned },
            ] as const
          ).map((st) => (
            <button
              key={st.key}
              onClick={() => setSelectedStatus(st.key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${
                selectedStatus === st.key
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredJobs.map((job) => {
          const profit = (job.totalQuote || 0) - (job.partsCost || 0);
          const balance = Math.max(0, (job.totalQuote || 0) - (job.advancePaid || 0));

          // Status Badge Style
          let statusStyle = 'bg-slate-800 text-slate-300 border-slate-700';
          if (job.status === 'ready') statusStyle = 'bg-emerald-950 text-emerald-300 border-emerald-700';
          if (job.status === 'diagnosing') statusStyle = 'bg-cyan-950 text-cyan-300 border-cyan-700';
          if (job.status === 'waiting_parts') statusStyle = 'bg-amber-950 text-amber-300 border-amber-700';
          if (job.status === 'delivered') statusStyle = 'bg-blue-950 text-blue-300 border-blue-700';

          return (
            <div
              key={job.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg flex flex-col justify-between hover:border-slate-700 transition"
            >
              <div>
                {/* Header: Job ID & Status Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-cyan-400 bg-cyan-950/70 border border-cyan-800 px-2 py-0.5 rounded">
                      {job.jobNumber}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {job.receivedDate}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusStyle}`}
                  >
                    {getStatusText(job.status, lang)}
                  </span>
                </div>

                {/* Customer & Device Information */}
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">
                      Customer
                    </span>
                    <span className="font-bold text-slate-200 block truncate">
                      {job.customerName}
                    </span>
                    <span className="font-mono text-slate-400 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-cyan-400" />
                      {job.customerPhone}
                    </span>
                  </div>

                  <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">
                      Device & Security
                    </span>
                    <span className="font-bold text-white block truncate">
                      {job.deviceModel}
                    </span>
                    {job.passcodePattern ? (
                      <span className="font-mono text-amber-400 flex items-center gap-1 mt-0.5">
                        <Lock className="w-3 h-3" />
                        Pass: {job.passcodePattern}
                      </span>
                    ) : (
                      <span className="text-slate-500 text-[11px]">No lock</span>
                    )}
                  </div>
                </div>

                {/* Reported Fault */}
                <div className="mt-2.5 p-2.5 bg-slate-950/40 rounded-lg border border-slate-800/60 text-xs">
                  <span className="text-[10px] uppercase font-mono text-red-400 font-semibold block">
                    Reported Fault:
                  </span>
                  <p className="text-slate-300 mt-0.5 leading-relaxed">
                    {job.issueDescription}
                  </p>
                </div>

                {/* Technician Notes (if any) */}
                {job.technicianNotes && (
                  <div className="mt-2 p-2 bg-slate-850/40 rounded text-xs text-slate-400 italic">
                    <strong className="text-slate-300 not-italic">Bench Note:</strong> {job.technicianNotes}
                  </div>
                )}

                {/* Job Attached Photos */}
                {job.photos && job.photos.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-slate-800/60">
                    <span className="text-[11px] text-slate-400 block mb-1.5">
                      Attached Intake & Board Photos ({job.photos.length}):
                    </span>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {job.photos.map((photo, idx) => (
                        <div
                          key={idx}
                          className="w-14 h-14 rounded-lg overflow-hidden border border-slate-700 bg-black flex-shrink-0 cursor-pointer shadow"
                          onClick={() =>
                            onOpenLightbox(
                              photo,
                              `${job.jobNumber} - ${job.deviceModel} (Photo #${idx + 1})`
                            )
                          }
                        >
                          <img
                            src={photo}
                            alt="Job photo"
                            className="w-full h-full object-cover hover:scale-105 transition"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Financial Box & WhatsApp Action Footer */}
              <div className="mt-4 pt-3 border-t border-slate-800/80">
                <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 text-center">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">
                      Total Quote
                    </span>
                    <span className="text-sm font-mono font-bold text-white">
                      ₹{job.totalQuote.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">
                      Parts Cost
                    </span>
                    <span className="text-sm font-mono text-slate-400">
                      ₹{job.partsCost.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-emerald-400 block">
                      Net Profit
                    </span>
                    <span className="text-sm font-mono font-bold text-emerald-400">
                      +₹{profit.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* WhatsApp & Card Actions */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  {/* WhatsApp Quick Actions */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopyWhatsApp(job)}
                      className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-700/80 text-emerald-300 rounded-lg text-xs font-medium transition shadow-sm"
                      title={t.copyWhatsApp}
                    >
                      {copiedJobId === job.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-emerald-400" />
                          <span>WhatsApp Receipt</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleOpenWhatsAppDirect(job)}
                      className="flex items-center gap-1 px-2 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium transition shadow-sm"
                      title="Open WhatsApp Chat"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => triggerUpload(job.id, true)}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs transition"
                      title="Camera snapshot"
                    >
                      <Camera className="w-3.5 h-3.5 text-cyan-400" />
                    </button>
                  </div>

                  {/* Edit / Delete */}
                  <div className="flex items-center gap-1 ml-auto">
                    <button
                      onClick={() => handleOpenEdit(job)}
                      className="p-1.5 text-slate-400 hover:text-cyan-400 rounded transition"
                      title={t.editJob}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteJob(job.id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 rounded transition"
                      title={t.deleteJob}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredJobs.length === 0 && (
          <div className="col-span-full p-12 text-center bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
            No customer job sheets found. Click "+ New Repair Job" to log an intake.
          </div>
        )}
      </div>

      {/* MODAL: Add / Edit Job Sheet */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Wrench className="w-4 h-4 text-cyan-400" />
              {editingJobId ? t.editJob : t.newJob}
            </h3>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">{t.jobId}</label>
                  <input
                    type="text"
                    value={formJobNumber}
                    onChange={(e) => setFormJobNumber(e.target.value)}
                    placeholder="e.g. FB-1044"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.status}</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as JobStatus)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="received">Received</option>
                    <option value="diagnosing">Diagnosing</option>
                    <option value="waiting_parts">Waiting for Parts</option>
                    <option value="ready">Ready for Pickup</option>
                    <option value="delivered">Delivered / Paid</option>
                    <option value="returned">Returned</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">{t.customer} *</label>
                  <input
                    type="text"
                    value={formCustomerName}
                    onChange={(e) => setFormCustomerName(e.target.value)}
                    placeholder="Customer full name"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.phone} *</label>
                  <input
                    type="text"
                    value={formCustomerPhone}
                    onChange={(e) => setFormCustomerPhone(e.target.value)}
                    placeholder="e.g. 9847123456"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-slate-400 mb-1">{t.device} *</label>
                  <input
                    type="text"
                    value={formDeviceModel}
                    onChange={(e) => setFormDeviceModel(e.target.value)}
                    placeholder="e.g. Redmi Note 11 (Blue)"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.pattern}</label>
                  <input
                    type="text"
                    value={formPasscode}
                    onChange={(e) => setFormPasscode(e.target.value)}
                    placeholder="e.g. 1245 / L-shape"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{t.issue} *</label>
                <textarea
                  value={formIssue}
                  onChange={(e) => setFormIssue(e.target.value)}
                  rows={2}
                  placeholder="Describe crack, water damage, dead symptoms, short circuit..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">{t.quote} (₹) *</label>
                  <input
                    type="number"
                    value={formTotalQuote || ''}
                    onChange={(e) => setFormTotalQuote(Number(e.target.value))}
                    placeholder="Total ₹"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.partsCostLabel} (₹)</label>
                  <input
                    type="number"
                    value={formPartsCost || ''}
                    onChange={(e) => setFormPartsCost(Number(e.target.value))}
                    placeholder="Parts ₹"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">{t.advance} (₹)</label>
                  <input
                    type="number"
                    value={formAdvance || ''}
                    onChange={(e) => setFormAdvance(Number(e.target.value))}
                    placeholder="Advance ₹"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              {/* Profit preview */}
              <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Calculated Net Profit:</span>
                <span className="font-mono font-bold text-emerald-400">
                  +₹{Math.max(0, formTotalQuote - formPartsCost).toLocaleString('en-IN')}
                </span>
              </div>

              {/* Photos upload inside modal */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-slate-400">Intake / Board Condition Photos:</label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => triggerUpload(null, true)}
                      className="px-2 py-1 bg-slate-800 text-slate-200 rounded text-[11px] flex items-center gap-1"
                    >
                      <Camera className="w-3 h-3 text-cyan-400" />
                      Camera
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerUpload(null, false)}
                      className="px-2 py-1 bg-slate-800 text-slate-200 rounded text-[11px] flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3 text-emerald-400" />
                      Gallery
                    </button>
                  </div>
                </div>

                {formPhotos.length > 0 ? (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {formPhotos.map((photo, idx) => (
                      <div
                        key={idx}
                        className="relative group w-14 h-14 rounded-lg overflow-hidden border border-slate-700 flex-shrink-0"
                      >
                        <img
                          src={photo}
                          alt="attached"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormPhotos((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="absolute top-0.5 right-0.5 p-0.5 bg-red-600 text-white rounded-full opacity-80 hover:opacity-100"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500 italic">No photos attached yet.</p>
                )}
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Technician Bench Notes</label>
                <textarea
                  value={formTechNotes}
                  onChange={(e) => setFormTechNotes(e.target.value)}
                  rows={2}
                  placeholder="e.g. Diode reading on line 2 was 0.000V, injected 1.8V to find shorted cap C12"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white rounded-lg transition"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleSaveJob}
                disabled={!formCustomerName.trim() || !formDeviceModel.trim()}
                className="px-4 py-2 text-xs font-medium bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg transition"
              >
                {t.saveJob}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
