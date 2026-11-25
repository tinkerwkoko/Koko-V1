import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  BotanicalSprig,
  CornerFlourishes,
  ScallopedLabelButton
} from '../components/VintageOrnaments';
import { trajectoryMilestones } from '../data/trajectory';

const fourDimensions = [
  {
    numeral: 'I.',
    title: 'Product Management & Project Delivery',
    paragraphs: [
      'I work across the product lifecycle, from understanding the opportunity and defining the problem to shaping scope, prioritising work and coordinating delivery.',
      'This includes product discovery, user and stakeholder research, MVP definition, roadmapping, backlog management, user stories, acceptance criteria and cross-functional coordination. I work with designers and engineers to clarify requirements, resolve dependencies and keep implementation aligned with product priorities.',
      'My focus is on making sure the team understands what it is building, why it matters and what a successful outcome should look like.'
    ]
  },
  {
    numeral: 'II.',
    title: 'Business & Systems Analysis',
    paragraphs: [
      'I examine business processes and existing systems to understand how work gets done, where problems occur and what needs to change.',
      'This involves stakeholder discussions, process investigation, requirements elicitation, gap analysis, workflow documentation, business rules, data analysis and translating findings into functional requirements.',
      'I pay attention to the relationship between people, processes, information and technology. A problem that appears to be a software issue may originate in an unclear process, inconsistent data or a missing business rule. Understanding that distinction is important before defining a solution.'
    ]
  },
  {
    numeral: 'III.',
    title: 'Technical Analysis & Systems Documentation',
    paragraphs: [
      'I work closely with the technical details that connect product requirements to implementation.',
      'My documentation and analysis work includes functional and technical specifications, screen behaviour, system workflows, data models, entity relationships, REST API contracts, authentication flows, business logic and acceptance criteria.',
      'I use tools such as SQL, PostgreSQL, Python, Swagger/OpenAPI and Postman to examine data, understand interfaces and support technical validation. I also build software prototypes and use AI-assisted coding tools to explore and test ideas.',
      "I don't claim engineering work performed by other people as my own. My strength is being technically involved enough to define, discuss and evaluate implementation while respecting the responsibilities of the engineering team."
    ]
  },
  {
    numeral: 'IV.',
    title: 'Quality, Analysis & Continuous Improvement',
    paragraphs: [
      'Defining a solution is only part of the work. It also needs to be checked against the problem it was intended to solve.',
      'I review implementations against requirements and acceptance criteria, run functional testing, support API testing and UAT, investigate defects, and work with teams to resolve discrepancies between specifications and actual behaviour.',
      'I also use data and product analytics to understand performance, investigate patterns and identify opportunities for improvement. My experience includes working with SQL, Python, spreadsheets and analytics tools to extract, clean, reconcile and interpret information.',
      'The aim is to make sure that what gets delivered is usable, consistent with the agreed requirements and responsive to the needs that informed it.'
    ]
  }
];

const workingStages = [
  {
    code: '01',
    title: 'Understand the context',
    paragraphs: [
      'I start by understanding the organisation, users, stakeholders and the situation prompting the work. I ask questions, review available information and establish what the business is trying to achieve.'
    ],
    output: 'A shared understanding of the problem, objectives, stakeholders and constraints.'
  },
  {
    code: '02',
    title: 'Investigate and analyse',
    paragraphs: [
      'I examine existing processes, workflows, data and system behaviour. I look for gaps, bottlenecks, inconsistencies, dependencies and root causes rather than immediately assuming that a new feature or system is the answer.'
    ],
    output: 'Documented findings, process insights, identified gaps, and clearly defined needs.'
  },
  {
    code: '03',
    title: 'Define the solution',
    paragraphs: [
      'I translate the findings into a workable direction. Depending on the project, this may involve product scope, functional requirements, user flows, business rules, data models, API contracts, technical specifications and acceptance criteria.',
      'I also consider feasibility, dependencies, edge cases and what should be included in the initial release.'
    ],
    output: 'An agreed solution direction and clear documentation that stakeholders and technical teams can work from.'
  },
  {
    code: '04',
    title: 'Coordinate implementation',
    paragraphs: [
      "I work with designers and engineers to clarify requirements, break work into manageable tasks, prioritise the backlog, address questions and track dependencies. As implementation progresses, I help resolve gaps between the intended behaviour and the team's understanding of the requirements."
    ],
    output: 'Aligned stakeholders, actionable engineering tasks and coordinated progress towards delivery.'
  },
  {
    code: '05',
    title: 'Test, evaluate and improve',
    paragraphs: [
      'I review the implementation against the agreed requirements, support functional testing and UAT, investigate defects and coordinate their resolution. Where product data or user feedback is available, I use it to assess what is working and what needs further attention.'
    ],
    output: 'Verified functionality, documented issues and evidence to guide the next improvement.'
  }
];

export const AboutPage: React.FC = () => {
  return (
    <div className="py-10 md:py-16 text-[#4B3021]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
        {/* 1 & 2. PREFATORY DISCOURSE & PROFESSIONAL INTRODUCTION */}
        <PullUpSection duration={650} distance={24}>
          <section className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 font-archive text-[11px] tracking-[0.12em] uppercase text-[#762F32]">
              <BotanicalSprig className="w-4 h-4" />
              <span>Prefatory Discourse · Folio I</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-[1.1] text-balance">
              On understanding problems and making systems work.
            </h1>

            <div className="space-y-4 font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-[1.8]">
              <p className="editorial-dropcap">
                I&apos;m a Technical Product Manager, Project Manager and Business Analyst working across business analysis, product development and technical delivery.
              </p>
              <p>
                My work sits between the people who understand a business problem, the people who need a solution and the teams responsible for building it. I help bring those perspectives together: understanding the problem, examining how existing processes and systems operate, defining what needs to change, and translating those decisions into requirements that can be implemented.
              </p>
              <p>
                I have worked across SaaS, e-commerce, consumer applications, talent platforms and operational systems. This has involved product discovery, requirements definition, workflow design, technical documentation, stakeholder coordination, prototyping, testing and product improvement.
              </p>
              <p>
                My approach is grounded in understanding the context before proposing a solution. I want to know how a process currently works, where it breaks down, what users and stakeholders need, what the system must do, and what constraints the team has to work within.
              </p>
              <p>
                With a B.Sc. Computer Science background at Lagos State University, I bring technical fluency to this work. I use that foundation to engage with data models, business logic, APIs, system behaviour and implementation constraints. I also have hands-on experience with Python, SQL, JavaScript, TypeScript and software prototyping. This allows me to contribute to technical discussions and validate ideas without confusing product ownership with the engineering work of the wider team.
              </p>
            </div>
          </section>
        </PullUpSection>

        <OrnamentalDivider variant="floral" />

        {/* 3. FOUR DIMENSIONS OF MY WORK — CONNECTED CAPABILITIES */}
        <section className="space-y-7">
          <PullUpSection duration={600} distance={20}>
            <div className="flex items-center gap-2.5">
              <BotanicalSprig className="w-5 h-5" />
              <div>
                <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                  Connected Capabilities · Folio II
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#362015] mt-0.5">
                  Four Dimensions of My Work
                </h2>
              </div>
            </div>
          </PullUpSection>

          <div className="relative paper-catalogue p-6 sm:p-8 lg:p-10">
            <CornerFlourishes className="text-[#4B3021]/26" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {fourDimensions.map((dim, idx) => (
                <PullUpSection
                  key={dim.numeral}
                  delay={idx * 55}
                  duration={650}
                  distance={18}
                  className="h-full"
                >
                  <article className="h-full flex flex-col space-y-3.5 pb-6 md:pb-0 border-b md:border-b-0 border-dotted border-[#4B3021]/26 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline gap-2.5 pb-2.5 border-b border-dotted border-[#4B3021]/30">
                      <span className="font-archive text-xs text-[#762F32] tracking-wider shrink-0">
                        {dim.numeral}
                      </span>
                      <h3 className="font-display text-lg sm:text-[19px] text-[#362015] leading-snug">
                        {dim.title}
                      </h3>
                    </div>

                    <div className="space-y-3 font-editorial text-[14px] sm:text-[14.5px] text-[#4B3021] leading-[1.78]">
                      {dim.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </article>
                </PullUpSection>
              ))}
            </div>
          </div>
        </section>

        <OrnamentalDivider variant="fleuron" />

        {/* 4. HOW I WORK — NUMBERED ARCHIVAL CHAPTERS */}
        <section id="how-i-work" className="scroll-mt-24 space-y-8">
          <PullUpSection duration={600} distance={20}>
            <div className="max-w-4xl space-y-3">
              <div className="inline-flex items-center gap-2 font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#762F32]">
                <BotanicalSprig className="w-4 h-4" />
                <span>How I Work · Folio III</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#362015] leading-snug text-balance">
                From an unclear problem to a solution a team can deliver.
              </h2>
              <p className="font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-[1.8]">
                I don&apos;t assume that the first request is always the right solution. My process starts by understanding the context, investigating the underlying problem and giving the team enough clarity to make sound decisions.
              </p>
            </div>
          </PullUpSection>

          <ol className="space-y-6">
            {workingStages.map((stage, idx) => (
              <PullUpSection key={stage.code} delay={idx * 45} duration={650} distance={20}>
                <li className="relative paper-directory p-6 sm:p-8">
                  <CornerFlourishes className="text-[#4B3021]/24" />

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
                    {/* Chapter Marker Column */}
                    <div className="md:col-span-4 space-y-2">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#762F32]/60 bg-[#762F32]/[0.07] font-archive text-xs text-[#762F32] tabular-nums shrink-0">
                          {stage.code}
                        </span>
                        <span className="font-archive text-[10px] uppercase tracking-[0.14em] text-[#7C5E44]">
                          Stage {stage.code} of 05
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-[22px] text-[#362015] leading-snug">
                        {stage.code} · {stage.title}
                      </h3>
                    </div>

                    {/* Stage Narrative & Output Strip */}
                    <div className="md:col-span-8 space-y-4">
                      <div className="space-y-3 font-editorial text-[14.5px] sm:text-[15px] text-[#4B3021] leading-[1.78]">
                        {stage.paragraphs.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>

                      <div className="paper-inset px-4 py-3 border-l-2 border-l-[#762F32]/65">
                        <p className="font-editorial text-[13.5px] sm:text-sm text-[#362015] leading-relaxed">
                          <span className="font-archive text-[11px] uppercase tracking-[0.08em] text-[#762F32] mr-2">
                            The output:
                          </span>
                          <span>{stage.output}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              </PullUpSection>
            ))}
          </ol>
        </section>

        <OrnamentalDivider variant="floral" />

        {/* 5. THE PATH HERE — CHRONOLOGICAL PROGRESSION */}
        <section className="space-y-7">
          <PullUpSection duration={600} distance={20}>
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#762F32]">
                <BotanicalSprig className="w-4 h-4" />
                <span>Chronology · Folio IV</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015]">
                The Path Here
              </h2>
            </div>
          </PullUpSection>

          <div className="relative border-l border-dashed border-[rgba(75,48,33,0.36)] ml-2 sm:ml-3 pl-6 sm:pl-9 space-y-8">
            {trajectoryMilestones.map((milestone, idx) => (
              <PullUpSection key={`${milestone.period}-${milestone.title}`} delay={idx * 35} duration={600} distance={18}>
                <article className="relative space-y-2">
                  <span
                    className="absolute -left-[29px] sm:-left-[41px] top-1.5 w-2.5 h-2.5 rotate-45 border border-[#762F32] bg-[#EFE1C6]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center gap-2 font-archive text-[11px] text-[#6C4D35]">
                    <span className="tabular-nums text-[#762F32]">{milestone.period}</span>
                    {milestone.organization && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#4B3021]">{milestone.organization}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-lg sm:text-xl text-[#362015] leading-snug">
                    {milestone.title}
                  </h3>

                  <p className="font-editorial text-sm sm:text-[14.5px] text-[#4B3021] leading-relaxed max-w-4xl">
                    {milestone.summary}
                  </p>

                  {milestone.learnings && milestone.learnings.length > 0 && (
                    <ul className="pt-1 space-y-1 font-editorial text-[13px] sm:text-[13.5px] text-[#5B3D2C] pl-4 list-disc marker:text-[#762F32]/75 max-w-4xl">
                      {milestone.learnings.map((item, lIdx) => (
                        <li key={lIdx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </PullUpSection>
            ))}
          </div>
        </section>

        <OrnamentalDivider variant="double" />

        {/* 6. CONTINUE EXPLORING */}
        <PullUpSection duration={650} distance={20}>
          <section className="space-y-6">
            <div>
              <div className="font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#6C4D35]">
                Archive Index · Further Reading
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015] mt-0.5">
                Continue Exploring
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Professional Experience Card */}
              <div className="relative paper-catalogue paper-layered p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <CornerFlourishes className="text-[#4B3021]/26" />
                <div className="space-y-2.5">
                  <div className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#762F32] pb-2 border-b border-dotted border-[#4B3021]/28">
                    Chronicle of Service
                  </div>
                  <h3 className="font-display text-xl text-[#362015]">
                    Professional Experience
                  </h3>
                  <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                    A record of the roles, organisations and projects that have shaped my work.
                  </p>
                </div>

                <div>
                  <ScallopedLabelButton to="/experience">
                    <span>Explore My Experience</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </ScallopedLabelButton>
                </div>
              </div>

              {/* Skills & Instruments Card */}
              <div className="relative paper-directory paper-layered p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <CornerFlourishes className="text-[#4B3021]/26" />
                <div className="space-y-2.5">
                  <div className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#762F32] pb-2 border-b border-dotted border-[#4B3021]/28">
                    Compendium of Craft
                  </div>
                  <h3 className="font-display text-xl text-[#362015]">
                    Skills &amp; Instruments
                  </h3>
                  <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                    The technical tools, methods and working knowledge I bring to product, analysis and delivery.
                  </p>
                </div>

                <div>
                  <Link to="/skills-tools" className="btn-outline-ink">
                    <span>Consult Skills &amp; Instruments</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center font-archive text-[11px] text-[#76573C] tracking-[0.12em] select-none">
              — Folio I · Kosiso’s Archive —
            </div>
          </section>
        </PullUpSection>
      </div>
    </div>
  );
};

