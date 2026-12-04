import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Play, X } from 'lucide-react';
import { BentoCard } from './ui/BentoCard';
import { CmsImage } from './ui/CmsImage';
import type { ProjectItem } from '../types/database';

function TikTokIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const categories = [
  'All',
  'Social Media Designs',
  'Branding',
  'Content Creation',
  'Marketing Campaigns',
];

type FeaturedWorkProps = {
  projects?: ProjectItem[];
};

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  const items = projects ?? [];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTikTokProject, setActiveTikTokProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeTikTokProject?.tiktok_embed_html) return;
    const scriptId = 'tiktok-embed-script';
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (existing) {
      existing.remove();
    }
    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    document.body.appendChild(script);
  }, [activeTikTokProject]);

  const filtered = items.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#f6b7d2]">
            <span className="h-px w-10 bg-[#f04796]" />
            Featured Work
          </div>
          <h2 className="mt-5 font-display text-4xl text-white sm:text-5xl lg:text-6xl">
            Case studies that moved the needle
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#f04796] text-[#0d0d0f] shadow-[0_0_20px_rgba(240,71,150,0.35)]'
                  : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[28px] border border-white/10 bg-[#141414] p-12 text-center text-white/60">
          No case studies in this category yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <BentoCard
              key={project.id || project.title}
              as="article"
              radius={28}
              glowColor="#f04796"
              className="group flex flex-col justify-between overflow-hidden bg-[#141414]"
            >
              <div>
                <div className="relative overflow-hidden aspect-video bg-[#0d0d0f]">
                  <CmsImage
                    src={project.cover_image_url}
                    fallbackSrc="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {project.category && (
                    <span className="absolute top-3 left-3 rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white">
                      {project.category}
                    </span>
                  )}
                  {project.tiktok_url && (
                    <>
                      <span
                        title="TikTok Video"
                        className="absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white shadow-sm"
                      >
                        <TikTokIcon className="h-3.5 w-3.5 text-[#f6b7d2]" />
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTikTokProject(project)}
                        aria-label={`Play ${project.title} TikTok video`}
                        className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/35 cursor-pointer"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/65 backdrop-blur-md border border-white/25 text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:border-[#f04796] group-hover:bg-[#f04796] group-hover:text-[#0d0d0f]">
                          <Play size={18} className="ml-0.5 fill-current" />
                        </span>
                      </button>
                    </>
                  )}
                </div>

                <div className="p-6">
                  {project.result_metric && (
                    <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#f6b7d2]">
                      {project.result_metric}
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-white group-hover:text-[#f6b7d2] transition">
                    {project.title}
                  </h3>

                  {project.client_name && (
                    <div className="mt-1 text-xs text-white/50">
                      Client: <span className="text-white/80 font-medium">{project.client_name}</span>
                      {project.industry ? ` • ${project.industry}` : ''}
                    </div>
                  )}

                  <p className="mt-3 text-sm leading-6 text-white/70 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Verified deliverables tags */}
                  {Array.isArray(project.verified_results) && project.verified_results.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.verified_results.map((bullet, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 rounded-md bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-white/80"
                        >
                          <CheckCircle2 size={10} className="text-emerald-400" />
                          {bullet}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 pt-0">
                {project.tiktok_url ? (
                  <a
                    href={project.tiktok_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f04796] px-4 py-2 text-xs font-bold text-[#0d0d0f] shadow-[0_0_20px_rgba(240,71,150,0.3)] transition hover:bg-[#ff6ab3]"
                  >
                    See the Work
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <a
                    href={project.case_study_url || '#contact'}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#f6b7d2] transition hover:text-white"
                  >
                    View Case Study
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </BentoCard>
          ))}
        </div>
      )}

      {/* TikTok Video Embed Modal */}
      {activeTikTokProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveTikTokProject(null)}
        >
          <div
            className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-[28px] border border-white/15 bg-[#141414] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f6b7d2]">
                  <TikTokIcon className="h-3.5 w-3.5" />
                  TikTok Showcase
                </div>
                <h3 className="mt-1 truncate text-base font-bold text-white">
                  {activeTikTokProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTikTokProject(null)}
                aria-label="Close video modal"
                className="rounded-full border border-white/10 bg-white/5 p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {activeTikTokProject.tiktok_embed_html ? (
              <div
                className="flex justify-center overflow-hidden rounded-2xl bg-black/40 p-2"
                dangerouslySetInnerHTML={{ __html: activeTikTokProject.tiktok_embed_html }}
              />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f]">
                <CmsImage
                  src={activeTikTokProject.cover_image_url}
                  fallbackSrc="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                  alt={activeTikTokProject.title}
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}

            <div className="mt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveTikTokProject(null)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                Close
              </button>
              <a
                href={activeTikTokProject.tiktok_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f04796] px-4 py-2 text-xs font-bold text-[#0d0d0f] shadow-[0_0_20px_rgba(240,71,150,0.3)] transition hover:bg-[#ff6ab3]"
              >
                Open on TikTok
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
