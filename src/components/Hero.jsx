import { motion } from 'framer-motion';
import { ArrowDown, Github, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { site } from '../data/site.js';

const chips = [
  { label: 'Node.js', pos: 'left-0 top-10' },
  { label: 'React', pos: 'right-0 top-4' },
  { label: 'PostgreSQL', pos: 'bottom-8 left-2' },
  { label: 'JWT', pos: 'bottom-16 right-0' },
];

const rise = (i) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.1 * i } });

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section id="home" aria-labelledby="home-title" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div aria-hidden="true" className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet/30 blur-[120px]" />
      <div aria-hidden="true" className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan/20 blur-[120px]" />
      <div aria-hidden="true" className="absolute right-1/3 top-1/2 h-64 w-64 rounded-full bg-rose/15 blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p {...rise(0)} className="glass inline-block rounded-full px-4 py-1.5 text-sm text-mute">{t('hero.role')}</motion.p>
          <motion.h1 id="home-title" {...rise(1)} className="grad-text mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.5rem]">{site.name}</motion.h1>
          <motion.p {...rise(2)} className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{t('hero.intro')}</motion.p>
          <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary"><ArrowDown size={18} aria-hidden="true" />{t('hero.ctaProjects')}</a>
            <a href="#contact" className="btn-ghost"><Mail size={18} aria-hidden="true" />{t('hero.ctaContact')}</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Github size={18} aria-hidden="true" />{t('hero.github')}</a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} role="img" aria-label={t('hero.visual')} className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
          <div className="ring-spin absolute inset-0 rounded-full opacity-80 blur-[2px]" />
          <div className="absolute inset-[5px] rounded-full bg-ink" />
          <div className="glass absolute inset-8 flex items-center justify-center rounded-full">
            <img src="/images/profile.jpg" alt="" aria-hidden="true" className="h-full w-full rounded-full object-cover" />
          </div>
          {chips.map((c, i) => (
            <motion.span key={c.label} aria-hidden="true" animate={{ y: [0, -8, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }} className={`glass absolute rounded-full px-3 py-1.5 text-xs font-semibold ${c.pos}`}>{c.label}</motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
