import { useEffect, useRef, useState } from 'react';
import { ELEVATION_ZONES } from '../data/expeditions';

interface ElevationAscentProps {
  onSelectTrekRoute: (routeId: string) => void;
}

export function ElevationAscent({ onSelectTrekRoute }: ElevationAscentProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayMeters, setDisplayMeters] = useState(ELEVATION_ZONES[0].altitudeM);

  const activeZone = ELEVATION_ZONES[activeIndex];

  useEffect(() => {
    let rafPending = false;

    const updateOnScroll = () => {
      rafPending = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalScrollable = rect.height - viewportHeight * 0.55;
      if (totalScrollable <= 0) return;

      const rawProgress = (viewportHeight * 0.35 - rect.top) / totalScrollable;
      const clamped = Math.max(0, Math.min(1, rawProgress));
      const zoneIdx = Math.min(
        ELEVATION_ZONES.length - 1,
        Math.floor(clamped * ELEVATION_ZONES.length)
      );

      const interpolated = Math.round(1600 + clamped * (5109 - 1600));
      setActiveIndex((prev) => (prev === zoneIdx ? prev : zoneIdx));
      setDisplayMeters((prev) => (prev === interpolated ? prev : interpolated));
    };

    const handleScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectZone = (index: number) => {
    setActiveIndex(index);
    setDisplayMeters(ELEVATION_ZONES[index].altitudeM);
  };

  const isLight = activeZone.isLightSurface;
  const primaryText = isLight ? 'text-[#0E1A14]' : 'text-[#F4F1EA]';
  const secondaryText = isLight ? 'text-[#3E4C44]' : 'text-[#F4F1EA]/75';
  const borderClass = isLight ? 'border-[#0E1A14]/15' : 'border-[#F4F1EA]/15';

  return (
    <section
      ref={sectionRef}
      aria-labelledby="elevation-ascent-heading"
      style={{ backgroundColor: activeZone.bgHex }}
      className="relative transition-colors duration-700 py-24 md:py-36 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Altitude Telemetry */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8913A]">
              Vertical Ecology · Mount Stanley
            </p>
            <h2
              id="elevation-ascent-heading"
              className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] ${primaryText}`}
            >
              Five worlds between valley mist and equatorial ice.
            </h2>

            <div className={`pt-6 border-t ${borderClass}`}>
              <div className="flex items-baseline gap-3">
                <span
                  className={`font-serif text-6xl sm:text-7xl font-normal tracking-tight tabular-nums transition-colors duration-500 ${primaryText}`}
                >
                  {displayMeters.toLocaleString('en-US')}
                </span>
                <span className="font-mono text-lg text-[#C8913A] uppercase tracking-widest">
                  m
                </span>
              </div>
              <p className={`mt-2 text-sm ${secondaryText}`}>
                {activeZone.name} · {activeZone.campReference}
              </p>
            </div>

            {/* Progress Track Bar */}
            <div className="pt-2 space-y-3">
              <div
                className={`h-px w-full ${isLight ? 'bg-[#0E1A14]/15' : 'bg-[#F4F1EA]/20'} relative overflow-hidden`}
              >
                <div
                  className="h-full bg-[#C8913A] transition-all duration-500"
                  style={{ width: `${((activeIndex + 1) / ELEVATION_ZONES.length) * 100}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span className={secondaryText}>1,600 m Valley</span>
                <span className={secondaryText}>5,109 m Margherita</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onSelectTrekRoute('central-circuit')}
                className={`inline-flex items-center justify-center px-6 py-3 text-sm font-medium border transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A] ${
                  isLight
                    ? 'border-[#0E1A14] text-[#0E1A14] hover:bg-[#0E1A14] hover:text-[#F4F1EA]'
                    : 'border-[#F4F1EA]/40 text-[#F4F1EA] hover:border-[#C8913A] hover:text-[#C8913A]'
                }`}
              >
                Inspect 7-Day Ascent Profile
              </button>
            </div>
          </div>

          {/* Right Interactive Ecological Zone Steps */}
          <div className="lg:col-span-7 space-y-4">
            {ELEVATION_ZONES.map((zone, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelectZone(index)}
                  className={`w-full text-left p-6 sm:p-8 rounded-lg border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A] ${
                    isSelected
                      ? isLight
                        ? 'bg-white border-[#0E1A14]/25 shadow-sm'
                        : 'bg-[#F4F1EA]/10 border-[#C8913A]/70'
                      : isLight
                        ? 'bg-transparent border-[#0E1A14]/10 hover:border-[#0E1A14]/25'
                        : 'bg-transparent border-[#F4F1EA]/10 hover:border-[#F4F1EA]/30'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <span className="font-mono text-xs tracking-wider text-[#C8913A] tabular-nums">
                      {zone.rangeLabel} · {zone.temperature}
                    </span>
                    <span className={`text-xs ${secondaryText}`}>{zone.campReference}</span>
                  </div>

                  <h3 className={`font-serif text-2xl sm:text-3xl font-medium ${primaryText}`}>
                    {zone.name}
                  </h3>

                  <p className={`mt-2.5 text-sm sm:text-base leading-relaxed ${secondaryText}`}>
                    {zone.description}
                  </p>

                  <p className={`mt-3 text-xs ${secondaryText}`}>
                    Signature flora &amp; wildlife: <span className={primaryText}>{zone.flora}</span>
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
