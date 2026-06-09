import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={cn('space-y-4', align === 'center' && 'mx-auto max-w-3xl text-center')}>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d6a668]">{eyebrow}</p>
      <h2 className="font-display text-4xl text-white md:text-5xl">{title}</h2>
      <p className="max-w-2xl text-sm leading-7 text-stone-300 md:text-base">{description}</p>
    </div>
  );
}
