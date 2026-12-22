import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Search, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { ProjectCategory } from '../types';
import { ProjectImageFrame } from '../components/ui/ProjectImageFrame';
import { safeHref } from '../lib/utils';

const Projects: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Object.values(ProjectCategory)];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tools.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f1f5f9]">
            Projects
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#9aa5b4] leading-relaxed">
            Five documented builds spanning race motorcycle chassis engineering, embedded IMU telemetry, servo-driven robotics, computer vision, and self-hosted Linux infrastructure.
          </p>
        </div>
        <a
          href={safeHref(PROFILE.portfolioPdfPath)}
          download="Ranbeer_Raja_Engineering_Portfolio.pdf"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <Download className="w-4 h-4" />
          Download Portfolio (PDF)
        </a>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#232933]">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex items-center gap-1 p-1 bg-[#111419] border border-[#232933] rounded-lg overflow-x-auto max-w-full"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                  active
                    ? 'bg-[#f1f5f9] text-[#090b0e]'
                    : 'text-[#9aa5b4] hover:text-[#f1f5f9]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#6e7a8a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tools"
            aria-label="Search projects or tools"
            className="w-full bg-[#111419] border border-[#232933] rounded-lg pl-10 pr-9 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#6e7a8a] focus:border-[#ef4444] focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6e7a8a] hover:text-[#f1f5f9]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-[#232933] rounded-2xl bg-[#111419]">
          <p className="text-base font-medium text-[#f1f5f9]">
            No projects match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-[#ef4444] hover:text-[#f87171]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group bg-[#111419] border border-[#232933] hover:border-[#323a47] rounded-2xl overflow-hidden flex flex-col transition-colors"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#232933]">
                <ProjectImageFrame
                  src={project.thumbnail}
                  alt={project.thumbnailAlt}
                  fallbackTitle={project.shortTitle}
                  category={project.category}
                  projectId={project.id}
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="text-xs text-[#9aa5b4] mb-2">
                    {project.category} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> {project.year}
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#f1f5f9] group-hover:text-[#ef4444] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#9aa5b4] mt-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#232933] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#6e7a8a] truncate">
                    {project.tools.slice(0, 3).join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#e2e8f0] group-hover:text-[#ef4444] whitespace-nowrap shrink-0">
                    Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
