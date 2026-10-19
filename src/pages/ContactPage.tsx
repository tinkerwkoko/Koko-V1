import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  ExternalLink,
  AlertCircle
} from 'lucide-react';
import { PullUpSection } from '../components/PullUpSection';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Honeypot field for bot spam prevention
  const [honeypot, setHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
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

    // Client-side quick validations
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
          website: honeypot // Spam honeypot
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
              'The server returned a webpage instead of an email confirmation. Please ensure your Vercel deployment has finished or reach out directly at kosiamamchukwu@gmail.com.';
          } else {
            failureMessage = `Submission failed (${response.status}). Please try again or reach out via email directly.`;
          }
        }
        setError(failureMessage);
        return;
      }

      // Success: store payload snapshot for confirmation screen and clear inputs
      setSubmittedPayload({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage
      });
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
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-black text-[#4A3540] dark:text-white min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header with Animatic Pull Up */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
              CONNECT & INQUIRE
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              Let's talk.
            </h1>
            <p className="text-base sm:text-lg font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
              If you're working on a product, untangling a complex process, or looking for someone who can connect business needs with technical execution, I'd be glad to hear from you.
            </p>
          </div>
        </PullUpSection>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Direct Communication Channels with Pull Up */}
          <div className="md:col-span-4 xl:col-span-4 space-y-6">
            <PullUpSection delay={100} duration={750} distance={36}>
              <div className="p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-5 shadow-[0_8px_30px_rgba(74,53,64,0.04)] dark:shadow-none">
                <h2 className="text-sm font-heading dark:font-sans font-semibold uppercase tracking-wider text-[#4A3540] dark:text-white">
                  Direct Channels
                </h2>

                <div className="space-y-4 text-xs">
                  {/* Email with copy button */}
                  <div className="space-y-1.5">
                    <span className="text-[#85697A] dark:text-neutral-500 block font-heading dark:font-mono">Email</span>
                    <div className="flex items-center justify-between p-3 bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl dark:rounded">
                      <a
                        href="mailto:kosiamamchukwu@gmail.com"
                        className="text-[#4A3540] dark:text-white hover:text-[#6B4B5C] dark:hover:text-neutral-300 font-heading dark:font-mono font-medium truncate mr-2"
                      >
                        kosiamamchukwu@gmail.com
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="p-1 text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-[#204B3B] dark:text-white" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="space-y-1.5">
                    <span className="text-[#85697A] dark:text-neutral-500 block font-heading dark:font-mono">LinkedIn</span>
                    <a
                      href="https://www.linkedin.com/in/kosisoamamchukwu/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 p-3 bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl dark:rounded text-[#4A3540] dark:text-white hover:border-[#D9BFCC] dark:hover:border-[#383838] transition-colors font-heading dark:font-sans"
                    >
                      <Linkedin className="w-4 h-4 text-[#85697A] dark:text-neutral-300" />
                      <span>linkedin.com/in/kosisoamamchukwu</span>
                    </a>
                  </div>

                  {/* GitHub */}
                  <div className="space-y-1.5">
                    <span className="text-[#85697A] dark:text-neutral-500 block font-heading dark:font-mono">GitHub</span>
                    <a
                      href="https://github.com/tinkerwkoko"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 p-3 bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl dark:rounded text-[#4A3540] dark:text-white hover:border-[#D9BFCC] dark:hover:border-[#383838] transition-colors font-heading dark:font-sans"
                    >
                      <Github className="w-4 h-4 text-[#85697A] dark:text-neutral-300" />
                      <span>github.com/tinkerwkoko</span>
                    </a>
                  </div>
                </div>
              </div>
            </PullUpSection>

            <PullUpSection delay={150} duration={750} distance={36}>
              <div className="p-5 bg-[#F6DDD3]/50 dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl dark:rounded text-xs sm:text-sm font-body dark:font-sans text-[#5A3528] dark:text-neutral-300 leading-relaxed">
                <strong className="text-[#5A3528] dark:text-white block mb-1 font-heading dark:font-mono uppercase tracking-wider text-[11px]">
                  Availability Status
                </strong>
                Open to technical product management, business systems analysis, and software development engagements.
              </div>
            </PullUpSection>
          </div>

          {/* Functional Connected Contact Form with Pull Up */}
          <div className="md:col-span-8 xl:col-span-8">
            <PullUpSection delay={120} duration={800} distance={44}>
              <div className="bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded p-6 sm:p-8 shadow-[0_8px_30px_rgba(74,53,64,0.04)] dark:shadow-none">
                <h2 className="text-base sm:text-lg font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white mb-4">
                  Send a Message
                </h2>

                {submitted ? (
                  <div className="py-6 space-y-5">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#204B3B] dark:text-white shrink-0" />
                      <h3 className="text-base sm:text-lg font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                        Message Sent Successfully
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                      Thank you, <span className="text-[#4A3540] dark:text-white font-medium">{submittedPayload.name}</span>. Your message has been sent directly to Kosiso. A copy of your inquiry has also been sent to your email address at <span className="text-[#4A3540] dark:text-white font-mono">{submittedPayload.email}</span>.
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setError('');
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#38232F] bg-[#D9BFCC] hover:bg-[#CFB0C0] dark:text-black dark:bg-white dark:hover:bg-neutral-200 active:scale-[0.98] rounded-full dark:rounded transition-all cursor-pointer shadow-xs text-center"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Another Message</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {error && (
                      <div className="p-3.5 bg-[#FDF0EE] dark:bg-[#140D0D] border border-red-300 dark:border-red-900/60 rounded-xl dark:rounded text-xs text-red-800 dark:text-red-200 flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-body dark:font-sans">{error}</span>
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
                        <label htmlFor="name" className="text-xs font-heading dark:font-mono font-medium text-[#85697A] dark:text-neutral-400 block">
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
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-heading dark:font-sans bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#242424] rounded-xl dark:rounded text-[#4A3540] dark:text-white placeholder-[#85697A] dark:placeholder-neutral-500 focus:outline-none focus:border-[#D9BFCC] dark:focus:border-white disabled:opacity-50 transition-colors shadow-xs"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-heading dark:font-mono font-medium text-[#85697A] dark:text-neutral-400 block">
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
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-heading dark:font-sans bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#242424] rounded-xl dark:rounded text-[#4A3540] dark:text-white placeholder-[#85697A] dark:placeholder-neutral-500 focus:outline-none focus:border-[#D9BFCC] dark:focus:border-white disabled:opacity-50 transition-colors shadow-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="text-xs font-heading dark:font-mono font-medium text-[#85697A] dark:text-neutral-400 block">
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
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-heading dark:font-sans bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#242424] rounded-xl dark:rounded text-[#4A3540] dark:text-white placeholder-[#85697A] dark:placeholder-neutral-500 focus:outline-none focus:border-[#D9BFCC] dark:focus:border-white disabled:opacity-50 transition-colors shadow-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor="message" className="text-xs font-heading dark:font-mono font-medium text-[#85697A] dark:text-neutral-400 block">
                          Message *
                        </label>
                        <span className="text-[10px] font-mono text-[#85697A] dark:text-neutral-500">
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
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-body dark:font-sans bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#242424] rounded-xl dark:rounded text-[#4A3540] dark:text-white placeholder-[#85697A] dark:placeholder-neutral-500 focus:outline-none focus:border-[#D9BFCC] dark:focus:border-white resize-y disabled:opacity-50 transition-colors shadow-xs"
                      />
                    </div>

                    {/* Actions: Primary form submit + direct email launch */}
                    <div className="pt-2 space-y-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#38232F] bg-[#D9BFCC] hover:bg-[#CFB0C0] dark:text-black dark:bg-white dark:hover:bg-neutral-200 active:scale-[0.98] rounded-full dark:rounded transition-all cursor-pointer shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Sending message...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center justify-between text-[11px] text-[#85697A] dark:text-neutral-500 font-heading dark:font-mono pt-1">
                        <span>Delivered to kosiamamchukwu@gmail.com</span>
                        <a
                          href={getMailtoUrl()}
                          className="text-[#6B5261] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white underline underline-offset-2 inline-flex items-center gap-1 transition-colors"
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
