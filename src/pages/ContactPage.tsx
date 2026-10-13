import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle2, Copy, Check } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kosiamamchukwu@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);

    const mailtoUrl = `mailto:kosiamamchukwu@gmail.com?subject=${encodeURIComponent(
      formData.subject || `Message from ${formData.name} via Portfolio`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
  };

  return (
    <div className="py-12 md:py-20 bg-black text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
            CONNECT & INQUIRE
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Let's talk.
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            If you're working on a product, untangling a complex process, or looking for someone who can connect business needs with technical execution, I'd be glad to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Direct Communication Channels */}
          <div className="md:col-span-5 space-y-6">
            <div className="p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white font-mono">
                Direct Channels
              </h2>

              <div className="space-y-4 text-xs">
                {/* Email with copy button */}
                <div className="space-y-1.5">
                  <span className="text-neutral-500 block font-mono">Email</span>
                  <div className="flex items-center justify-between p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                    <a
                      href="mailto:kosiamamchukwu@gmail.com"
                      className="text-white hover:text-neutral-300 font-medium truncate mr-2"
                    >
                      kosiamamchukwu@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="p-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="space-y-1.5">
                  <span className="text-neutral-500 block font-mono">LinkedIn</span>
                  <a
                    href="https://www.linkedin.com/in/kosisoamamchukwu/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 p-3 bg-[#121212] border border-[#1C1C1C] rounded text-white hover:border-[#383838] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-neutral-300" />
                    <span>linkedin.com/in/kosisoamamchukwu</span>
                  </a>
                </div>

                {/* GitHub */}
                <div className="space-y-1.5">
                  <span className="text-neutral-500 block font-mono">GitHub</span>
                  <a
                    href="https://github.com/KosiAmam"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 p-3 bg-[#121212] border border-[#1C1C1C] rounded text-white hover:border-[#383838] transition-colors"
                  >
                    <Github className="w-4 h-4 text-neutral-300" />
                    <span>github.com/KosiAmam</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded text-xs text-neutral-300 leading-relaxed">
              <strong className="text-white block mb-1 font-mono uppercase tracking-wider text-[11px]">
                Availability Status
              </strong>
              Open to technical product management, business systems analysis, and software development engagements.
            </div>
          </div>

          {/* Functional Contact Form */}
          <div className="md:col-span-7">
            <div className="bg-[#0A0A0A] border border-[#1C1C1C] rounded p-6 sm:p-8">
              <h2 className="text-base font-semibold text-white mb-4">
                Send a Message
              </h2>

              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-white mx-auto" />
                  <h3 className="text-base font-semibold text-white">
                    Message Prepared
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 max-w-sm mx-auto">
                    Your message has been formatted. You can also reach out directly at{' '}
                    <span className="text-white font-mono">kosiamamchukwu@gmail.com</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 text-xs font-mono text-white underline underline-offset-4 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-neutral-900 border border-neutral-700 rounded text-xs text-white">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-neutral-400 block">
                        Your Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-3 py-2 text-xs bg-[#121212] border border-[#242424] rounded text-white placeholder-neutral-500 focus:outline-none focus:border-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-neutral-400 block">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className="w-full px-3 py-2 text-xs bg-[#121212] border border-[#242424] rounded text-white placeholder-neutral-500 focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-mono text-neutral-400 block">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Product Collaboration / Role Opportunity"
                      className="w-full px-3 py-2 text-xs bg-[#121212] border border-[#242424] rounded text-white placeholder-neutral-500 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-neutral-400 block">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe what you are working on or how I can help..."
                      className="w-full px-3 py-2 text-xs bg-[#121212] border border-[#242424] rounded text-white placeholder-neutral-500 focus:outline-none focus:border-white resize-y"
                    />
                  </div>

                  {/* Alive tactile button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium text-black bg-white hover:bg-neutral-200 active:scale-[0.98] rounded transition-all cursor-pointer shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
