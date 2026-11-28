import { SANKOFA_LOGO_PATH } from '../data/expeditions';

interface SankofaDividerProps {
  label?: string;
  dark?: boolean;
}

export function SankofaDivider({ label, dark = false }: SankofaDividerProps) {
  const lineClass = dark ? 'bg-[#F4F1EA]/15' : 'bg-[#0E1A14]/15';
  const labelClass = dark ? 'text-[#C8913A]' : 'text-[#A67428]';

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center gap-5">
      <div className={`h-px flex-1 ${lineClass}`} aria-hidden="true" />
      <div className="flex items-center gap-3.5 shrink-0">
        {dark ? (
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-md bg-[#FAF8F4] border border-[#C8913A]/50 p-1.5 shadow-sm">
            <img
              src={SANKOFA_LOGO_PATH}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
        ) : (
          <img
            src={SANKOFA_LOGO_PATH}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain mix-blend-multiply"
          />
        )}
        {label && (
          <span
            className={`text-[11px] font-medium tracking-[0.2em] uppercase whitespace-nowrap ${labelClass}`}
          >
            {label}
          </span>
        )}
      </div>
      <div className={`h-px flex-1 ${lineClass}`} aria-hidden="true" />
    </div>
  );
}
