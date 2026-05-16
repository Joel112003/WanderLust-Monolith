/**
 * components/ui/Badge.jsx
 * Status and category badge.
 * Replaces repeated inline span patterns for booking/listing statuses.
 *
 * Usage:
 *   <Badge variant="success">Confirmed</Badge>
 *   <Badge variant="pending">Pending</Badge>
 *   <Badge status="approved" />  ← auto-maps status string to variant
 */
import { cn } from '../../utils/cn';

const VARIANTS = {
  success:  'bg-emerald-50  text-emerald-700 border-emerald-200',
  error:    'bg-red-50      text-red-700     border-red-200',
  warning:  'bg-amber-50   text-amber-700   border-amber-200',
  info:     'bg-blue-50    text-blue-700    border-blue-200',
  neutral:  'bg-zinc-100   text-zinc-600    border-zinc-200',
  pending:  'bg-yellow-50  text-yellow-700  border-yellow-200',
};

const STATUS_MAP = {
  approved:  'success',
  confirmed: 'success',
  active:    'success',
  pending:   'pending',
  rejected:  'error',
  cancelled: 'error',
  inactive:  'neutral',
};

const Badge = ({ variant, status, children, className }) => {
  const resolvedVariant = variant || STATUS_MAP[status] || 'neutral';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5',
        'text-[11px] font-semibold uppercase tracking-wide',
        VARIANTS[resolvedVariant],
        className,
      )}
    >
      {children || status}
    </span>
  );
};

export default Badge;
