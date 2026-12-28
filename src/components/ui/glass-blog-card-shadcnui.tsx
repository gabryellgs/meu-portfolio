import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface GlassBlogCardProps {
  title: string;
  excerpt: string;
  image: string;
  tags?: string[];
  className?: string;
}

/** Glass card layout adapted for the portfolio's soft skill cards. */
export function GlassBlogCard({
  title,
  excerpt,
  image,
  tags = [],
  className,
}: GlassBlogCardProps) {
  return (
    <motion.article
      className={cn(
        'group relative h-full w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl',
        className,
      )}
    >
      <motion.img
        src={image}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover brightness-90 transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-700/80 bg-black/45 px-2.5 py-1 text-xs font-semibold text-white/90 backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-lg font-bold leading-tight tracking-tight text-zinc-100">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {excerpt}
        </p>
      </div>
    </motion.article>
  );
}
