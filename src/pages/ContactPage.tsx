import React, { useState } from 'react';
import {
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  ExternalLink,
  AlertCircle,
  FileText
} from 'lucide-react';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  BotanicalSprig,
  CornerFlourishes,
  ScallopedLabelButton
} from '../components/VintageOrnaments';
import { RESUME_URL } from '../data/links';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [acknowledgementSent, setAcknowledgementSent] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kosiamamchukwu@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMailtoUrl = () => {
    const subj = formData.subject || `Inquiry from ${formData.name || 'Portfolio Visitor'}`;
    const body = `Name: ${formData.name || 'Not provided'}\nEmail: ${formData.email || 'Not provided'}\n\nMessage:\n${formData.message || ''}`;
    return `mailto:kosiamamchukwu@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanSubject = formData.subject.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    if (cleanName.length < 2) {
      setError('Please enter a valid name (at least 2 characters).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (cleanMessage.length < 10) {
      setError('Please provide a slightly more descriptive message (at least 10 characters).');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          website: honeypot
        })
      });

      const contentType = response.headers.get('content-type') || '';
      let result: any = null;

      if (contentType.includes('application/json')) {
        try {
          result = await response.json();
        } catch {
          result = null;
        }
      }

      if (!response.ok || !result?.success) {
        let failureMessage = result?.error;
        if (!failureMessage) {
          if (contentType.includes('text/html') || response.status === 200) {
            failureMessage =
              'The server returned a webpage instead of an email confirmation. Please ensure your deployment has finished or reach out directly at kosiamamchukwu@gmail.com.';
          } else {
            failureMessage = `Submission failed (${response.status}). Please try again or reach out via email directly.`;
          }
        }
        setError(failureMessage);
        return;
      }

      setSubmittedPayload({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage
      });
      setAcknowledgementSent(Boolean(result?.acknowledgementSent));
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setHoneypot('');
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setError(
        'Unable to connect to the email delivery service. Please check your internet connection or email directly at kosiamamchukwu@gmail.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-10 md:py-16 text-[#4B3021]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Header */}
        <PullUpSection duration={650} distance={24}>
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-archive text-[11px] tracking-[0.12em] uppercase text-[#762F32]">
              <BotanicalSprig className="w-4 h-4" />
              <span>Correspondence &amp; Dispatches</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-[1.08]">
              Send a dispatch.
            </h1>
            <p className="font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
              Whether you&apos;re shaping a product, working through a complex operational problem, or looking for someone who understands both business requirements and technical execution, I&apos;d be glad to hear from you.
            </p>
          </div>
        </PullUpSection>

        <OrnamentalDivider variant="floral" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* Direct Channels Column */}
          <div className="md:col-span-5 space-y-6">
            <PullUpSection delay={60} duration={650} distance={22}>
              <div className="relative paper-directory p-6 space-y-5">
                <CornerFlourishes className="text-[#4B3021]/30" />
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dotted border-[rgba(75,48,33,0.28)] pb-3">
                  <h2 className="font-archive text-xs tracking-[0.12em] uppercase text-[#362015]">
                    Direct Channels
                  </h2>
                  <span className="font-archive text-[10px] text-[#762F32]">
                    Lagos, Nigeria · Open to remote work
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Email with copy button */}
                  <div className="space-y-1">
                    <span className="font-archive text-[10px] uppercase tracking-wider text-[#6C4D35] block">
                      Electronic Post
                    </span>
                    <div className="flex items-center justify-between gap-2 paper-inset px-3.5 py-2.5">
                      <a
                        href="mailto:kosiamamchukwu@gmail.com"
                        className="font-archive text-xs text-[#362015] hover:text-[#762F32] truncate transition-colors"
                      >
                        kosiamamchukwu@gmail.com
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="p-1.5 rounded-full text-[#6C4D35] hover:text-[#762F32] hover:bg-[#4B3021]/8 transition-colors cursor-pointer shrink-0"
                        title={copied ? 'Copied!' : 'Copy email'}
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-[#5E5B40]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="space-y-1">
                    <span className="font-archive text-[10px] uppercase tracking-wider text-[#6C4D35] block">
                      LinkedIn
                    </span>
                    <a
                      href="https://www.linkedin.com/in/kosisoamamchukwu/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 paper-inset px-3.5 py-2.5 font-editorial text-xs sm:text-sm text-[#362015] hover:border-[#762F32] hover:text-[#762F32] transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-[#6C4D35] shrink-0" />
                      <span className="truncate">linkedin.com/in/kosisoamamchukwu</span>
                    </a>
                  </div>

                  {/* GitHub */}
                  <div className="space-y-1">
                    <span className="font-archive text-[10px] uppercase tracking-wider text-[#6C4D35] block">
                      GitHub
                    </span>
                    <a
                      href="https://github.com/tinkerwkoko"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 paper-inset px-3.5 py-2.5 font-editorial text-xs sm:text-sm text-[#362015] hover:border-[#762F32] hover:text-[#762F32] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-[#6C4D35] shrink-0" />
                      <span className="truncate">github.com/tinkerwkoko</span>
                    </a>
                  </div>

                  {/* CV / Resume */}
                  <div className="space-y-1">
                    <span className="font-archive text-[10px] uppercase tracking-wider text-[#6C4D35] block">
                      Curriculum Vitae
                    </span>
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-2 paper-inset px-3.5 py-2.5 font-editorial text-xs sm:text-sm text-[#362015] hover:border-[#762F32] hover:text-[#762F32] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <FileText className="w-3.5 h-3.5 text-[#6C4D35] shrink-0" />
                        <span>View my CV (PDF)</span>
                      </span>
                      <ExternalLink className="w-3 h-3 text-[#6C4D35]" />
                    </a>
                  </div>
                </div>
              </div>
            </PullUpSection>

            <PullUpSection delay={100} duration={650} distance={22}>
              <div className="paper-dossier p-5 space-y-2.5">
                <div className="archive-stamp-olive text-[9.5px]">
                  Availability Memorandum
                </div>
                <p className="font-editorial text-sm text-[#362015] leading-relaxed">
                  Open to opportunities in technical product management, project delivery, business systems analysis and software development.
                </p>
              </div>
            </PullUpSection>
          </div>

          {/* Correspondence Stationery Sheet Form */}
          <div className="md:col-span-7">
            <PullUpSection delay={90} duration={700} distance={24}>
              <div className="relative paper-catalogue paper-layered p-6 sm:p-8">
                <CornerFlourishes className="text-[#4B3021]/28" />

                <div className="border-b border-dotted border-[rgba(75,48,33,0.28)] pb-3.5 mb-6 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-xl sm:text-2xl text-[#362015]">
                      Compose a Dispatch
                    </h2>
                    <span className="font-hand text-2xl sm:text-3xl text-[#762F32]/85 select-none">
                      Kosiso’s Desk
                    </span>
                  </div>
                  <p className="font-editorial text-sm text-[#6C4D35]">
                    Have something in mind? Leave me a message below.
                  </p>
                </div>

                {submitted ? (
                  <div className="py-6 space-y-5">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#5E5B40] shrink-0" />
                      <h3 className="font-display text-xl text-[#362015]">
                        Dispatch Delivered
                      </h3>
                    </div>

                    <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                      With thanks, <span className="font-semibold text-[#362015]">{submittedPayload.name}</span>. Your note has been delivered directly to Kosiso
                      {acknowledgementSent ? (
                        <>
                          , and a confirmation copy has been sent to{' '}
                          <span className="font-archive text-xs text-[#362015]">{submittedPayload.email}</span>.
                        </>
                      ) : (
                        '.'
                      )}
                    </p>

                    <div className="pt-2">
                      <ScallopedLabelButton
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setError('');
                        }}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Compose Another Dispatch</span>
                      </ScallopedLabelButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {error && (
                      <div
                        role="alert"
                        aria-live="polite"
                        className="p-3.5 rounded-[8px] border border-[#762F32] bg-[rgba(118,47,50,0.08)] text-xs text-[#762F32] flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1.5 leading-relaxed font-editorial">
                          <p>{error}</p>
                          <a
                            href={getMailtoUrl()}
                            className="inline-flex items-center gap-1 underline underline-offset-2 font-semibold text-[#362015] hover:text-[#762F32]"
                          >
                            <span>Send via your email client instead</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Hidden Honeypot Anti-Spam Field */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website (Leave empty)</label>
                      <input
                        id="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="font-archive text-[11px] uppercase tracking-wider text-[#6C4D35] block">
                          Your Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          disabled={isSubmitting}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Morgan"
                          maxLength={100}
                          className="stationery-input disabled:opacity-50"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="email" className="font-archive text-[11px] uppercase tracking-wider text-[#6C4D35] block">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          disabled={isSubmitting}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. alex@company.com"
                          maxLength={100}
                          className="stationery-input disabled:opacity-50"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="font-archive text-[11px] uppercase tracking-wider text-[#6C4D35] block">
                        Subject
                      </label>
                      <input
                        id="subject"
                        type="text"
                        disabled={isSubmitting}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Product Collaboration / Role Opportunity"
                        maxLength={200}
                        className="stationery-input disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor="message" className="font-archive text-[11px] uppercase tracking-wider text-[#6C4D35] block">
                          Message *
                        </label>
                        <span className="font-archive text-[10px] text-[#7C5E44] tabular-nums">
                          {formData.message.length} / 5000
                        </span>
                      </div>
                      <textarea
                        id="message"
                        rows={5}
                        required
                        disabled={isSubmitting}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe what you are working on or how I can help..."
                        maxLength={5000}
                        className="stationery-input resize-y disabled:opacity-50"
                      />
                    </div>

                    <div className="pt-3 space-y-4">
                      <ScallopedLabelButton
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Dispatching letter...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Dispatch Letter</span>
                          </>
                        )}
                      </ScallopedLabelButton>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="font-editorial italic text-xs text-[#6C4D35]">
                          Your message will be delivered to kosiamamchukwu@gmail.com.
                        </span>
                        <a
                          href={getMailtoUrl()}
                          className="archive-link inline-flex items-center gap-1 font-archive text-[11px] text-[#4B3021]"
                        >
                          <span>Open in email client</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </PullUpSection>
          </div>
        </div>
      </div>
    </div>
  );
};
