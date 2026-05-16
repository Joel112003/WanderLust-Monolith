/**
 * components/ui/EmptyState.jsx
 * Consistent empty state display.
 * Replaces the ad-hoc "no results" divs in 8+ components.
 *
 * Usage:
 *   <EmptyState icon={<Inbox size={40} />} title="No messages" message="Start a conversation" />
 *   <EmptyState title="No listings found" action={<Button>Create Listing</Button>} />
 */
import { cn } from '../../utils/cn';

const EmptyState = ({
  icon,
  title,
  message,
  action,
  className,
}) => (
  <div
    className={cn(
      'flex flex-col items-center justify-center gap-4 py-16 text-center',
      className,
    )}
  >
    {icon && (
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400">
        {icon}
      </div>
    )}
    {title && (
      <h3 className="text-base font-semibold text-zinc-800">{title}</h3>
    )}
    {message && (
      <p className="max-w-xs text-sm text-zinc-500">{message}</p>
    )}
    {action && <div className="mt-2">{action}</div>}
  </div>
);

export default EmptyState;
