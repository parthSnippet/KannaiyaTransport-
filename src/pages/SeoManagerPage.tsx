import { useState } from 'react';
import { Check, Copy, RotateCcw, Save } from 'lucide-react';
import {
  DEFAULT_SEO_CONFIG,
  PageSeoEntry,
  RoutePath,
  SeoConfigMap,
} from '../config/seoConfig';
import { SafeImage } from '../components/SafeImage';

interface SeoManagerPageProps {
  seo: PageSeoEntry;
  seoConfig: SeoConfigMap;
  onUpdateConfig: (next: SeoConfigMap) => void;
  onResetConfig: () => void;
}

const EDITABLE_ROUTES: RoutePath[] = [
  '/',
  '/services',
  '/fleet',
  '/branches',
  '/about',
  '/contact',
  '/seo-manager',
];

export function SeoManagerPage({
  seo,
  seoConfig,
  onUpdateConfig,
  onResetConfig,
}: SeoManagerPageProps) {
  const [selectedRoute, setSelectedRoute] = useState<RoutePath>('/');
  const [draft, setDraft] = useState<SeoConfigMap>(seoConfig);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const currentEntry = draft[selectedRoute];

  const handleFieldChange = (field: keyof PageSeoEntry, value: string) => {
    setDraft((prev) => ({
      ...prev,
      [selectedRoute]: {
        ...prev[selectedRoute],
        [field]: value,
      },
    }));
    setSavedNotice(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig(draft);
    setSavedNotice(true);
  };

  const handleReset = () => {
    onResetConfig();
    setDraft(DEFAULT_SEO_CONFIG);
    setSavedNotice(false);
  };

  const handleCopyConfig = async () => {
    const codeSnippet = `export const DEFAULT_SEO_CONFIG = ${JSON.stringify(draft, null, 2)};`;
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard blocked in sandbox fallback ignored
    }
  };

  const titleLen = currentEntry.title.length;
  const descLen = currentEntry.description.length;

  return (
    <div className="bg-[#F8F9FA]">
      <section className="bg-[#0F2D4A] text-white py-12 sm:py-16 border-b border-[#9FADD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium text-[#9FADD6]">
            Centralized Metadata &amp; Search Snippet Editor
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance' }}
          >
            {seo.h1}
          </h1>
          <p className="text-sm sm:text-base text-[#9FADD6] max-w-2xl leading-relaxed">
            Edit any route’s <code className="font-mono text-white">&lt;title&gt;</code>,{' '}
            <code className="font-mono text-white">meta description</code>, OpenGraph card, and{' '}
            <code className="font-mono text-white">&lt;h1&gt;</code> heading. Changes update live{' '}
            <code className="font-mono text-white">&lt;head&gt;</code> tags immediately and can be
            exported to <code className="font-mono text-white">src/config/seoConfig.ts</code>.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Route Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select page route to edit SEO"
          className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#0F2D4A]/12"
        >
          {EDITABLE_ROUTES.map((route) => {
            const active = selectedRoute === route;
            return (
              <button
                key={route}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedRoute(route)}
                className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F2D4A] text-white'
                    : 'text-[#0F2D4A]/75 hover:text-[#0F2D4A] hover:bg-[#F8F9FA]'
                }`}
              >
                {draft[route].label} ({route})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Editor */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-7 bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#0F2D4A]/10 pb-4">
              <h2 className="font-display text-xl font-bold text-[#0F2D4A]">
                Editing Route: <span className="font-mono text-base">{selectedRoute}</span>
              </h2>
              <span className="text-xs font-mono text-[#0F2D4A]/65">
                Schema: {currentEntry.schemaType}
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="seo-title" className="text-xs font-semibold text-[#0F2D4A]">
                  Page Title (&lt;title&gt;)
                </label>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    titleLen >= 30 && titleLen <= 60 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {titleLen} / 60 chars (optimal 30–60)
                </span>
              </div>
              <input
                id="seo-title"
                type="text"
                value={currentEntry.title}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="seo-desc" className="text-xs font-semibold text-[#0F2D4A]">
                  Meta Description
                </label>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    descLen >= 120 && descLen <= 160 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {descLen} / 160 chars (optimal 120–160)
                </span>
              </div>
              <textarea
                id="seo-desc"
                rows={3}
                value={currentEntry.description}
                onChange={(e) => handleFieldChange('description', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
              />
            </div>

            <div>
              <label htmlFor="seo-h1" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
                Primary Page Heading (&lt;h1&gt;)
              </label>
              <input
                id="seo-h1"
                type="text"
                value={currentEntry.h1}
                onChange={(e) => handleFieldChange('h1', e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#0F2D4A]/10">
              <div>
                <label htmlFor="seo-og-title" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
                  OpenGraph Title (og:title)
                </label>
                <input
                  id="seo-og-title"
                  type="text"
                  value={currentEntry.ogTitle}
                  onChange={(e) => handleFieldChange('ogTitle', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
                />
              </div>
              <div>
                <label htmlFor="seo-keywords" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
                  Meta Keywords
                </label>
                <input
                  id="seo-keywords"
                  type="text"
                  value={currentEntry.keywords}
                  onChange={(e) => handleFieldChange('keywords', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="seo-og-desc" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
                OpenGraph Description (og:description)
              </label>
              <textarea
                id="seo-og-desc"
                rows={2}
                value={currentEntry.ogDescription}
                onChange={(e) => handleFieldChange('ogDescription', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Save &amp; Apply Live Tags</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyConfig}
                  className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F2D4A] bg-[#9FADD6]/25 hover:bg-[#9FADD6]/40 rounded-lg transition-colors duration-150 whitespace-nowrap"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Copied Config' : 'Copy Config JSON'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F2D4A]/70 hover:text-[#0F2D4A]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            </div>

            {savedNotice && (
              <p className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                Saved! Document &lt;title&gt;, meta description, OG tags, and JSON-LD are updated.
              </p>
            )}
          </form>

          {/* Live SERP & Social Card Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#0F2D4A]/65">
                Google Search Result Preview
              </p>
              <div className="space-y-1">
                <p className="text-xs text-[#0F2D4A]/70 truncate">
                  https://kanaiyatransport.com{selectedRoute === '/' ? '' : selectedRoute}
                </p>
                <p className="text-lg font-medium text-[#1A0DAB] leading-snug">
                  {currentEntry.title}
                </p>
                <p className="text-sm text-[#4D5156] leading-relaxed">
                  {currentEntry.description}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#0F2D4A]/12 rounded-2xl overflow-hidden">
              <div className="px-6 py-3 border-b border-[#0F2D4A]/10">
                <p className="text-xs font-semibold text-[#0F2D4A]/65">
                  OpenGraph Social Share Card Preview
                </p>
              </div>
              <div className="aspect-video bg-[#0F2D4A]">
                <SafeImage
                  src={currentEntry.ogImage}
                  alt={currentEntry.ogTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1 bg-[#F8F9FA]">
                <p className="text-xs text-[#0F2D4A]/60 font-mono">kanaiyatransport.com</p>
                <p className="font-display text-base font-bold text-[#0F2D4A]">
                  {currentEntry.ogTitle}
                </p>
                <p className="text-xs text-[#0F2D4A]/75 leading-relaxed">
                  {currentEntry.ogDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
