import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import {
  educationList,
  certificationsList,
  trainingList,
  awardsList,
  researchList
} from '../data/educationRecognition';
import { PullUpSection } from '../components/PullUpSection';

export const EducationRecognitionPage: React.FC = () => {
  return (
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-black text-[#4A3540] dark:text-white min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header with Animatic Pull Up */}
        <PullUpSection duration={750} distance={32}>
          <div className="space-y-2 border-b border-[#E4D0D9] dark:border-[#1C1C1C] pb-8">
            <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
              ACADEMIC STANDING & CREDENTIALS
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              Education & Recognition
            </h1>
          </div>
        </PullUpSection>

        {/* SECTION 1: EDUCATION */}
        <section className="space-y-6">
          <PullUpSection duration={700} distance={28}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent flex items-center justify-center bg-[#FBF0CB] text-[#55441E] dark:text-white">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                Higher Education
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-6">
            {educationList.map((item, idx) => (
              <PullUpSection key={idx} delay={idx * 100} duration={800} distance={36}>
                <div className="bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded p-6 sm:p-8 space-y-4 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_8px_30px_rgba(74,53,64,0.04)] dark:shadow-none transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-[#EBDCE3] dark:border-[#1C1C1C] pb-4">
                    <div>
                      <h3 className="text-xl font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white tracking-tight">
                        {item.institution}
                      </h3>
                      <div className="text-sm font-heading dark:font-sans font-medium text-[#6B5261] dark:text-neutral-300 mt-0.5">
                        {item.degree}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-[#85697A] dark:text-neutral-400 sm:text-right">
                      <div>{item.period}</div>
                      <div className="text-[#85697A]/80 dark:text-neutral-500">{item.status}</div>
                    </div>
                  </div>

                  {/* Verified Standing Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                    <div className="p-3.5 bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl dark:rounded">
                      <span className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-500 block">
                        Academic Standing
                      </span>
                      <span className="text-sm font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white mt-0.5 block">
                        {item.standing}
                      </span>
                    </div>
                    <div className="p-3.5 bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl dark:rounded">
                      <span className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-500 block">
                        Cumulative GPA (Verified)
                      </span>
                      <span className="text-sm font-mono font-semibold text-[#4A3540] dark:text-white mt-0.5 block tabular-nums">
                        {item.cgpa}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-500 block">
                      Curriculum & Focus
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#204B3B] dark:text-white shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION 2: PROFESSIONAL CERTIFICATIONS */}
        <section className="space-y-6">
          <PullUpSection duration={700} distance={28}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent flex items-center justify-center bg-[#D7EBE3] text-[#204B3B] dark:text-white">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                  Professional Certifications
                </h2>
              </div>
              <span className="text-xs font-heading dark:font-mono text-[#85697A] dark:text-neutral-400">Completed credentials</span>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificationsList.map((cert, idx) => (
              <PullUpSection key={idx} delay={idx * 80} duration={750} distance={36} className="h-full">
                <div className="h-full bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl dark:rounded p-5 flex flex-col justify-between hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_4px_20px_rgba(74,53,64,0.03)] dark:shadow-none transition-all">
                  <div>
                    <div className="flex items-center justify-between text-xs font-heading dark:font-mono text-[#85697A] dark:text-neutral-500 mb-2">
                      <span>{cert.issuer}</span>
                      <span className="font-mono tabular-nums">{cert.date}</span>
                    </div>
                    <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-400 mt-2 leading-relaxed">
                      {cert.focus}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EBDCE3] dark:border-[#1C1C1C] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-heading dark:font-sans font-medium text-[#204B3B] dark:text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#204B3B] dark:text-white" />
                      <span>Verified Credential</span>
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#4A3540] hover:text-[#6B4B5C] dark:text-white dark:hover:text-neutral-300 inline-flex items-center gap-1 font-heading dark:font-mono text-xs underline underline-offset-2"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION 3: SPECIALISED TRAINING */}
        <section className="space-y-6">
          <PullUpSection duration={700} distance={28}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent flex items-center justify-center bg-[#DFEAF7] text-[#264364] dark:text-white">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                  Specialised Training & Programmes
                </h2>
              </div>
              <span className="text-xs font-heading dark:font-mono text-[#85697A] dark:text-neutral-500">Distinguished from degrees</span>
            </div>
          </PullUpSection>

          <div className="space-y-4">
            {trainingList.map((prog, idx) => (
              <PullUpSection key={idx} delay={idx * 80} duration={750} distance={36}>
                <div className="bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl dark:rounded p-5 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_4px_20px_rgba(74,53,64,0.03)] dark:shadow-none transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                      {prog.program}
                    </h3>
                    <div className="text-xs font-mono text-[#85697A] dark:text-neutral-400 flex items-center gap-2">
                      <span>{prog.period}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#4A3540] dark:text-white font-medium">{prog.status}</span>
                    </div>
                  </div>
                  <div className="text-xs font-heading dark:font-mono text-[#85697A] dark:text-neutral-400 mt-0.5">
                    {prog.provider}
                  </div>
                  <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 mt-2 leading-relaxed">
                    {prog.description}
                  </p>
                  {prog.credentialUrl && (
                    <div className="mt-3 pt-2">
                      <a
                        href={prog.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-heading dark:font-mono text-[#4A3540] hover:text-[#6B4B5C] dark:text-white dark:hover:text-neutral-300 inline-flex items-center gap-1 underline underline-offset-2"
                      >
                        <span>Programme verification details</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION 4: AWARDS & RECOGNITION */}
        <section className="space-y-6">
          <PullUpSection duration={700} distance={28}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent flex items-center justify-center bg-[#F6DDD3] text-[#5A3528] dark:text-white">
                <Award className="w-4 h-4" />
              </div>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                Awards & Recognition
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-4">
            {awardsList.map((award, idx) => (
              <PullUpSection key={idx} delay={idx * 80} duration={750} distance={36}>
                <div className="bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl dark:rounded p-5 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_4px_20px_rgba(74,53,64,0.03)] dark:shadow-none transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                      {award.title}
                    </h3>
                    <div className="text-xs font-mono text-[#85697A] dark:text-neutral-400">
                      {award.period}
                    </div>
                  </div>
                  <div className="text-xs font-heading dark:font-mono text-[#85697A] dark:text-neutral-400 mt-0.5">
                    {award.organization} · {award.category}
                  </div>
                  <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 mt-2 leading-relaxed">
                    {award.description}
                  </p>
                  {award.verificationNote && (
                    <div className="mt-3 pt-2 text-[11px] font-mono text-[#85697A] dark:text-neutral-500">
                      Verification note: {award.verificationNote}
                    </div>
                  )}
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION 5: RESEARCH & PROGRAMMES */}
        <section className="space-y-6">
          <PullUpSection duration={700} distance={28}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent flex items-center justify-center bg-[#EADCE4] text-[#452D3E] dark:text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                Academic Research & Investigation
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-4">
            {researchList.map((res, idx) => (
              <PullUpSection key={idx} delay={idx * 80} duration={750} distance={36}>
                <div className="bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded p-6 sm:p-7 space-y-4 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_8px_30px_rgba(74,53,64,0.04)] dark:shadow-none transition-all">
                  <div>
                    <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                      {res.role} · {res.period}
                    </div>
                    <h3 className="text-lg font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white mt-1 leading-snug">
                      {res.title}
                    </h3>
                    <div className="text-xs font-heading dark:font-mono text-[#85697A] dark:text-neutral-400 mt-1">
                      {res.institutionOrContext}
                    </div>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                    <div>
                      <strong className="text-[#4A3540] dark:text-white font-heading dark:font-sans font-semibold block mb-1">
                        Objective:
                      </strong>
                      {res.objective}
                    </div>
                    <div>
                      <strong className="text-[#4A3540] dark:text-white font-heading dark:font-sans font-semibold block mb-1">
                        Methodology:
                      </strong>
                      {res.methodology}
                    </div>
                  </div>

                  <div className="p-3.5 bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl dark:rounded text-xs font-mono text-[#6B5261] dark:text-neutral-300">
                    Current Status: {res.currentStatus}
                  </div>
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
