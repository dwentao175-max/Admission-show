import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const balancedTextStyle = {
  textWrap: 'balance',
} satisfies CSSProperties;

interface PageShellProps {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function PageShell({
  title,
  description,
  children,
  action,
  className,
  contentClassName,
}: PageShellProps) {
  return (
    <div className={cn('relative min-h-screen bg-white pt-28 text-neutral-950', className)}>
      <div className="pointer-events-none absolute inset-0 -z-10 page-grid-bg opacity-70" />
      <div className="pointer-events-none absolute right-[-20%] top-24 -z-10 size-[420px] rounded-full bg-[#EAECE9]/70 blur-3xl" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pb-20 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-5 border-b border-[#E8ECE6] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1
              className="text-4xl font-normal leading-[1.04] tracking-normal text-black md:text-6xl"
              style={balancedTextStyle}
            >
              {title}
            </h1>
            {description && (
              <p
                className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-[#5A635A] md:text-xl"
                style={balancedTextStyle}
              >
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
        <div className={cn('w-full', contentClassName)}>{children}</div>
      </div>
    </div>
  );
}

export function Surface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#EEF1ED] bg-white/85 shadow-[0_18px_60px_rgba(28,46,30,0.07)] backdrop-blur-sm',
        className
      )}
    >
      {children}
    </div>
  );
}
