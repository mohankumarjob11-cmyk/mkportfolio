import { useEffect, useState } from 'react';
import { Download, ExternalLink, Github, Globe, Linkedin, Mail, MapPin, Phone, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { downloadVerifiedPdf } from '../utils/resumeDownload';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(null);
    const result = await downloadVerifiedPdf(PROFILE.resumePath, PROFILE.resumeDownloadName);
    setDownloading(false);
    if (!result.ok) {
      setDownloadError(result.error ?? 'Download failed.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0b101d] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#070b14] px-5 py-3.5">
          <div>
            <p id="resume-modal-title" className="font-display text-sm font-semibold text-white">
              Resume · {PROFILE.name}
            </p>
            <p className="text-xs text-slate-400">Mohankumar_T_Resume.pdf</p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400 disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{downloading ? 'Preparing PDF...' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {downloadError && (
          <div className="border-b border-rose-500/30 bg-rose-500/10 px-5 py-2 text-xs text-rose-200">
            {downloadError}
          </div>
        )}

        {/* Crisp Styled Resume Document Preview */}
        <div className="overflow-y-auto bg-slate-950 p-4 sm:p-8">
          <article className="mx-auto max-w-[780px] overflow-hidden rounded-xl bg-white text-slate-900 shadow-xl">
            {/* Signature Midnight & Cyan Header */}
            <header className="bg-[#070b14] px-7 py-6 text-white">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight text-white">
                    {PROFILE.name.toUpperCase()}
                  </h1>
                  <p className="mt-1 text-xs font-medium tracking-wide text-cyan-300">
                    {PROFILE.roleHeadline} · {PROFILE.roleSubline}
                  </p>
                </div>
                <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-cyan-400/40 bg-[#0d1424]">
                  <img
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.name} portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-slate-800 pt-3.5 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300"
                >
                  <Mail className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  {PROFILE.contact.email}
                </a>
                <a
                  href={`tel:${PROFILE.contact.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300"
                >
                  <Phone className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  {PROFILE.contact.phone}
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300"
                >
                  <Linkedin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  linkedin.com/in/mohankumar-t-434aa9287
                </a>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300"
                >
                  <Github className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  github.com/mohankumarjob11-cmyk
                </a>
                <a
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300"
                >
                  <Globe className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  mohankumar-t-portfolio.ai.studio
                </a>
              </div>
            </header>

            <div className="space-y-5 px-7 py-6 text-xs leading-relaxed text-slate-700">
              {/* Career Objective */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                  Career Objective
                </h2>
                <p className="mt-2 text-slate-700">{PROFILE.careerObjective}</p>
              </section>

              {/* Education */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                  Education
                </h2>
                <div className="mt-2 space-y-2">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-semibold text-slate-900">{edu.degree}</p>
                        <p className="text-slate-600">
                          {edu.institution}
                          {edu.location ? `, ${edu.location}` : ''}
                        </p>
                      </div>
                      <span className="font-semibold text-cyan-800">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                  Technical Skills
                </h2>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <span className="font-semibold text-slate-900">{cat.title}: </span>
                      <span>{cat.items.map((item) => item.name).join(', ')}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                  Projects
                </h2>
                <div className="mt-2 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-slate-900">
                          {project.fullTitle ?? project.title}
                        </p>
                        <span className="text-[11px] font-medium text-cyan-800">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-slate-700">{project.description}</p>
                      {project.adminHighlights && (
                        <p className="mt-0.5 text-slate-600">
                          <span className="font-medium text-slate-800">Dual Portals:</span>{' '}
                          Customer storefront for prebooking &amp; gadget orders + Admin management dashboard.
                        </p>
                      )}
                      {!project.stackEditable && (
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Technologies: {project.technologies.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Internships */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                  Internships
                </h2>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {INTERNSHIPS.map((intern) => (
                    <div key={intern.index} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                      <p className="font-semibold text-slate-900">{intern.role}</p>
                      <p className="text-slate-600">
                        {intern.company}, {intern.location}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Publications & Certifications */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <section>
                  <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                    Publications
                  </h2>
                  <ul className="mt-2 space-y-2">
                    {PUBLICATIONS.map((pub) => (
                      <li key={pub.index}>
                        <p className="font-medium text-slate-900">{pub.title}</p>
                        <p className="text-[11px] text-slate-600">
                          {pub.venue} ({pub.venueType})
                          {pub.date ? ` · ${pub.date}` : ''}
                          {pub.journalNumber ? ` · Journal No: ${pub.journalNumber}` : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                    Certifications
                  </h2>
                  <ul className="mt-2 space-y-1">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.title}>
                        <span className="font-medium text-slate-900">{cert.title}</span>
                        <span className="text-slate-500"> — {cert.issuer}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Achievements & Additional Info */}
              <section>
                <h2 className="border-b border-slate-200 pb-1 text-[11px] font-bold tracking-[0.14em] text-cyan-800 uppercase">
                  Achievements, Workshops &amp; Languages
                </h2>
                <div className="mt-2 space-y-1">
                  <p>
                    <span className="font-semibold text-slate-900">Honors &amp; Activities: </span>
                    {ACHIEVEMENTS.map((a) => `${a.title} (${a.context})`).join(' · ')}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Areas of Interest: </span>
                    {PROFILE.areasOfInterest.join(' · ')}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Languages: </span>
                    {PROFILE.languages.map((l) => `${l.name} (${l.fluency})`).join(' · ')}
                  </p>
                </div>
              </section>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
