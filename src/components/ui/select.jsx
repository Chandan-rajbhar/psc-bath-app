import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Shadcn/ui-inspired Select dropdown component styled for PSCBATH.
 */
export function Select({
  value,
  onValueChange,
  options,
  placeholder = 'Select an option',
  id,
  'aria-label': ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-[#F8F9FB] px-3.5 py-2.5 text-left text-sm transition focus:outline-none ${
          open
            ? 'border-[#222B5E] ring-2 ring-[#222B5E]/15 bg-white'
            : 'border-[#E2E6EE] hover:border-[#CBD3E1]'
        }`}
      >
        <span className={`truncate ${selectedOption ? 'text-[#121826]' : 'text-[#6D7688]'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6D7688] transition-transform duration-150 ${
            open ? 'rotate-180 text-[#222B5E]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-[#E2E6EE] bg-white p-1 shadow-[0_12px_32px_rgba(18,24,38,0.14)] animate-page-in"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onValueChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                  isSelected
                    ? 'bg-[#EEF1F7] font-semibold text-[#222B5E]'
                    : 'text-[#121826] hover:bg-[#F8F9FB]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#222B5E]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
