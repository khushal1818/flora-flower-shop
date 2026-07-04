import { motion } from 'framer-motion';

/**
 * Button
 * A reusable, animated call-to-action button.
 * variants: 'primary' | 'secondary' | 'outline' | 'ghost'
 */
export default function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  icon: Icon,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-sm md:text-base transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary dark:focus-visible:ring-primary-dark';

  const variants = {
    primary:
      'bg-primary dark:bg-primary-dark text-white shadow-soft hover:shadow-glow hover:-translate-y-0.5',
    secondary:
      'bg-secondary dark:bg-secondary-dark text-white shadow-soft hover:-translate-y-0.5',
    outline:
      'border-2 border-primary dark:border-primary-dark text-primary dark:text-primary-dark hover:bg-primary hover:text-white dark:hover:bg-primary-dark dark:hover:text-bgDark',
    ghost: 'text-primary dark:text-primary-dark hover:underline',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {Icon && <Icon className="text-lg" aria-hidden="true" />}
      {children}
    </motion.button>
  );
}
