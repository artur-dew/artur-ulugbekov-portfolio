import { motion } from 'framer-motion';

export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.header initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="mb-12 max-w-2xl">
          <h2 id={`${id}-title`} className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-mute">{subtitle}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  );
}
