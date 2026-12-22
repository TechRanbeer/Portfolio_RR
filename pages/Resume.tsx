import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Printer, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { safeHref } from '../lib/utils';

const Resume: React.FC = () => {
  const highlightedProjects = PROJECTS.filter((p) =>
    ['flash-telemetry', 'six-actuator-arm', 'ai-vision-camera', 'rpi-nas'].includes(p.id)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 no-print">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f1f5f9]">
            Resume
          </h1>
          <p className="text-sm text-[#9aa5b4] mt-1">
            View inline, print cleanly, or download the resume and full portfolio PDFs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#323a47] text-[#e2e8f0] hover:border-[#ef4444] hover:text-[#ef4444] rounded-lg text-sm font-medium transition-colors whitespace-nowrap min-h-[44px]"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
          <a
            href={safeHref(PROFILE.portfolioPdfPath)}
            download="Ranbeer_Raja_Engineering_Portfolio.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#323a47] text-[#e2e8f0] hover:border-[#ef4444] hover:text-[#ef4444] rounded-lg text-sm font-medium transition-colors whitespace-nowrap min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            Portfolio PDF
          </a>
          <a
            href={safeHref(PROFILE.resumePdfPath)}
            download="Ranbeer_Raja_Engineering_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white rounded-lg text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            Resume PDF
          </a>
        </div>
      </div>

      {/* Print-ready Resume Sheet */}
      <article className="print-sheet bg-[#111419] border border-[#232933] rounded-2xl p-6 sm:p-10 lg:p-12 space-y-10">
        {/* Header */}
        <header className="print-rule pb-8 border-b border-[#232933] space-y-3">
          <h2 className="print-ink font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f1f5f9]">
            {PROFILE.fullName}
          </h2>
          <div className="print-muted flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#9aa5b4]">
            <a
              href={safeHref(`tel:${PROFILE.phone.replace(/\s+/g, '')}`)}
              className="inline-flex items-center gap-1.5 hover:text-[#f1f5f9] font-mono tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#ef4444] no-print" aria-hidden="true" />
              {PROFILE.phone}
            </a>
            <a
              href={safeHref(`mailto:${PROFILE.email}`)}
              className="inline-flex items-center gap-1.5 hover:text-[#f1f5f9]"
            >
              <Mail className="w-3.5 h-3.5 text-[#ef4444] no-print" aria-hidden="true" />
              {PROFILE.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#6e7a8a] no-print" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-[#ef4444]">
            <a
              href={safeHref(PROFILE.linkedinUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              linkedin.com/in/ranbeerraja
            </a>
            <a
              href={safeHref(PROFILE.githubUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              github.com/TechRanbeer
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="space-y-2.5">
          <h3 className="print-ink print-rule font-display text-sm font-bold text-[#f1f5f9] pb-1.5 border-b border-[#232933]">
            Professional Summary
          </h3>
          <p className="print-muted text-sm leading-relaxed text-[#cbd5e1]">
            {PROFILE.summary}
          </p>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h3 className="print-ink print-rule font-display text-sm font-bold text-[#f1f5f9] pb-1.5 border-b border-[#232933]">
            Education
          </h3>
          {PROFILE.education.map((edu) => (
            <div key={edu.institution} className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <p className="print-ink font-semibold text-sm sm:text-base text-[#f1f5f9]">
                  {edu.institution}
                </p>
                <span className="print-muted text-xs text-[#9aa5b4]">
                  {edu.location} <span aria-hidden="true" className="mx-1">·</span> {edu.period}
                </span>
              </div>
              <p className="print-muted text-sm text-[#e2e8f0]">{edu.degree}</p>
              <p className="print-muted text-xs sm:text-sm text-[#9aa5b4]">
                {edu.details}
              </p>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section className="space-y-5">
          <h3 className="print-ink print-rule font-display text-sm font-bold text-[#f1f5f9] pb-1.5 border-b border-[#232933]">
            Experience
          </h3>
          <div className="space-y-6">
            {PROFILE.experience.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <p className="print-ink font-semibold text-sm sm:text-base text-[#f1f5f9]">
                      {exp.organization}
                    </p>
                    <p className="print-muted text-xs sm:text-sm text-[#ef4444]">
                      {exp.role}
                    </p>
                  </div>
                  <span className="print-muted text-xs font-mono tabular-nums text-[#9aa5b4] whitespace-nowrap">
                    {exp.location} <span aria-hidden="true" className="mx-1">·</span> {exp.period}
                  </span>
                </div>
                <ul className="print-muted space-y-1.5 text-sm text-[#cbd5e1] leading-relaxed list-disc pl-5">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Key Resume Projects */}
        <section className="space-y-5">
          <h3 className="print-ink print-rule font-display text-sm font-bold text-[#f1f5f9] pb-1.5 border-b border-[#232933]">
            Selected Projects
          </h3>
          <div className="space-y-5">
            {highlightedProjects.map((p) => (
              <div key={p.id} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <Link
                    to={`/projects/${p.slug}`}
                    className="print-ink inline-flex items-center gap-1 font-semibold text-sm sm:text-base text-[#f1f5f9] hover:text-[#ef4444] transition-colors"
                  >
                    {p.title}
                    <ArrowUpRight className="w-3.5 h-3.5 no-print" aria-hidden="true" />
                  </Link>
                  <span className="print-muted text-xs font-mono tabular-nums text-[#9aa5b4] whitespace-nowrap">
                    {p.year}
                  </span>
                </div>
                <p className="print-muted text-sm text-[#cbd5e1] leading-relaxed">
                  {p.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="space-y-4">
          <h3 className="print-ink print-rule font-display text-sm font-bold text-[#f1f5f9] pb-1.5 border-b border-[#232933]">
            Technical Skills
          </h3>
          <div className="space-y-2.5 text-sm">
            {PROFILE.skillGroups.map((g) => (
              <p key={g.label} className="print-muted text-[#cbd5e1] leading-relaxed">
                <strong className="print-ink text-[#f1f5f9] font-semibold">
                  {g.label}:
                </strong>{' '}
                {g.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        {/* Certifications & Training */}
        <section className="space-y-3">
          <h3 className="print-ink print-rule font-display text-sm font-bold text-[#f1f5f9] pb-1.5 border-b border-[#232933]">
            Certifications &amp; Training
          </h3>
          <ul className="print-muted space-y-1.5 text-sm text-[#cbd5e1] leading-relaxed list-disc pl-5">
            {PROFILE.credentials.map((cred) => (
              <li key={cred.id}>
                <strong className="print-ink text-[#f1f5f9] font-semibold">
                  {cred.title}
                </strong>{' '}
                — {cred.issuer} ({cred.date})
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
};

export default Resume;
