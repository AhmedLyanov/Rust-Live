"use client";

import { InputHTMLAttributes, useRef } from "react";
import { Search, X } from "lucide-react";

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  onClear?: () => void;
}

export function SearchField({
  value,
  onChange,
  onClear,
  placeholder = "Search",
  className = "",
  ...props
}: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const hasValue = Boolean(value && String(value).length > 0);

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (inputRef.current) {
      inputRef.current.value = "";
    }
    inputRef.current?.focus();
  };

  return (
    <div
      className={`group flex h-control-md w-full max-w-[400px] items-center gap-2 rounded-pill border border-border-input bg-bg-input px-3 transition-colors focus-within:border-border-focus focus-within:ring-1 focus-within:ring-border-focus ${className}`}
    >
      <Search className="h-icon-sm w-icon-sm shrink-0 text-icon-secondary" />

      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-fg-primary placeholder:text-fg-placeholder focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />

      {hasValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-pill text-icon-secondary transition-colors hover:text-icon-primary"
        >
          <X className="h-icon-sm w-icon-sm" />
        </button>
      )}
    </div>
  );
}
