import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Send, Loader2, Mail, Phone, MapPin } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';
import { useNavigate } from 'react-router-dom';
import { PROFILE } from '../../data/portfolio';
import { safeHref } from '../../lib/utils';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [state, handleSubmit] = useForm('mjgerdvp');
  const navigate = useNavigate();

  useEffect(() => {
    if (state.succeeded) {
      onClose();
      navigate('/thanks');
    }
  }, [state.succeeded, navigate, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#111419] border border-[#232933] rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f1f5f9]"
                >
                  Get in touch
                </h2>
                <p className="text-sm text-[#9aa5b4] mt-1">
                  Open to mechanical, automotive, embedded systems, and robotics roles.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="p-2 -mr-2 -mt-2 text-[#9aa5b4] hover:text-[#f1f5f9] rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-6 mb-6 border-b border-[#232933] text-xs text-[#9aa5b4]">
              <a
                href={safeHref(`mailto:${PROFILE.email}`)}
                className="inline-flex items-center gap-1.5 hover:text-[#f1f5f9] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#ef4444]" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <a
                href={safeHref(`tel:${PROFILE.phone.replace(/\s+/g, '')}`)}
                className="inline-flex items-center gap-1.5 hover:text-[#f1f5f9] transition-colors font-mono tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#ef4444]" aria-hidden="true" />
                {PROFILE.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#6e7a8a]" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#e2e8f0]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Your name"
                    className="w-full bg-[#090b0e] border border-[#232933] rounded-lg px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#6e7a8a] focus:border-[#ef4444] focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#e2e8f0]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="w-full bg-[#090b0e] border border-[#232933] rounded-lg px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#6e7a8a] focus:border-[#ef4444] focus:outline-none transition-colors"
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="text-xs text-red-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#e2e8f0]">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  name="purpose"
                  required
                  className="w-full bg-[#090b0e] border border-[#232933] rounded-lg px-3.5 py-2.5 text-sm text-[#f1f5f9] focus:border-[#ef4444] focus:outline-none transition-colors"
                >
                  <option value="Internship / Role">Internship or full-time role</option>
                  <option value="Project Collaboration">Project collaboration</option>
                  <option value="Technical Question">Technical question</option>
                  <option value="General">General message</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#e2e8f0]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={3000}
                  placeholder="Share details about the opportunity or project."
                  className="w-full bg-[#090b0e] border border-[#232933] rounded-lg px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#6e7a8a] focus:border-[#ef4444] focus:outline-none transition-colors resize-y min-h-[110px]"
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="text-xs text-red-400"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#9aa5b4] hover:text-[#f1f5f9] rounded-lg transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap min-h-[44px]"
                >
                  {state.submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
