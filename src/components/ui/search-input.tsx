import type { InputHTMLAttributes } from 'react';
import { Search } from 'lucide-react';

type SearchInputProps = InputHTMLAttributes<HTMLInputElement> & {
  containerClassName?: string;
};

export function SearchInput({ containerClassName = '', className = '', ...props }: SearchInputProps) {
  return (
    <label
      className={`flex items-center gap-2 rounded-full border border-border/30 bg-card/70 px-4 py-2 text-sm ${containerClassName}`.trim()}
    >
      <Search className="h-4 w-4" />
      <input
        type="search"
        className={`w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground ${className}`.trim()}
        {...props}
      />
    </label>
  );
}
