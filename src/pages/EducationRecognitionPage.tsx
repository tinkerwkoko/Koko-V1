import React from 'react';
import { ExternalLink } from 'lucide-react';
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
    <div className="py-10 md:py-16 text-[#4B3021]">
      <div className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Page Header */}
        <PullUpSection duration={650} distance={24}>
          <div className="space-y-2.5 border-b border-[rgba(75,48,33,0.22)] pb-8">
            <div className="font-archive text-[11px] tracking-[0.14em] uppercase text-[#762F32]">
              Academic Standing &amp; Credentials · Transcript
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-[1.08]">
              Education &amp; Recognition
            </h1>
          </div>
        </PullUpSection>

        {/* SECTION 1: HIGHER EDUCATION */}
        <section className="space-y-5">
          <PullUpSection duration={600} distance={18}>
            <div className="border-b border-[rgba(75,48,33,0.2)] pb-2">
              <span className="font-archive text-[10px] tracking-[0.14em] uppercase text-[#6E5037] block">
                Section I
              </span>
              <h2 className="font-display text-2xl text-[#362015] mt-0.5">
                Higher Education
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-5">
            {educationList.map((item, idx) => (
              <PullUpSection key={idx} delay={idx * 60} duration={650} distance={22}>
                <article className="paper-catalogue p-6 sm:p-7 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-[rgba(75,48,33,0.2)] pb-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl text-[#362015]">
                        {item.institution}
                      </h3>
                      <div className="font-editorial italic text-sm sm:text-base text-[#6E5037] mt-0.5">
                        {item.degree}
                      </div>
                    </div>
                    <div className="font-archive text-xs text-[#6E5037] sm:text-right">
                      <div className="text-[#362015] tabular-nums">{item.period}</div>
                      <div className="text-[#762F32]">{item.status}</div>
                    </div>
                  </div>

                  {/* Verified Standing Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="paper-inset p-4">
                      <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#6E5037] block">
                        Academic Standing
                      </span>
                      <span className="font-display text-base text-[#362015] mt-1 block">
                        {item.standing}
                      </span>
                    </div>
                    <div className="paper-inset p-4">
                      <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#6E5037] block">
                        Cumulative GPA (Verified)
                      </span>
                      <span className="font-archive text-base text-[#762F32] mt-1 block tabular-nums">
                        {item.cgpa}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#6E5037] block">
                      Curriculum &amp; Focus
                    </span>
                    <ul className="space-y-1.5 font-editorial text-sm text-[#4B3021] pl-4 list-disc marker:text-[#762F32]">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION 2: PROFESSIONAL CERTIFICATIONS */}
        <section className="space-y-5">
          <PullUpSection duration={600} distance={18}>
            <div className="flex items-baseline justify-between border-b border-[rgba(75,48,33,0.2)] pb-2">
              <div>
                <span className="font-archive text-[10px] tracking-[0.14em] uppercase text-[#6E5037] block">
                  Section II
                </span>
                <h2 className="font-display text-2xl text-[#362015] mt-0.5">
                  Professional Certifications
                </h2>
              </div>
              <span className="font-archive text-[10px] uppercase tracking-wider text-[#6E5037]">
                Completed credentials
              </span>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certificationsList.map((cert, idx) => (
              <PullUpSection key={idx} delay={idx * 50} duration={650} distance={20} className="h-full">
                <div className="h-full paper-directory p-5 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between font-archive text-[10px] tracking-wider uppercase text-[#6E5037] mb-2">
                      <span>{cert.issuer}</span>
                      <span className="tabular-nums">{cert.date}</span>
                    </div>
                    <h3 className="font-display text-lg text-[#362015] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="font-editorial text-xs sm:text-sm text-[#4B3021] mt-2 leading-relaxed">
                      {cert.focus}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[rgba(75,48,33,0.18)] flex items-center justify-between text-xs">
                    <span className="archive-stamp-olive text-[10px]">
                      Verified Credential
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-archive text-[11px] text-[#4B3021] archive-link inline-flex items-center gap-1"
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
        <section className="space-y-5">
          <PullUpSection duration={600} distance={18}>
            <div className="flex items-baseline justify-between border-b border-[rgba(75,48,33,0.2)] pb-2">
              <div>
                <span className="font-archive text-[10px] tracking-[0.14em] uppercase text-[#6E5037] block">
                  Section III
                </span>
                <h2 className="font-display text-2xl text-[#362015] mt-0.5">
                  Specialised Training &amp; Programmes
                </h2>
              </div>
              <span className="font-archive text-[10px] uppercase tracking-wider text-[#6E5037] hidden sm:inline">
                Distinguished from degrees
              </span>
            </div>
          </PullUpSection>

          <div className="divide-y divide-[rgba(75,48,33,0.18)]">
            {trainingList.map((prog, idx) => (
              <PullUpSection key={idx} delay={idx * 50} duration={650} distance={18}>
                <div className="py-5 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-lg text-[#362015]">
                      {prog.program}
                    </h3>
                    <div className="font-archive text-[11px] text-[#6E5037] flex items-center gap-2 shrink-0">
                      <span className="tabular-nums">{prog.period}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#762F32]">{prog.status}</span>
                    </div>
                  </div>
                  <div className="font-archive text-[11px] uppercase tracking-wider text-[#6E5037]">
                    {prog.provider}
                  </div>
                  <p className="font-editorial text-sm text-[#4B3021] pt-1 leading-relaxed max-w-4xl">
                    {prog.description}
                  </p>
                  {prog.credentialUrl && (
                    <div className="pt-1.5">
                      <a
                        href={prog.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-archive text-[11px] text-[#4B3021] archive-link inline-flex items-center gap-1"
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
        <section className="space-y-5">
          <PullUpSection duration={600} distance={18}>
            <div className="border-b border-[rgba(75,48,33,0.2)] pb-2">
              <span className="font-archive text-[10px] tracking-[0.14em] uppercase text-[#6E5037] block">
                Section IV
              </span>
              <h2 className="font-display text-2xl text-[#362015] mt-0.5">
                Awards &amp; Recognition
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-4">
            {awardsList.map((award, idx) => (
              <PullUpSection key={idx} delay={idx * 50} duration={650} distance={18}>
                <div className="paper-catalogue p-5 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-lg text-[#362015]">
                      {award.title}
                    </h3>
                    <span className="font-archive text-xs text-[#762F32] tabular-nums">
                      {award.period}
                    </span>
                  </div>
                  <div className="font-archive text-[11px] text-[#6E5037]">
                    {award.organization} · {award.category}
                  </div>
                  <p className="font-editorial text-sm text-[#4B3021] pt-1 leading-relaxed">
                    {award.description}
                  </p>
                  {award.verificationNote && (
                    <div className="pt-2 font-archive text-[10px] text-[#7C6047]">
                      Verification note: {award.verificationNote}
                    </div>
                  )}
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION 5: ACADEMIC RESEARCH */}
        <section className="space-y-5">
          <PullUpSection duration={600} distance={18}>
            <div className="border-b border-[rgba(75,48,33,0.2)] pb-2">
              <span className="font-archive text-[10px] tracking-[0.14em] uppercase text-[#6E5037] block">
                Section V
              </span>
              <h2 className="font-display text-2xl text-[#362015] mt-0.5">
                Academic Research &amp; Investigation
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-4">
            {researchList.map((res, idx) => (
              <PullUpSection key={idx} delay={idx * 50} duration={650} distance={18}>
                <article className="paper-notebook p-6 space-y-3.5">
                  <div>
                    <div className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#762F32]">
                      {res.role} · {res.period}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl text-[#362015] mt-1 leading-snug">
                      {res.title}
                    </h3>
                    <div className="font-archive text-[11px] text-[#6E5037] mt-0.5">
                      {res.institutionOrContext}
                    </div>
                  </div>

                  <div className="space-y-2.5 font-editorial text-sm text-[#4B3021] leading-relaxed">
                    <div>
                      <strong className="font-semibold text-[#362015] block mb-0.5">
                        Objective:
                      </strong>
                      {res.objective}
                    </div>
                    <div>
                      <strong className="font-semibold text-[#362015] block mb-0.5">
                        Methodology:
                      </strong>
                      {res.methodology}
                    </div>
                  </div>

                  <div className="paper-inset px-3.5 py-2.5 font-archive text-[11px] text-[#4B3021]">
                    Current Status: {res.currentStatus}
                  </div>
                </article>
              </PullUpSection>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
