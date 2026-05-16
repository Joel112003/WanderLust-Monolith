/**
 * components/ui/Button.jsx
 * Reusable button with variants matching WanderLust design system.
 * Replaces the repeated inline <button> patterns across 15+ components.
 *
 * Usage:
 *   <Button variant="primary" onClick={...}>Pay Now</Button>
 *   <Button variant="ghost" size="sm" loading>Saving...</Button>
 */
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const VARIANTS = {
  primary:   'bg-rose-600 text-white hover:bg-rose-700 shadow-[0_4px_18px_rgba(225,29,72,0.35)] disabled:opacity-70',
  secondary: 'bg-zinc-900 text-white hover:bg-zinc-800',
  outline:   'border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50',
  ghost:     'bg-transparent text-zinc-700 hover:bg-zinc-100',
  danger:    'bg-red-600 text-white hover:bg-red-700',
  success:   'bg-emerald-600 text-white hover:bg-emerald-700',
  amber:     'bg-amber-500 text-white hover:bg-amber-600',
};

const SIZES = {
  xs: 'px-2.5 py-1 text-xs rounded-md',
  sm: 'px-3.5 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3.5 text-base rounded-2xl',
};

/**
 * @param {object} props
 * @param {'primary'|'secondary'|'outline'|'ghost'|'danger'|'success'|'amber'} [props.variant='primary']
 * @param {'xs'|'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.loading=false]
 * @param {boolean} [props.fullWidth=false]
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}) => (
  <button
    disabled={disabled || loading}
    className={cn(
      'inline-flex items-center justify-center gap-2 font-semibold',
      'transition-all duration-150 active:scale-[0.98]',
      'disabled:cursor-not-allowed disabled:opacity-60',
      VARIANTS[variant],
      SIZES[size],
      fullWidth && 'w-full',
      className,
    )}
    {...props}
  >
    {loading && <Loader2 size={16} className="animate-spin" />}
    {children}
  </button>
);

export default Button;
