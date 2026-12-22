import React from 'react';
import { Award, ShieldCheck, GraduationCap, FileCheck2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const iconMap: Record<string, React.ReactNode> = {
  cswa: <ShieldCheck className="w-5 h-5 text-[#ef4444]" aria-hidden="true" />,
  'ansys-discovery': (
    <FileCheck2 className="w-5 h-5 text-[#ef4444]" aria-hidden="true" />
  ),
  'mathworks-onramps': (
    <GraduationCap className="w-5 h-5 text-[#ef4444]" aria-hidden="true" />
  ),
  'fmae-motostudent': (
    <Award className="w-5 h-5 text-[#ef4444]" aria-hidden="true" />
  ),
  'festo-training': (
    <GraduationCap className="w-5 h-5 text-[#ef4444]" aria-hidden="true" />
  ),
};

const Certificates: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      <div className="max-w-2xl mb-12">
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#f1f5f9]">
          Credentials &amp; Recognition
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#9aa5b4] leading-relaxed">
          Certifications, industrial training, and competition achievements listed on the resume.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROFILE.credentials.map((cred) => (
          <article
            key={cred.id}
            className="p-6 sm:p-8 rounded-2xl bg-[#111419] border border-[#232933] flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#171b22] border border-[#232933] flex items-center justify-center">
                  {iconMap[cred.id] ?? (
                    <Award className="w-5 h-5 text-[#ef4444]" aria-hidden="true" />
                  )}
                </div>
                <span className="text-xs text-[#9aa5b4] font-mono tabular-nums">
                  {cred.date}
                </span>
              </div>

              <div>
                <p className="text-xs text-[#9aa5b4] mb-1">
                  {cred.category} <span aria-hidden="true" className="mx-1.5 text-[#6e7a8a]">·</span> {cred.issuer}
                </p>
                <h2 className="font-display text-xl font-bold tracking-tight text-[#f1f5f9]">
                  {cred.title}
                </h2>
                <p className="text-sm text-[#cbd5e1] mt-2 leading-relaxed">
                  {cred.detail}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
