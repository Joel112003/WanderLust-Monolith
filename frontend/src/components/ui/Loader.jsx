/**
 * components/ui/Loader.jsx
 * Reusable loading states.
 * Replaces scattered Loader2 spinner patterns across components.
 *
 * Usage:
 *   <Loader />                      — full-page centered spinner
 *   <Loader size="sm" />            — small inline spinner
 *   <Loader overlay />              — overlay on parent container
 *   <Loader text="Loading trips…"/> — spinner with label
 */
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const SIZES = {
  xs:  { spinner: 14, text: 'text-xs' },
  sm:  { spinner: 18, text: 'text-sm' },
  md:  { spinner: 28, text: 'text-sm' },
  lg:  { spinner: 40, text: 'text-base' },
  xl:  { spinner: 56, text: 'text-lg' },
};

const Loader = ({
  size = 'md',
  text,
  overlay = false,
  className,
}) => {
  const { spinner, text: textSize } = SIZES[size] || SIZES.md;

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3',
        overlay
          ? 'absolute inset-0 z-50 bg-white/70 backdrop-blur-sm'
          : 'min-h-[200px]',
        className,
      )}
    >
      <Loader2
        size={spinner}
        className="animate-spin text-rose-500"
      />
      {text && (
        <p className={cn('font-medium text-zinc-500', textSize)}>{text}</p>
      )}
    </div>
  );
};

/** Inline spinner — use inside buttons or inline text */
export const InlineLoader = ({ size = 16, className }) => (
  <Loader2 size={size} className={cn('animate-spin', className)} />
);

export default Loader;
