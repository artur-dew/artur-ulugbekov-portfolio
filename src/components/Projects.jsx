import { CheckCircle2, ExternalLink, Github, ImageIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { projects } from '../data/projects.js';
import Section from './Section.jsx';

function Screenshots({ project, name }) {
  const { t } = useTranslation();
  const shots = project.screenshots.length ? project.screenshots : [null, null, null];
  return (
    <div>
      <h4 className="mb-3 font-display text-lg font-semibold">{t('projects.screenshots')}</h4>
      <ul className="grid gap-4 sm:grid-cols-3">
        {shots.map((src, i) => (
          <li key={src ?? i} className="glass aspect-video overflow-hidden rounded-2xl">
            {src ? (
              <img src={src} alt={`${name} ${i + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-sm text-mute">
                <ImageIcon size={22} aria-hidden="true" />{t('projects.screenshotPlaceholder')}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project }) {
  const { t } = useTranslation();
  const key = `projects.items.${project.id}`;
  const name = t(`${key}.name`);
  const features = t(`${key}.features`, { returnObjects: true });
  const architecture = t(`${key}.architecture`, { returnObjects: true });

  return (
    <article className="relative rounded-[2rem] bg-gradient-to-br from-violet/60 via-cyan/30 to-rose/50 p-px">
      <div className="rounded-[calc(2rem-1px)] bg-panel p-7 sm:p-10">
        {project.featured && <p className="mb-3 inline-block rounded-full bg-violet/20 px-3 py-1 text-sm font-medium text-violet">{t('projects.featured')}</p>}
        <h3 className="font-display text-3xl font-bold sm:text-4xl">{name}</h3>
        <p className="mt-2 text-lg text-mute">{t(`${key}.tagline`)}</p>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h4 className="mb-3 font-display text-lg font-semibold">{t('projects.overview')}</h4>
            <p className="max-w-prose leading-relaxed text-fog/90">{t(`${key}.overview`)}</p>
            <h4 className="mb-3 mt-8 font-display text-lg font-semibold">{t('projects.stack')}</h4>
            <ul className="flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </div>
          <div>
            <h4 className="mb-3 font-display text-lg font-semibold">{t('projects.architecture')}</h4>
            <ul className="space-y-2.5">
              {architecture.map((a) => (
                <li key={a} className="flex gap-3 text-fog/90"><CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-cyan" />{a}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <h4 className="mb-3 font-display text-lg font-semibold">{t('projects.features')}</h4>
          <ul className="flex flex-wrap gap-2">{features.map((f) => <li key={f} className="chip">{f}</li>)}</ul>
        </div>

        <div className="mt-10"><Screenshots project={project} name={name} /></div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary"><Github size={18} aria-hidden="true" />{t('projects.viewGithub')}</a>
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost"><ExternalLink size={18} aria-hidden="true" />{t('projects.viewDemo')}</a>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  return (
    <Section id="projects" title={t('projects.title')} subtitle={t('projects.subtitle')}>
      <div className="space-y-8">{projects.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
    </Section>
  );
}
