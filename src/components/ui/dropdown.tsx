import type { ReactNode } from 'react';

type DropdownProps = {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  summaryClassName?: string;
  menuClassName?: string;
  align?: 'left' | 'right';
};

export function Dropdown({
  summary,
  children,
  className = '',
  summaryClassName = '',
  menuClassName = '',
  align = 'left',
}: DropdownProps) {
  return (
    <details className={`group relative ${className}`.trim()}>
      <summary className={summaryClassName}>{summary}</summary>
      <div
        className={`${align === 'right' ? 'right-0' : 'left-0'} ${menuClassName}`.trim()}
      >
        {children}
      </div>
    </details>
  );
}
