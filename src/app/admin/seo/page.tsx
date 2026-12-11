'use client';

import React, { useEffect, useState, useMemo } from 'react';
import {
  Globe,
  Save,
  Search,
  Plus,
  CheckCircle2,
  Loader2,
  Eye,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { api } from '@/lib/api';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import ConfirmModal from '@/components/admin/ConfirmModal';

interface SeoRecord {
  id?: string;
  _id?: string;
  pagePath: string;
  pageLabel: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImage: string;
  robots: string;
}

const DEFAULT_SITE_PAGES: Array<{ pagePath: string; pageLabel: string }> = [
  { pagePath: '/', pageLabel: 'Home Page' },
  { pagePath: '/about-us', pageLabel: 'About Us' },
  { pagePath: '/why-choose-us', pageLabel: 'Why Choose Us' },
  { pagePath: '/projects', pageLabel: 'Projects Listing' },
  { pagePath: '/blogs', pageLabel: 'Blogs & Insights' },
  { pagePath: '/careers', pageLabel: 'Careers' },
  { pagePath: '/our-awards', pageLabel: 'Awards & Recognition' },
  { pagePath: '/celebrations', pageLabel: 'Celebrations' },
  { pagePath: '/nri', pageLabel: 'NRI Services' },
  { pagePath: '/investors', pageLabel: 'Investor Relations' },
  { pagePath: '/joint-development', pageLabel: 'Joint Development' },
  { pagePath: '/channel-partners', pageLabel: 'Channel Partners' },
  { pagePath: '/our-ventures', pageLabel: 'Our Ventures' },
  { pagePath: '/industrial', pageLabel: 'Industrial & Warehousing' },
  { pagePath: '/contact-us', pageLabel: 'Contact Us' },
];

export default function AdminSeoPage() {
  const [savedItems, setSavedItems] = useState<SeoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedPath, setSelectedPath] = useState<string>('/');
  const [customPathInput, setCustomPathInput] = useState('');
  const [showCustomAdd, setShowCustomAdd] = useState(false);

  const [form, setForm] = useState<SeoRecord>({
    pagePath: '/',
    pageLabel: 'Home Page',
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    ogImage: '',
    robots: 'index, follow',
  });

  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchSeo = async () => {
    setLoading(true);
    try {
      const res = await api.get('/seo');
      if (res?.success && Array.isArray(res.data)) {
        setSavedItems(res.data);
      }
    } catch (err) {
      console.warn('Failed to fetch SEO settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeo();
  }, []);

  // Merge preset pages with any custom DB pages
  const allPages = useMemo(() => {
    const map = new Map<string, { pagePath: string; pageLabel: string; saved?: SeoRecord }>();
    DEFAULT_SITE_PAGES.forEach((p) => {
      map.set(p.pagePath, { ...p });
    });
    savedItems.forEach((item) => {
      const existing = map.get(item.pagePath);
      map.set(item.pagePath, {
        pagePath: item.pagePath,
        pageLabel: item.pageLabel || existing?.pageLabel || item.pagePath,
        saved: item,
      });
    });
    return Array.from(map.values()).filter((p) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return p.pagePath.toLowerCase().includes(q) || p.pageLabel.toLowerCase().includes(q);
    });
  }, [savedItems, search]);

  // Sync form when selectedPath or savedItems change
  useEffect(() => {
    const saved = savedItems.find((s) => s.pagePath === selectedPath);
    const preset = DEFAULT_SITE_PAGES.find((p) => p.pagePath === selectedPath);
    setSaveSuccess(false);
    setErrorMsg('');
    if (saved) {
      setForm({
        id: saved.id || saved._id,
        pagePath: saved.pagePath,
        pageLabel: saved.pageLabel || preset?.pageLabel || saved.pagePath,
        metaTitle: saved.metaTitle || '',
        metaDescription: saved.metaDescription || '',
        metaKeywords: saved.metaKeywords || '',
        ogImage: saved.ogImage || '',
        robots: saved.robots || 'index, follow',
      });
    } else {
      setForm({
        pagePath: selectedPath,
        pageLabel: preset?.pageLabel || selectedPath,
        metaTitle: '',
        metaDescription: '',
        metaKeywords: '',
        ogImage: '',
        robots: 'index, follow',
      });
    }
  }, [selectedPath, savedItems]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    setErrorMsg('');
    try {
      const res = await api.put('/seo', form);
      if (res?.success && res.data) {
        setSavedItems((prev) => {
          const exists = prev.some((i) => i.pagePath === res.data.pagePath);
          if (exists) {
            return prev.map((i) => (i.pagePath === res.data.pagePath ? res.data : i));
          }
          return [...prev, res.data];
        });
        setSaveSuccess(true);
      } else {
        setErrorMsg(res?.message || 'Failed to save SEO settings.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error saving SEO settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddCustomRoute = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customPathInput.trim();
    if (!cleaned) return;
    const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    setSelectedPath(normalized);
    setCustomPathInput('');
    setShowCustomAdd(false);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await api.delete(`/seo/${deleteTarget.id}`);
      if (res?.success) {
        setSavedItems((prev) => prev.filter((i) => (i.id || i._id) !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } catch (err) {
      console.error('Failed to delete SEO entry:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  const isPreset = DEFAULT_SITE_PAGES.some((p) => p.pagePath === form.pagePath);

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#18439a]">
              <Globe className="h-5 w-5" />
            </div>
            SEO &amp; Meta Tags Manager
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage Meta Title, Meta Description, Meta Keywords, and social preview images for every page. Updates apply live without redeploying.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCustomAdd((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs self-start sm:self-auto cursor-pointer"
        >
          <Plus className="h-4 w-4 text-[#18439a]" />
          Add Custom Route
        </button>
      </div>

      {showCustomAdd && (
        <form
          onSubmit={handleAddCustomRoute}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <input
            type="text"
            value={customPathInput}
            onChange={(e) => setCustomPathInput(e.target.value)}
            placeholder="e.g., /projects/kpn-marvel-township or /custom-page"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2 text-sm focus:bg-white focus:border-[#18439a] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#18439a] px-5 py-2 text-sm font-semibold text-white hover:bg-[#123479] cursor-pointer"
          >
            Edit Route SEO
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Route List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pages..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-9 pr-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#18439a] focus:outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-[#18439a]" />
            </div>
          ) : (
            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
              {allPages.map((page) => {
                const isSelected = selectedPath === page.pagePath;
                const isConfigured = Boolean(page.saved?.metaTitle || page.saved?.metaDescription || page.saved?.metaKeywords);
                return (
                  <button
                    key={page.pagePath}
                    type="button"
                    onClick={() => setSelectedPath(page.pagePath)}
                    className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected ? 'bg-blue-50/70 border-l-4 border-l-[#18439a]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className={`text-sm font-bold truncate ${isSelected ? 'text-[#18439a]' : 'text-slate-900'}`}>
                        {page.pageLabel}
                      </p>
                      <p className="text-[11px] text-slate-400 font-mono truncate mt-0.5">
                        {page.pagePath}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isConfigured
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {isConfigured ? 'Custom' : 'Default'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: SEO Editor & Google Preview */}
        <div className="lg:col-span-8 space-y-6">
          <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{form.pageLabel}</h2>
                <p className="text-xs text-slate-400 font-mono">{form.pagePath}</p>
              </div>

              {form.id && !isPreset && (
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ id: form.id!, title: form.pagePath })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer self-start sm:self-auto"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete Custom SEO
                </button>
              )}
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            {saveSuccess && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                SEO settings saved for {form.pagePath}!
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Meta Title
                </label>
                <span className={`text-[11px] font-medium ${form.metaTitle.length > 60 ? 'text-amber-600' : 'text-slate-400'}`}>
                  {form.metaTitle.length} / 60 chars
                </span>
              </div>
              <input
                type="text"
                value={form.metaTitle}
                onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                placeholder="e.g., DTCP & RERA Approved Plots in Chennai | KPN Promoters"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#18439a] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Meta Description
                </label>
                <span className={`text-[11px] font-medium ${form.metaDescription.length > 160 ? 'text-amber-600' : 'text-slate-400'}`}>
                  {form.metaDescription.length} / 160 chars
                </span>
              </div>
              <textarea
                rows={3}
                value={form.metaDescription}
                onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                placeholder="e.g., Explore clear-title residential plots and gated communities across Guduvancherry, Chengalpattu, and Chennai with KPN Promoters."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#18439a] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Meta Keywords <span className="text-slate-400 font-normal normal-case">(comma-separated)</span>
              </label>
              <textarea
                rows={2}
                value={form.metaKeywords}
                onChange={(e) => setForm({ ...form, metaKeywords: e.target.value })}
                placeholder="e.g., plots in chennai, dtcp approved plots, kpn promoters, guduvancherry plots"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#18439a] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Search Engine Indexing (Robots)
              </label>
              <Select
                value={form.robots}
                onValueChange={(val) => setForm({ ...form, robots: val })}
              >
                <SelectTrigger className="w-full h-10 rounded-xl border-slate-200 bg-white px-4 text-sm font-medium text-slate-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="index, follow">index, follow (Recommended)</SelectItem>
                  <SelectItem value="noindex, follow">noindex, follow</SelectItem>
                  <SelectItem value="index, nofollow">index, nofollow</SelectItem>
                  <SelectItem value="noindex, nofollow">noindex, nofollow</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#18439a] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#123479] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save SEO Settings
              </button>
            </div>
          </form>

          {/* Google Search Snippet Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Eye className="h-3.5 w-3.5 text-[#18439a]" />
              Google Search Preview
            </div>
            <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4 space-y-1">
              <p className="text-xs text-slate-500">
                https://kpnpromoters.in{form.pagePath === '/' ? '' : form.pagePath}
              </p>
              <p className="text-lg font-medium text-[#1a0dab] leading-snug">
                {form.metaTitle || `${form.pageLabel} | KPN Promoters`}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                {form.metaDescription ||
                  'Landmark real estate projects that deliver lasting value to investors and communities.'}
              </p>
              {form.metaKeywords && (
                <p className="text-[11px] text-slate-400 pt-1 flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Keywords: {form.metaKeywords}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Delete Custom SEO Route"
        message={`Are you sure you want to delete custom SEO settings for "${deleteTarget?.title}"?`}
        confirmText="Delete"
        isLoading={isDeleting}
      />
    </div>
  );
}
