import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  body: string;
}

const SectionHeader = ({ eyebrow, title, body }: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl"
    >
      <p className="text-xs font-black uppercase text-accent tracking-wider">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-black text-snow sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-snow/60 sm:text-lg">{body}</p>
    </motion.div>
  );
};

export default SectionHeader;
