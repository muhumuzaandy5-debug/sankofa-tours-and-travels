import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Minus,
} from 'lucide-react';
import {
  CurrencyCode,
  formatPrice,
  TREK_ROUTES,
  TrekRoute,
  WHATSAPP_NUMBER_RAW,
} from '../data/expeditions';
import { ImageWithFallback } from './ImageWithFallback';
import { SankofaDivider } from './SankofaDivider';

interface RouteDossierViewProps {
  route: TrekRoute;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onSelectRoute: (routeId: string) => void;
  onBack: () => void;
  onBookDeparture: (routeId: string, departureWindow?: string) => void;
}

export function RouteDossierView({
  route,
  currency,
  onChangeCurrency,
  onSelectRoute,
  onBack,
  onBookDeparture,
}: RouteDossierViewProps) {
  const [expandedDays, setExpandedDays] = useState<number[]>([1]);
  const [selectedMapDay, setSelectedMapDay] = useState<number>(1);
  const [checkedGear, setCheckedGear] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`sankofa_gear_${route.id}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setExpandedDays([1]);
    setSelectedMapDay(1);
    setOpenFaqIndex(0);
    try {
      const saved = localStorage.getItem(`sankofa_gear_${route.id}`);
      setCheckedGear(saved ? JSON.parse(saved) : {});
    } catch {
      setCheckedGear({});
    }
  }, [route.id]);

  useEffect(() => {
    try {
      localStorage.setItem(`sankofa_gear_${route.id}`, JSON.stringify(checkedGear));
    } catch {
      // Ignore storage quota errors
    }
  }, [route.id, checkedGear]);

  const toggleDay = (day: number) => {
    setExpandedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
    setSelectedMapDay(day);
  };

  const toggleAllDays = () => {
    if (expandedDays.length === route.itinerary.length) {
      setExpandedDays([]);
    } else {
      setExpandedDays(route.itinerary.map((d) => d.day));
    }
  };

  const toggleGearItem = (itemId: string) => {
    setCheckedGear((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const totalGearCount = route.gearList.reduce((acc, cat) => acc + cat.items.length, 0);
  const checkedGearCount = Object.values(checkedGear).filter(Boolean).length;

  // Compute SVG topographic elevation profile points
  const minElev = 1400;
  const maxElev = 5300;
  const svgWidth = 760;
  const svgHeight = 230;
  const padX = 48;
  const padY = 32;

  const points = route.itinerary.map((item, idx) => {
    const x =
      route.itinerary.length === 1
        ? svgWidth / 2
        : padX + (idx / (route.itinerary.length - 1)) * (svgWidth - padX * 2);
    const normalizedY = (item.elevationM - minElev) / (maxElev - minElev);
    const y = svgHeight - padY - normalizedY * (svgHeight - padY * 2);
    return { x, y, item };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${points[0].x},${svgHeight - padY} ${polylinePoints} ${points[points.length - 1].x},${svgHeight - padY}`;
  const activeDayItem =
    route.itinerary.find((d) => d.day === selectedMapDay) || route.itinerary[0];

  return (
    <article className="bg-[#F4F1EA] text-[#0E1A14] pb-24 md:pb-16">
      {/* Top Breadcrumb & Route Switcher Bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0E1A14]/75 hover:text-[#0E1A14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to All Expeditions
          </button>

          <div
            role="group"
            aria-label="Switch trek route"
            className="hidden lg:inline-flex items-center p-1 bg-[#EAE4D7] rounded-md border border-[#0E1A14]/10"
          >
            {TREK_ROUTES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectRoute(r.id)}
                className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                  r.id === route.id
                    ? 'bg-[#0E1A14] text-[#F4F1EA]'
                    : 'text-[#0E1A14]/75 hover:text-[#0E1A14]'
                }`}
              >
                {r.id === 'central-circuit'
                  ? 'Central Circuit (7d)'
                  : r.id === 'kilembe-trail'
                    ? 'Kilembe Route (8d)'
                    : 'Foothills (1–3d)'}
              </button>
            ))}
          </div>
        </div>

        {/* Currency Switch */}
        <div
          role="group"
          aria-label="Currency selector"
          className="inline-flex items-center p-1 bg-[#EAE4D7] rounded-md border border-[#0E1A14]/10"
        >
          {(['USD', 'UGX'] as CurrencyCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeCurrency(code)}
              className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors tabular-nums whitespace-nowrap ${
                currency === code
                  ? 'bg-[#0E1A14] text-[#F4F1EA]'
                  : 'text-[#0E1A14]/70 hover:text-[#0E1A14]'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Dossier Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="relative h-[420px] sm:h-[520px] rounded-xl overflow-hidden bg-[#0E1A14]">
          <ImageWithFallback
            src={route.image}
            alt={route.imageAlt}
            loading="eager"
            fallbackTitle={route.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A14]/90 via-[#0E1A14]/45 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12 max-w-4xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C8913A] mb-3">
              {route.kicker}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium text-[#F4F1EA] leading-[1.06]">
              {route.name}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#F4F1EA]/85 max-w-2xl">
              {route.tagline}
            </p>
          </div>
        </div>

        {/* Full-Width 5-Stat Dossier Bar */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-[#0E1A14]/10 border border-[#0E1A14]/10 rounded-lg overflow-hidden">
          <div className="bg-[#FAF8F4] p-5">
            <p className="text-xs text-[#3E4C44]">Duration</p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#0E1A14] tabular-nums">
              {route.days} Days
            </p>
          </div>
          <div className="bg-[#FAF8F4] p-5">
            <p className="text-xs text-[#3E4C44]">Max Altitude</p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#0E1A14] tabular-nums">
              {route.maxAltitudeM.toLocaleString('en-US')} m
            </p>
          </div>
          <div className="bg-[#FAF8F4] p-5">
            <p className="text-xs text-[#3E4C44]">Grade</p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#0E1A14]">
              {route.difficulty}
            </p>
          </div>
          <div className="bg-[#FAF8F4] p-5">
            <p className="text-xs text-[#3E4C44]">Best Windows</p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#0E1A14]">
              {route.bestMonths}
            </p>
          </div>
          <div className="bg-[#FAF8F4] p-5 col-span-2 sm:col-span-1">
            <p className="text-xs text-[#3E4C44]">From</p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#0E1A14] tabular-nums">
              {formatPrice(route.priceUsd, currency)}
            </p>
          </div>
        </div>
      </section>

      {/* Overview & Interactive Topographic Route Map */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 md:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A67428]">
              Expedition Overview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight">
              Trailhead: {route.startGate}
            </h2>
            <p className="text-base text-[#3E4C44] leading-relaxed">{route.overview}</p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookDeparture(route.id)}
                className="px-6 py-3 text-sm font-medium bg-[#C8913A] text-[#0E1A14] hover:bg-[#B8822E] transition-colors rounded-sm whitespace-nowrap"
              >
                Request This Expedition
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(
                  `Hello Sankofa Tours and Travels, I would like to discuss the ${route.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0E1A14] hover:text-[#A67428] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Ask a Guide on WhatsApp
              </a>
            </div>
          </div>

          {/* Interactive SVG Topographic Elevation Profile */}
          <div className="lg:col-span-7 bg-white border border-[#0E1A14]/10 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#0E1A14]">
                  Interactive Camp &amp; Altitude Profile
                </h3>
                <p className="text-xs text-[#3E4C44] mt-0.5">
                  Select any camp node to inspect daily elevation and habitat
                </p>
              </div>
              <span className="font-mono text-xs text-[#A67428] tabular-nums">
                Summit: {route.summitPeak}
              </span>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full min-w-[520px] h-auto"
                role="img"
                aria-label={`Elevation profile for ${route.name}`}
              >
                <defs>
                  <linearGradient id="elevFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#C8913A" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0E1A14" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Subtle altitude gridlines */}
                {[2000, 3000, 4000, 5000].map((alt) => {
                  const y =
                    svgHeight -
                    padY -
                    ((alt - minElev) / (maxElev - minElev)) * (svgHeight - padY * 2);
                  return (
                    <g key={alt}>
                      <line
                        x1={padX}
                        y1={y}
                        x2={svgWidth - padX}
                        y2={y}
                        stroke="#0E1A14"
                        strokeOpacity="0.08"
                        strokeDasharray="3 4"
                      />
                      <text
                        x={6}
                        y={y + 4}
                        fontSize="10"
                        fill="#3E4C44"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {alt}m
                      </text>
                    </g>
                  );
                })}

                <polygon points={areaPoints} fill="url(#elevFill)" />
                <polyline
                  points={polylinePoints}
                  fill="none"
                  stroke="#0E1A14"
                  strokeWidth="2.2"
                />

                {points.map(({ x, y, item }) => {
                  const isActive = item.day === selectedMapDay;
                  return (
                    <g
                      key={item.day}
                      className="cursor-pointer"
                      onClick={() => {
                        setSelectedMapDay(item.day);
                        if (!expandedDays.includes(item.day)) {
                          setExpandedDays((prev) => [...prev, item.day]);
                        }
                      }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 7 : 5}
                        fill={isActive ? '#C8913A' : '#0E1A14'}
                        stroke="#FAF8F4"
                        strokeWidth="2"
                      />
                      <text
                        x={x}
                        y={svgHeight - 8}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight={isActive ? '700' : '500'}
                        fill={isActive ? '#0E1A14' : '#3E4C44'}
                      >
                        D{item.day}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Node Readout */}
            <div className="mt-4 pt-4 border-t border-[#0E1A14]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#A67428] tabular-nums">
                  Day {activeDayItem.day} · {activeDayItem.elevationM.toLocaleString('en-US')} m ·{' '}
                  {activeDayItem.durationHours}
                </p>
                <p className="font-serif text-xl font-medium text-[#0E1A14] mt-0.5">
                  {activeDayItem.camp} — {activeDayItem.title}
                </p>
              </div>
              <span className="text-xs text-[#3E4C44]">{activeDayItem.habitat}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-12">
        <SankofaDivider label="Day-by-Day Ascent" />
      </div>

      {/* Day-by-Day Itinerary Accordion */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A67428]">
              Day-by-Day Route
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-1">
              Expedition Itinerary
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleAllDays}
            className="text-xs font-medium text-[#0E1A14] underline underline-offset-4 hover:text-[#A67428] transition-colors"
          >
            {expandedDays.length === route.itinerary.length
              ? 'Collapse All Days'
              : 'Expand All Days'}
          </button>
        </div>

        <div className="border-t border-[#0E1A14]/15 divide-y divide-[#0E1A14]/15">
          {route.itinerary.map((day) => {
            const isOpen = expandedDays.includes(day.day);
            return (
              <div key={day.day} className="py-5">
                <button
                  type="button"
                  onClick={() => toggleDay(day.day)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A] rounded-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                    <span className="font-mono text-xs text-[#A67428] tabular-nums w-16 shrink-0">
                      Day {String(day.day).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-medium text-[#0E1A14] group-hover:text-[#A67428] transition-colors">
                      {day.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <span className="hidden md:inline font-mono text-xs text-[#3E4C44] tabular-nums">
                      {day.elevationM.toLocaleString('en-US')} m · {day.distanceKm} km ·{' '}
                      {day.durationHours}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#0E1A14]/60" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#0E1A14]/60" aria-hidden="true" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-4 sm:pl-21 grid grid-cols-1 md:grid-cols-12 gap-6 text-sm text-[#3E4C44]">
                    <p className="md:col-span-8 leading-relaxed text-base">{day.summary}</p>
                    <div className="md:col-span-4 space-y-1.5 text-xs border-t md:border-t-0 md:border-l border-[#0E1A14]/10 pt-3 md:pt-0 md:pl-5">
                      <p>
                        <span className="text-[#0E1A14] font-medium">Camp:</span> {day.camp}
                      </p>
                      <p className="tabular-nums">
                        <span className="text-[#0E1A14] font-medium">Gain / Loss:</span>{' '}
                        {day.elevationChange}
                      </p>
                      <p>
                        <span className="text-[#0E1A14] font-medium">Zone:</span> {day.habitat}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Included / Not Included & Interactive Gear Checklist */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Included / Excluded */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A67428]">
                Expedition Clarity
              </p>
              <h2 className="font-serif text-3xl font-medium mt-1">
                What Is Included
              </h2>
              <ul className="mt-5 space-y-3">
                {route.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0E1A14]/85">
                    <Check
                      className="w-4 h-4 text-[#A67428] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#0E1A14]/10">
              <h3 className="font-serif text-2xl font-medium">Not Included</h3>
              <ul className="mt-4 space-y-2.5">
                {route.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#3E4C44]">
                    <Minus
                      className="w-4 h-4 text-[#3E4C44]/60 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Gear Checklist */}
          <div className="lg:col-span-6 bg-white border border-[#0E1A14]/10 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A67428]">
                  Interactive Packing List
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-1">
                  Essential Gear Checklist
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#3E4C44] tabular-nums">
                  {checkedGearCount} / {totalGearCount} ready
                </span>
                {checkedGearCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedGear({})}
                    className="text-xs font-medium text-[#A67428] underline underline-offset-4 hover:text-[#0E1A14]"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              {route.gearList.map((group) => (
                <div key={group.category}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3E4C44] mb-3">
                    {group.category}
                  </h3>
                  <div className="space-y-2">
                    {group.items.map((item) => {
                      const checked = !!checkedGear[item.id];
                      return (
                        <label
                          key={item.id}
                          className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#0E1A14]/[0.04] border-[#0E1A14]/25'
                              : 'bg-[#FAF8F4] border-[#0E1A14]/10 hover:border-[#0E1A14]/25'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleGearItem(item.id)}
                            className="mt-1 h-4 w-4 accent-[#0E1A14] rounded-sm shrink-0"
                          />
                          <div className="text-sm">
                            <p
                              className={`font-medium ${
                                checked ? 'line-through text-[#3E4C44]' : 'text-[#0E1A14]'
                              }`}
                            >
                              {item.name}
                            </p>
                            <p className="text-xs text-[#3E4C44] mt-0.5">{item.note}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dates & Prices Table */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A67428]">
              2027 Departures
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-1">
              Dates &amp; Expedition Tariffs
            </h2>
          </div>
          <p className="text-xs text-[#3E4C44]">
            All rates per climber · Inclusive of UWA permits &amp; mountain crew
          </p>
        </div>

        <div className="bg-white border border-[#0E1A14]/10 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#0E1A14]/10 text-xs uppercase tracking-wider text-[#3E4C44] bg-[#FAF8F4]">
                  <th className="py-4 px-5 font-medium">Departure Window</th>
                  <th className="py-4 px-5 font-medium">Style</th>
                  <th className="py-4 px-5 font-medium">Season Notes</th>
                  <th className="py-4 px-5 font-medium">Availability</th>
                  <th className="py-4 px-5 font-medium text-right">Per Climber</th>
                  <th className="py-4 px-5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0E1A14]/10 text-sm">
                {route.departures.map((dep) => (
                  <tr key={dep.id} className="hover:bg-[#FAF8F4]/70 transition-colors">
                    <td className="py-4 px-5 font-medium text-[#0E1A14] whitespace-nowrap tabular-nums">
                      {dep.window}
                    </td>
                    <td className="py-4 px-5 text-[#3E4C44] whitespace-nowrap">{dep.style}</td>
                    <td className="py-4 px-5 text-[#3E4C44]">{dep.seasonNote}</td>
                    <td className="py-4 px-5 text-[#0E1A14] whitespace-nowrap tabular-nums">
                      {dep.spotsRemaining} places open
                    </td>
                    <td className="py-4 px-5 font-mono font-medium text-[#0E1A14] text-right whitespace-nowrap tabular-nums">
                      {formatPrice(dep.priceUsd, currency)}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onBookDeparture(route.id, dep.window)}
                        className="px-4 py-2 text-xs font-medium bg-[#0E1A14] text-[#F4F1EA] hover:bg-[#C8913A] hover:text-[#0E1A14] transition-colors rounded-sm whitespace-nowrap"
                      >
                        Hold Space
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Route FAQ */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-20">
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A67428]">
          Preparation &amp; Safety
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-1 mb-6">
          Frequently Asked Questions
        </h2>
        <div className="border-t border-[#0E1A14]/15 divide-y divide-[#0E1A14]/15">
          {route.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-xl font-medium text-[#0E1A14]">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#0E1A14]/60 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#0E1A14]/60 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-[#3E4C44] leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Compact Mobile Sticky Enquire Bar (under 15% mobile height cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-[#0E1A14] text-[#F4F1EA] border-t border-[#F4F1EA]/15 px-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-mono text-[#C8913A] truncate tabular-nums">
            From {formatPrice(route.priceUsd, currency)}
          </p>
          <p className="text-xs text-[#F4F1EA]/80 truncate">{route.name}</p>
        </div>
        <button
          type="button"
          onClick={() => onBookDeparture(route.id)}
          className="px-4 py-2 text-xs font-medium bg-[#C8913A] text-[#0E1A14] rounded-sm whitespace-nowrap shrink-0"
        >
          Enquire Now
        </button>
      </div>
    </article>
  );
}
