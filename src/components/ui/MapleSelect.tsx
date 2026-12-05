import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { EASE_OUT_EXPO } from '../motion/Reveal';

export interface MapleSelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface MapleSelectProps<T extends string = string> {
  id?: string;
  value: T;
  options: readonly MapleSelectOption<T>[];
  onChange: (nextValue: T) => void;
  ariaLabel?: string;
  variant?: 'pill' | 'field';
  placement?: 'bottom' | 'top';
  className?: string;
  menuClassName?: string;
}

/**
 * Custom Editorial Luxury rounded dropdown menu replacing native OS select popups.
 */
export function MapleSelect<T extends string = string>({
  id,
  value,
  options,
  onChange,
  ariaLabel,
  variant = 'field',
  placement = 'bottom',
  className = '',
  menuClassName = '',
}: MapleSelectProps<T>) {
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [open, setOpen] = useState(false);
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );
  const [highlightedIndex, setHighlightedIndex] = useState(selectedIndex);

  const selectedOption = options[selectedIndex] ?? options[0];

  useEffect(() => {
    setHighlightedIndex(selectedIndex);
  }, [selectedIndex, open]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  function commitSelection(nextValue: T) {
    onChange(nextValue);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % options.length);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      return;
    }

    if (event.key === 'Home') {
      event.preventDefault();
      setHighlightedIndex(0);
      return;
    }

    if (event.key === 'End') {
      event.preventDefault();
      setHighlightedIndex(options.length - 1);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const target = options[highlightedIndex];
      if (target) {
        commitSelection(target.value);
      }
      return;
    }

    if (event.key === 'Tab') {
      setOpen(false);
    }
  }

  const triggerBase =
    variant === 'pill'
      ? 'flex w-full cursor-pointer items-center justify-between gap-2 rounded-full bg-[#F7EBF0] px-3.5 py-2 text-left text-xs font-semibold text-[#1F161A] transition-colors hover:bg-[#F0DFE6]/70 sm:bg-transparent sm:hover:bg-[#F7EBF0]/80'
      : 'flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#E5D2DA] bg-[#FFFFFF] px-3 py-2 text-left text-xs font-medium text-[#1F161A] transition-colors hover:border-[#C59B5F]';

  const positionClasses =
    placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={triggerBase}
      >
        <span className="truncate">{selectedOption?.label ?? ''}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#C59B5F]' : 'text-[#635259]'
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: placement === 'top' ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === 'top' ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            className={`absolute left-0 z-30 max-h-60 w-full min-w-[210px] overflow-y-auto rounded-2xl border border-[#E5D2DA] bg-[#FFFFFF] p-1.5 shadow-[0_14px_34px_-8px_rgba(31,22,26,0.16)] ${positionClasses} ${menuClassName}`}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isHighlighted = index === highlightedIndex;

              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => commitSelection(option.value)}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#F7EBF0] font-semibold text-[#4A152C]'
                      : isHighlighted
                        ? 'bg-[#F0DFE6] font-medium text-[#1F161A]'
                        : 'font-medium text-[#1F161A] hover:bg-[#F0DFE6]'
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected ? (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#C59B5F]"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
