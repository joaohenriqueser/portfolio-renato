import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  User,
} from 'lucide-react';
import { authorProfile } from '../data/projectsData';

export const AboutSection: React.FC = () => {
  const [photoOk, setPhotoOk] = useState(true);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  return (
    <section id="sobre" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* Card Principal: Sobre Mim */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="clean-card rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Identidade Pessoal */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-paper-100 border border-zinc-200/70 p-6">
              <div>
                <div className="flex items-center gap-4">
                  {photoOk ? (
                    <img
                      src={authorProfile.photoUrl}
                      alt={authorProfile.fullName}
                      onError={() => setPhotoOk(false)}
                      className="h-20 w-20 shrink-0 rounded-2xl object-cover border border-zinc-200 shadow-sm"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-xl font-semibold text-white">
                      {authorProfile.initials}
                    </div>
                  )}
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
                      <User className="h-3 w-3" /> Sobre mim
                    </span>
                    <h2 className="text-base sm:text-lg font-semibold leading-snug text-zinc-900">
                      {authorProfile.fullName}
                    </h2>
                    <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
                      <MapPin className="h-3.5 w-3.5" /> {authorProfile.location}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {authorProfile.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-white border border-zinc-200/80 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Botão do Arquivo de Portfólio (PDF em public/imagens/portfolio.pdf) */}
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-zinc-200/80 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPdfPreview((prev) => !prev)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 px-3.5 py-2.5 text-xs font-medium text-white transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>
                    {showPdfPreview
                      ? 'Ocultar Currículo / Portfólio (PDF)'
                      : 'Visualizar Currículo / Portfólio (PDF)'}
                  </span>
                </button>

                <a
                  href={authorProfile.portfolioPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-200 px-3 py-2.5 text-xs font-medium text-zinc-700 transition-colors"
                  title="Abrir PDF em nova guia"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Abrir PDF</span>
                </a>
              </div>
            </div>

            {/* Texto Pessoal + Competências */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Apresentação
              </span>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
                {authorProfile.aboutHeadline}
              </h3>

              <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                {authorProfile.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* 3 Pilares do Portfólio */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {authorProfile.softSkills.map((skill) => (
                  <div
                    key={skill.title}
                    className="rounded-2xl bg-paper-100 border border-zinc-200/70 p-3.5"
                  >
                    <p className="text-xs font-semibold text-zinc-900">
                      {skill.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visualizador Embutido do PDF (quando clicado) */}
          {showPdfPreview && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-paper-100">
              <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5 text-xs text-zinc-600">
                <span className="font-medium text-zinc-900">
                  Arquivo: public/imagens/portfolio.pdf
                </span>
                <a
                  href={authorProfile.portfolioPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-zinc-900 hover:underline"
                >
                  Abrir em tela cheia ↗
                </a>
              </div>
              <iframe
                src={authorProfile.portfolioPdfUrl}
                title="Currículo e Portfólio — João Henrique"
                className="h-[520px] w-full bg-white"
              />
            </div>
          )}
        </motion.div>

        {/* Trajetória: Formação Acadêmica (IFSP) & Experiência Profissional */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="clean-card rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <span className="text-xs font-medium text-zinc-400">
                  Formação Acadêmica
                </span>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {authorProfile.education.degree}
                </h3>
              </div>
            </div>

            <p className="mt-3 text-sm font-medium text-zinc-700">
              {authorProfile.education.school}
            </p>
            <span className="mt-1 inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600">
              Status: {authorProfile.education.status}
            </span>

            <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-xs sm:text-sm text-zinc-600">
              {authorProfile.education.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="clean-card rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <span className="text-xs font-medium text-zinc-400">
                  Experiência Profissional
                </span>
                <h3 className="text-lg font-semibold text-zinc-900">
                  Trajetória & Atuação
                </h3>
              </div>
            </div>

            <div className="mt-4 space-y-5 divide-y divide-zinc-100">
              {authorProfile.experiences.map((exp, idx) => (
                <div key={exp.company} className={idx > 0 ? 'pt-4' : ''}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-semibold text-zinc-900">
                      {exp.role}
                    </h4>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        exp.current
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                          : 'bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-zinc-600">
                    {exp.company}
                  </p>

                  <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-zinc-600">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-zinc-400 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Projetos Web do Portfólio (Cartinha, Proteus, Futebolzinho Shop) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="clean-card rounded-3xl p-6 sm:p-8"
        >
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Projetos Web Desenvolvidos
            </span>
            <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-zinc-900">
              Sistemas, Plataformas & Landing Pages
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {authorProfile.webProjects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col justify-between rounded-2xl bg-paper-100 border border-zinc-200/80 overflow-hidden"
              >
                <div>
                  {proj.imageUrl && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-zinc-200/70 bg-zinc-900">
                      <img
                        src={proj.imageUrl}
                        alt={proj.title}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      {proj.badge}
                    </span>
                    <h4 className="mt-1 text-lg font-semibold text-zinc-900">
                      {proj.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-white border border-zinc-200/80 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {'url' in proj && proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-900 hover:underline"
                    >
                      <span>{proj.linkLabel || 'Visitar site'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
