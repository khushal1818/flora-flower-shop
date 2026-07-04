import { motion } from 'framer-motion';

/**
 * SectionHeading
 * Standardized heading block used across all pages for consistent
 * typography and scroll-reveal animation.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col ${alignment} mb-12 max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}
    >
      {eyebrow && (
        <span className="uppercase tracking-[0.2em] text-xs md:text-sm font-semibold text-secondary dark:text-secondary-dark mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg opacity-70 leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
