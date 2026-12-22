import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, Mail, Phone } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { ProjectImageFrame } from '../components/ui/ProjectImageFrame';
import Hero from '../components/ui/animated-shader-hero';
import { safeHref } from '../lib/utils';

interface HomeProps {
  onOpenContact: () => void;
}

const Home: React.FC<HomeProps> = ({ onOpenContact }) => {
  const navigate = useNavigate();
  const leadProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  return (
    <div className="bg-[#090b0e]">
      {/* Original Animated Shader Hero */}
      <Hero
        headline={{ line1: 'RANBEER', line2: 'RAJA' }}
        subtitle="Mechanical Engineering, Race Chassis & Embedded Systems"
        buttons={{
          primary: {
            text: 'View Projects',
            onClick: () => navigate('/projects'),
          },
          secondary: {
            text: 'View Resume',
            onClick: () => navigate('/resume'),
          },
        }}
      />

      {/* Verified Metrics Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
          {PROFILE.keyFacts.map((fact) => (
            <div key={fact.label}>
              <div className="font-mono text-2xl sm:text-3xl font-medium text-[#f1f5f9] tabular-nums tracking-tight">
                {fact.value}
              </div>
              <div className="text-sm font-medium text-[#e2e8f0] mt-1">
                {fact.label}
              </div>
              <div className="text-xs text-[#6e7a8a] mt-0.5">
                {fact.context}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Projects Bento Grid */}
      <section className="border-t border-[#232933] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#f1f5f9]">
                Selected Engineering Work
              </h2>
              <p className="text-sm sm:text-base text-[#9aa5b4] mt-2 max-w-2xl">
                Mechanical, embedded, robotics, vision, and Linux builds with documented architecture, measured results, and stated limitations.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f1f5f9] hover:text-[#ef4444] transition-colors whitespace-nowrap shrink-0"
            >
              View all 5 projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Wide Featured Card */}
            <Link
              to={`/projects/${leadProject.slug}`}
              className="group md:col-span-2 bg-[#111419] border border-[#232933] hover:border-[#323a47] rounded-2xl overflow-hidden flex flex-col transition-colors"
            >
              <div className="aspect-[16/9] md:aspect-[21/10] w-full overflow-hidden border-b border-[#232933]">
                <ProjectImageFrame
                  src={leadProject.thumbnail}
                  alt={leadProject.thumbnailAlt}
                  fallbackTitle={leadProject.title}
                  category={leadProject.category}
                  projectId={leadProject.id}
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="text-xs text-[#9aa5b4] mb-2">
                    {leadProject.category} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> {leadProject.year}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#f1f5f9] group-hover:text-[#ef4444] transition-colors">
                    {leadProject.title}
                  </h3>
                  <p className="text-sm text-[#9aa5b4] mt-2 leading-relaxed max-w-2xl">
                    {leadProject.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#232933] text-xs">
                  <span className="text-[#cbd5e1] truncate">{leadProject.outcomeLine}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#ef4444] whitespace-nowrap shrink-0">
                    Read case study <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Secondary projects */}
            {secondaryProjects.map((project) => (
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
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#f1f5f9] group-hover:text-[#ef4444] transition-colors">
                      {project.shortTitle}
                    </h3>
                    <p className="text-sm text-[#9aa5b4] mt-2 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#e2e8f0] group-hover:text-[#ef4444] transition-colors">
                    Read case study <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section
        id="experience"
        className="border-t border-[#232933] py-16 sm:py-20 lg:py-24 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#f1f5f9]">
                Experience &amp; Education
              </h2>
              <p className="text-sm sm:text-base text-[#9aa5b4] mt-3 leading-relaxed">
                Formula/MotoStudent motorsport engineering and EV powertrain compliance alongside B.Tech coursework in Mumbai.
              </p>
            </div>

            {PROFILE.education.map((edu) => (
              <div key={edu.institution} className="pt-6 border-t border-[#232933]">
                <p className="font-mono text-xs text-[#9aa5b4] tabular-nums">
                  {edu.period} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> {edu.location}
                </p>
                <h3 className="font-display text-lg font-bold text-[#f1f5f9] mt-1.5">
                  {edu.institution}
                </h3>
                <p className="text-sm font-medium text-[#e2e8f0] mt-1">
                  {edu.degree}
                </p>
                <p className="text-sm text-[#9aa5b4] mt-2 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 divide-y divide-[#232933] border-y border-[#232933]">
            {PROFILE.experience.map((item) => (
              <article key={item.id} className="py-8 first:pt-6 last:pb-6 lg:first:pt-0 lg:border-t-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#f1f5f9]">
                    {item.organization}
                  </h3>
                  <span className="font-mono text-xs text-[#9aa5b4] tabular-nums whitespace-nowrap">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#ef4444] mt-1">
                  {item.role} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> <span className="text-[#9aa5b4] font-normal">{item.location}</span>
                </p>
                <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] text-[#cbd5e1] leading-relaxed">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#6e7a8a] shrink-0 mt-2.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills & Training */}
      <section className="border-t border-[#232933] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#f1f5f9]">
                Technical Skills &amp; Training
              </h2>
              <p className="text-sm sm:text-base text-[#9aa5b4] mt-2">
                Core tooling across mechanical CAD/FEA, embedded hardware, and Linux systems.
              </p>
            </div>
            <Link
              to="/certificates"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f1f5f9] hover:text-[#ef4444] transition-colors whitespace-nowrap shrink-0"
            >
              View credentials
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pb-10 border-b border-[#232933]">
            {PROFILE.skillGroups.map((group) => (
              <div key={group.label} className="space-y-3">
                <h3 className="font-display text-base font-bold text-[#f1f5f9]">
                  {group.label}
                </h3>
                <p className="text-sm text-[#9aa5b4] leading-7">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#f1f5f9]">
                {PROFILE.training.title}
              </h3>
              <p className="text-sm text-[#9aa5b4] mt-1">
                {PROFILE.training.provider} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> {PROFILE.training.topics}
              </p>
            </div>
            <span className="font-mono text-xs text-[#9aa5b4] tabular-nums whitespace-nowrap shrink-0">
              {PROFILE.training.date}
            </span>
          </div>
        </div>
      </section>

      {/* Contact Band */}
      <section className="border-t border-[#232933] py-16 sm:py-20 lg:py-24 bg-[#111419]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#f1f5f9]">
              Available for engineering internships and hardware collaborations.
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9aa5b4]">
              <a
                href={safeHref(`mailto:${PROFILE.email}`)}
                className="inline-flex items-center gap-2 hover:text-[#f1f5f9] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#ef4444]" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <a
                href={safeHref(`tel:${PROFILE.phone.replace(/\s+/g, '')}`)}
                className="inline-flex items-center gap-2 hover:text-[#f1f5f9] transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#ef4444]" aria-hidden="true" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
            >
              Send a Message
            </button>
            <a
              href={safeHref(PROFILE.portfolioPdfPath)}
              download="Ranbeer_Raja_Engineering_Portfolio.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#323a47] text-[#f1f5f9] hover:border-[#ef4444] hover:text-[#ef4444] text-sm font-medium rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              Portfolio PDF
            </a>
            <Link
              to="/resume"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#323a47] text-[#f1f5f9] hover:border-[#ef4444] hover:text-[#ef4444] text-sm font-medium rounded-lg transition-colors whitespace-nowrap min-h-[44px]"
            >
              View Resume
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
