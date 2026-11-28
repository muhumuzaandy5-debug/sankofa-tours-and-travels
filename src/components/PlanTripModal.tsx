import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import {
  CurrencyCode,
  formatPrice,
  SANKOFA_LOGO_PATH,
  TREK_ROUTES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER_RAW,
} from '../data/expeditions';

interface PlanTripModalProps {
  isOpen: boolean;
  initialRouteId?: string;
  initialDeparture?: string;
  initialTravelStyle?: string;
  currency: CurrencyCode;
  onClose: () => void;
}

const EAST_AFRICA_EXTENSIONS: { label: string; addUsdPerGuest: number }[] = [
  { label: 'Bwindi Mountain Gorilla Tracking (+$1,450)', addUsdPerGuest: 1450 },
  { label: 'Queen Elizabeth Wildlife Safari (+$890)', addUsdPerGuest: 890 },
  { label: 'Kibale Chimpanzee Forest Walk (+$540)', addUsdPerGuest: 540 },
  { label: 'Serengeti & Ngorongoro Extension (Custom)', addUsdPerGuest: 0 },
];

export function PlanTripModal({
  isOpen,
  initialRouteId,
  initialDeparture,
  initialTravelStyle,
  currency,
  onClose,
}: PlanTripModalProps) {
  const [routeId, setRouteId] = useState(initialRouteId || TREK_ROUTES[0].id);
  const [travelStyle, setTravelStyle] = useState(initialTravelStyle || 'Private Guided');
  const [departureWindow, setDepartureWindow] = useState(initialDeparture || 'July 2027');
  const [partySize, setPartySize] = useState('2');
  const [selectedExtensions, setSelectedExtensions] = useState<string[]>([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialRouteId) setRouteId(initialRouteId);
    if (initialDeparture) setDepartureWindow(initialDeparture);
    if (initialTravelStyle) setTravelStyle(initialTravelStyle);
  }, [initialRouteId, initialDeparture, initialTravelStyle]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedRoute = TREK_ROUTES.find((r) => r.id === routeId);
  const selectedRouteName =
    routeId === 'custom-east-africa'
      ? 'Custom East Africa Multi-Park Journey'
      : selectedRoute?.name || TREK_ROUTES[0].name;

  const guestsCount = Math.max(1, Number(partySize) || 1);
  const baseUsdPerGuest = selectedRoute?.priceUsd ?? 3150;
  const extensionsUsdPerGuest = EAST_AFRICA_EXTENSIONS.reduce(
    (sum, ext) => (selectedExtensions.includes(ext.label) ? sum + ext.addUsdPerGuest : sum),
    0
  );
  const hasCustomExt = selectedExtensions.some((e) => e.includes('Custom')) || routeId === 'custom-east-africa';
  const estimatedTotalUsd = (baseUsdPerGuest + extensionsUsdPerGuest) * guestsCount;

  const toggleExtension = (ext: string) => {
    setSelectedExtensions((prev) =>
      prev.includes(ext) ? prev.filter((item) => item !== ext) : [...prev, ext]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name so our lead guide can address you.');
      return;
    }
    if (!emailValid) {
      setErrorMsg('Please provide a valid email address for your expedition dossier.');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`SNK-2027-${randomNum}`);
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setErrorMsg('');
    setCopied(false);
    onClose();
  };

  const inquiryText = [
    `Hello Sankofa Tours and Travels (${submittedRef || 'New Inquiry'}),`,
    `Name: ${fullName.trim() || 'Guest'}`,
    `Email: ${email.trim() || 'Not provided'}`,
    whatsapp.trim() ? `Client WhatsApp/Phone: ${whatsapp.trim()}` : null,
    `Expedition: ${selectedRouteName}`,
    `Format: ${travelStyle} | ${partySize} ${Number(partySize) === 1 ? 'Guest' : 'Guests'}`,
    `Preferred Window: ${departureWindow}`,
    selectedExtensions.length > 0 ? `Extensions: ${selectedExtensions.join(', ')}` : null,
    `Estimated Budget: ${formatPrice(estimatedTotalUsd, currency)}${hasCustomExt ? '+ (subject to custom lodges)' : ''} for ${guestsCount} ${guestsCount === 1 ? 'Guest' : 'Guests'}`,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappSummaryUrl = `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(
    inquiryText
  )}`;
  const mailtoSummaryUrl = `mailto:expeditions@sankofatours.ug?subject=${encodeURIComponent(
    `Expedition Inquiry (${submittedRef || '2027'}): ${selectedRouteName}`
  )}&body=${encodeURIComponent(inquiryText)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E1A14]/70 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-trip-title"
    >
      <div className="relative w-full max-w-2xl bg-[#FAF8F4] text-[#0E1A14] rounded-xl border border-[#0E1A14]/15 shadow-2xl my-auto overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-[#0E1A14]/10 bg-[#F4F1EA]">
          <div className="flex items-center gap-3.5">
            <img
              src={SANKOFA_LOGO_PATH}
              alt="Sankofa Tours and Travels logo"
              referrerPolicy="no-referrer"
              className="h-14 w-14 object-contain mix-blend-multiply shrink-0"
            />
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A67428]">
                Sankofa Tours and Travels · Concierge Desk
              </p>
              <h2 id="plan-trip-title" className="font-serif text-2xl sm:text-3xl font-medium mt-0.5">
                {submittedRef ? 'Send Your Expedition Brief' : 'Plan Your Rwenzori Ascent'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close expedition planner"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#0E1A14]/70 hover:text-[#0E1A14] hover:bg-[#0E1A14]/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-6 sm:p-8 space-y-5">
            <div className="p-5 bg-white border border-[#0E1A14]/12 rounded-lg space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-mono font-semibold text-[#B87D24] tabular-nums">
                  Ref: {submittedRef}
                </p>
                <span className="text-xs font-medium text-[#1C2A22]">
                  Ready to send to {WHATSAPP_DISPLAY}
                </span>
              </div>
              <p className="font-serif text-2xl font-medium text-[#0E1A14]">
                Tap below to send your brief directly to our WhatsApp Guide Desk.
              </p>
              <pre className="text-xs text-[#1C2A22] bg-[#F4F1EA] p-3.5 rounded-sm border border-[#0E1A14]/10 whitespace-pre-wrap font-sans leading-relaxed">
                {inquiryText}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#D9A14A] text-[#0E1A14] hover:bg-[#E7B562] rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Send Now via WhatsApp ({WHATSAPP_DISPLAY})
              </a>

              <a
                href={mailtoSummaryUrl}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium bg-[#0E1A14] text-[#FAF8F4] hover:bg-[#1E3328] rounded-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-[#F0BE64]" aria-hidden="true" />
                Send by Email
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs font-medium border border-[#0E1A14]/20 text-[#0E1A14] hover:bg-[#0E1A14]/5 rounded-sm transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#256D43]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs text-[#3E4C44]">
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="underline underline-offset-4 hover:text-[#0E1A14]"
              >
                ← Edit Details
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="hover:text-[#0E1A14]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 max-h-[78vh] overflow-y-auto">
            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 text-sm bg-[#8B2E24]/10 border border-[#8B2E24]/30 text-[#6F2018] rounded-md"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="expedition-route" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                  Primary Expedition
                </label>
                <select
                  id="expedition-route"
                  value={routeId}
                  onChange={(e) => setRouteId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
                >
                  {TREK_ROUTES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.days}d · From {formatPrice(r.priceUsd, currency)})
                    </option>
                  ))}
                  <option value="custom-east-africa">Custom East Africa Multi-Park Journey</option>
                </select>
              </div>

              <div>
                <label htmlFor="travel-style" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                  Travel Format
                </label>
                <select
                  id="travel-style"
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
                >
                  <option value="Private Guided">Private Guided (Your Own Dates)</option>
                  <option value="Small Group">Small Group (Max 8 Climbers)</option>
                  <option value="Bespoke Helicopter & Lodge">Bespoke Charter &amp; Sanctuary Lodge</option>
                </select>
              </div>

              <div>
                <label htmlFor="departure-window" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                  Preferred Month / Window
                </label>
                <input
                  id="departure-window"
                  type="text"
                  value={departureWindow}
                  onChange={(e) => setDepartureWindow(e.target.value)}
                  placeholder="e.g., July 2027"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
                />
              </div>

              <div>
                <label htmlFor="party-size" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                  Climbers / Travellers
                </label>
                <select
                  id="party-size"
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
                >
                  {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'Guest (Solo)' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* East Africa Extensions */}
            <div>
              <span className="block text-xs font-medium text-[#3E4C44] mb-2">
                Optional East Africa Extensions
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EAST_AFRICA_EXTENSIONS.map((ext) => {
                  const checked = selectedExtensions.includes(ext.label);
                  return (
                    <label
                      key={ext.label}
                      className={`flex items-center gap-2.5 p-2.5 text-xs rounded-sm border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#0E1A14]/5 border-[#0E1A14]/35 font-medium'
                          : 'bg-white border-[#0E1A14]/15 text-[#3E4C44]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleExtension(ext.label)}
                        className="accent-[#0E1A14]"
                      />
                      <span>{ext.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="guest-name" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Dr. Clara Lindqvist"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
                />
              </div>

              <div>
                <label htmlFor="guest-email" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="guest-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="clara@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="guest-whatsapp" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                WhatsApp or Phone Number (Optional)
              </label>
              <input
                id="guest-whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+41 79 000 00 00"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
              />
            </div>

            <div>
              <label htmlFor="guest-notes" className="block text-xs font-medium text-[#3E4C44] mb-1.5">
                Altitude Experience &amp; Tailoring Notes
              </label>
              <textarea
                id="guest-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share past trekking experience, dietary preferences, or East Africa safari lodges of interest..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0E1A14]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
              />
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#0E1A14]/10">
              <div className="space-y-0.5">
                <p className="text-xs font-mono font-semibold text-[#0E1A14] tabular-nums">
                  Est. {formatPrice(estimatedTotalUsd, currency)}
                  {hasCustomExt ? '+' : ''} · {guestsCount} {guestsCount === 1 ? 'Guest' : 'Guests'}
                </p>
                <p className="text-[11px] text-[#3E4C44]">
                  Sends directly via WhatsApp ({WHATSAPP_DISPLAY}) or Email · Reply within 6h
                </p>
              </div>
              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold bg-[#D9A14A] text-[#0E1A14] hover:bg-[#E7B562] transition-colors rounded-sm whitespace-nowrap"
              >
                Review &amp; Send via WhatsApp
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
