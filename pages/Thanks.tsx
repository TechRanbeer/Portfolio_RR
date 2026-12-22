import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';

const Thanks: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 sm:px-6 py-20">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#111419] border border-[#232933] flex items-center justify-center text-[#ef4444]">
          <Check className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f1f5f9]">
            Message received
          </h1>
          <p className="text-sm sm:text-base text-[#9aa5b4] leading-relaxed">
            Thanks for reaching out. I will review your message and respond as soon as possible.
          </p>
        </div>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white rounded-lg text-sm font-semibold transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#323a47] text-[#e2e8f0] hover:border-[#ef4444] hover:text-[#ef4444] rounded-lg text-sm font-medium transition-colors min-h-[44px]"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Thanks;