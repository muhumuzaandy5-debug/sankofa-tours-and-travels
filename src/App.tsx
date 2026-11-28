import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Download,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CurrencyCode,
  formatPrice,
  GUEST_STORIES,
  GUIDES_PORTRAIT_IMAGE,
  HERO_IMAGE_PATH,
  HERO_IMAGE_SRCSET,
  JOURNEY_STYLES,
  SANKOFA_LOGO_PATH,
  SANKOFA_PILLARS,
  TRAVEL_MODES,
  TREK_ROUTES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER_RAW,
} from './data/expeditions';
import { Navbar } from './components/Navbar';
import { ElevationAscent } from './components/ElevationAscent';
import { RouteDossierView } from './components/RouteDossierView';
import { PlanTripModal } from './components/PlanTripModal';
import { ImageWithFallback } from './components/ImageWithFallback';
import { SankofaDivider } from './components/SankofaDivider';
import { downloadRwenzoriGuidePdf } from './utils/pdfGenerator';

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [activeJourneyId, setActiveJourneyId] = useState<string>(JOURNEY_STYLES[1].id);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [plannerRouteId, setPlannerRouteId] = useState<string | undefined>(undefined);
  const [plannerDeparture, setPlannerDeparture] = useState<string | undefined>(undefined);
  const [plannerStyle, setPlannerStyle] = useState<string | undefined>(undefined);

  // Free PDF Trek Guide form state
  const [guideEmail, setGuideEmail] = useState('');
  const [guideError, setGuideError] = useState('');
  const [guideDownloaded, setGuideDownloaded] = useState(false);

  const selectedRoute = TREK_ROUTES.find((r) => r.id === selectedRouteId) || null;
  const activeJourney =
    JOURNEY_STYLES.find((j) => j.id === activeJourneyId) || JOURNEY_STYLES[0];

  const handleOpenRoute = (routeId: string) => {
    setSelectedRouteId(routeId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    setSelectedRouteId(null);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const openPlanner = (opts?: {
    routeId?: string;
    departure?: string;
    style?: string;
  }) => {
    setPlannerRouteId(opts?.routeId);
    setPlannerDeparture(opts?.departure);
    setPlannerStyle(opts?.style);
    setPlannerOpen(true);
  };

  const handleGuideSubmit = (e: FormEvent) => {
    e.preventDefault();
    setGuideError('');
    const trimmed = guideEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setGuideError('Please enter a valid email address to download the 2027 Trek Dossier.');
      return;
    }
    downloadRwenzoriGuidePdf(trimmed);
    setGuideDownloaded(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#0E1A14]">
      <Navbar
        onNavigateHome={handleNavigateHome}
        onOpenPlanner={() => openPlanner({ routeId: selectedRoute?.id })}
      />

      {selectedRoute ? (
        <main className="flex-1">
          <RouteDossierView
            route={selectedRoute}
            currency={currency}
            onChangeCurrency={setCurrency}
            onSelectRoute={handleOpenRoute}
            onBack={() => handleNavigateHome('treks')}
            onBookDeparture={(routeId, departure) =>
              openPlanner({ routeId, departure })
            }
          />
        </main>
      ) : (
        <main className="flex-1">
          {/* 1. Full-Bleed Atmospheric Hero */}
          <section className="relative min-h-[580px] sm:min-h-[650px] lg:min-h-[82vh] flex items-end bg-[#0E1A14] overflow-hidden">
            <div className="absolute inset-0 overflow-hidden hero-blur-backdrop">
              <ImageWithFallback
                src={HERO_IMAGE_PATH}
                srcSet={HERO_IMAGE_SRCSET}
                sizes="100vw"
                alt="Roped mountaineering team ascending the snow-covered Stanley Glacier above the clouds in the Rwenzori Mountains"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                fallbackTitle="Stanley Glacier · 5,109 m"
                className="w-full h-full object-cover object-[42%_50%] sm:object-[46%_50%] lg:object-[55%_50%] contrast-[1.04] saturate-[1.06]"
              />
              {/* Bottom scrim: crisp text legibility over snow while keeping upper peaks and climbers bright */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A14]/90 via-[#0E1A14]/52 via-42% to-transparent lg:from-[#0E1A14]/82 lg:via-[#0E1A14]/35 lg:via-38%" />
              {/* Centered lower radial vignette on desktop so clouds & upper ridges stay radiant */}
              <div className="hidden lg:block absolute inset-0 bg-[radial-gradient(ellipse_68%_55%_at_50%_100%,rgba(14,26,20,0.72)_0%,rgba(14,26,20,0.28)_55%,transparent_82%)]" />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-40 sm:pt-48 lg:pt-28 pb-10 sm:pb-14 lg:pb-16">
              <div className="max-w-3xl mx-auto text-center drop-shadow-[0_2px_16px_rgba(14,26,20,0.8)]">
                <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[4.25rem] font-medium text-[#FAF8F4] leading-[1.05] tracking-tight">
                  The Mountains Ptolemy Dreamed Of.
                </h1>
                <p className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-xl text-[#FAF8F4]/95 max-w-2xl mx-auto leading-relaxed">
                  Rwenzori, the legendary Mountains of the Moon. Climb back into the oldest story in Africa, and come down with your own.
                </p>
                <p className="mt-3 text-xs sm:text-sm font-medium tracking-[0.06em] text-[#F0BE64]">
                  Guided by people who carry their ancestors&apos; trails in their feet.
                </p>

                <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={() => openPlanner({ routeId: 'central-circuit' })}
                    className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm font-semibold bg-[#D9A14A] text-[#0E1A14] hover:bg-[#E7B562] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                  >
                    Claim Your 2027 Summit
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigateHome('treks')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FAF8F4] hover:text-[#F0BE64] transition-colors whitespace-nowrap underline underline-offset-4"
                  >
                    Compare Routes &amp; Dates
                  </button>
                </div>
              </div>

              {/* Grounded Regional Trust Markers in Hero */}
              <div className="mt-8 sm:mt-10 lg:mt-12 pt-4 sm:pt-5 border-t border-[#FAF8F4]/25 flex flex-wrap items-center justify-between gap-3 sm:gap-4 text-xs text-[#FAF8F4]/90">
                <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5">
                  <span className="font-medium text-[#FAF8F4]">1:2 Certified Guide Ratio</span>
                  <span aria-hidden="true">·</span>
                  <span>Direct Bakonzo Rope Teams</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(
                      'Hello Sankofa Tours and Travels, I want to reserve 2027 Rwenzori summit dates.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#F0BE64] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    Live Guide Desk ({WHATSAPP_DISPLAY})
                  </a>
                </div>
                <span className="font-mono tabular-nums text-[#F0BE64]">
                  Margherita Peak · 5,109 m
                </span>
              </div>
            </div>
          </section>

          {/* 2. Brand Statement: Sankofa ("Return and Fetch It") */}
          <section
            id="our-story"
            className="py-24 md:py-32 px-5 sm:px-8 border-b border-[#0E1A14]/10"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Architectural Night Green Heritage Plaque */}
              <div className="lg:col-span-5 bg-[#0E1A14] text-[#FAF8F4] rounded-xl p-8 sm:p-10 flex flex-col items-center justify-between text-center border border-[#C8913A]/40">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#F0BE64]">
                  Adinkra Heritage · Sankofa
                </p>

                <div className="my-6 w-72 sm:w-80 rounded-lg bg-[#FAF8F4] border border-[#C8913A]/60 p-3 shadow-lg">
                  <img
                    src={SANKOFA_LOGO_PATH}
                    alt="Sankofa — Return and Get It African heritage bird emblem"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain mix-blend-multiply"
                  />
                </div>

                <div className="w-full pt-5 border-t border-[#FAF8F4]/20 space-y-1">
                  <p className="font-serif italic text-xl text-[#FAF8F4]">
                    “Se wo were fi na wosankofa a yenkyi”
                  </p>
                  <p className="text-xs text-[#FAF8F4]/85">
                    It is never wrong to return for what endures
                  </p>
                </div>
              </div>

              {/* Editorial Philosophy & Provenance Grid */}
              <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
                <div className="space-y-5">
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B87D24]">
                    The Sankofa Standard · Rare Altitude, Unmatched Soul
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-[#0E1A14]">
                    Others climb crowded trails. You step into Africa’s untamed myth.
                  </h2>
                  <p className="text-base sm:text-lg text-[#1C2A22] leading-relaxed max-w-2xl">
                    Before Kilimanjaro had lines at sunrise, Ptolemy called the Rwenzoris the Mountains
                    of the Moon—a surreal kingdom of towering giant lobelias, emerald moss cathedrals,
                    and glistening equatorial glaciers. Sankofa Tours and Travels puts fourth-generation
                    Bakonzo summit masters beside you at every pitch, paired with seamless private-lodge
                    comfort across Uganda and East Africa.
                  </p>
                  <p className="font-serif italic text-2xl text-[#0E1A14]">
                    Zero tourist queues. Pure equatorial ice. A story you will tell for the rest of your life.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#0E1A14]/15">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#B87D24] tabular-nums">01.</p>
                    <p className="font-serif text-xl font-semibold text-[#0E1A14] mt-1">
                      Bakonzo Custodians
                    </p>
                    <p className="text-xs text-[#1C2A22] mt-1.5 leading-relaxed">
                      Every rope team is led by veteran guides born along the Rwenzori valleys.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#B87D24] tabular-nums">02.</p>
                    <p className="font-serif text-xl font-semibold text-[#0E1A14] mt-1">
                      Unrushed Acclimatization
                    </p>
                    <p className="text-xs text-[#1C2A22] mt-1.5 leading-relaxed">
                      Measured 7- and 8-day profiles built for clear sunrise summits at 5,109 m.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#B87D24] tabular-nums">03.</p>
                    <p className="font-serif text-xl font-semibold text-[#0E1A14] mt-1">
                      Seamless East Africa
                    </p>
                    <p className="text-xs text-[#1C2A22] mt-1.5 leading-relaxed">
                      Private charters connecting glaciers to Bwindi gorillas and Rift savannahs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Editorial Word from the CEO */}
            <div className="max-w-7xl mx-auto mt-14 pt-12 border-t border-[#0E1A14]/15 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B87D24]">
                  A Word from the CEO
                </p>
                <p className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#0E1A14] leading-snug">
                  Mr. Rubajuna Jensen Taremwa
                </p>
                <p className="text-xs text-[#1C2A22]/85">
                  Chief Executive Officer · Sankofa Tours and Travels
                </p>
              </div>

              <blockquote className="lg:col-span-8 border-l-2 border-[#C8913A] pl-5 sm:pl-7 font-serif italic text-xl sm:text-2xl text-[#0E1A14] leading-relaxed">
                “I founded Sankofa Tours and Travels out of a deep love for African heritage—our elders’
                reverence for the mountains, our living traditions, and the warmth of East African
                hospitality. Every expedition we craft honors that legacy so you return home not just
                with summit photographs, but having truly felt Africa’s soul.”
              </blockquote>
            </div>
          </section>

          {/* 3. "Which way will you climb?" — Asymmetric Flagship Rwenzori Gallery */}
          <section id="treks" className="py-24 md:py-32 px-5 sm:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B87D24]">
                    2027 Rwenzori Departures · Strictly Capped Permits
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-medium mt-2 leading-tight text-[#0E1A14]">
                    Choose your ascent to the roof of Uganda.
                  </h2>
                </div>

                {/* Interactive Currency Toggle */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-[#1C2A22]">Tariffs in</span>
                  <div
                    role="group"
                    aria-label="Currency toggle"
                    className="inline-flex items-center p-1 bg-[#EAE4D7] rounded-md border border-[#0E1A14]/15"
                  >
                    {(['USD', 'UGX'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`px-3 py-1 text-xs font-semibold rounded-sm transition-colors tabular-nums whitespace-nowrap ${
                          currency === code
                            ? 'bg-[#0E1A14] text-[#FAF8F4]'
                            : 'text-[#0E1A14]/80 hover:text-[#0E1A14]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lead Flagship Feature Card (Central Circuit) */}
              {TREK_ROUTES[0] && (
                <div className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#0E1A14]/15 bg-[#0E1A14] text-[#FAF8F4] mb-8">
                  <button
                    type="button"
                    onClick={() => handleOpenRoute(TREK_ROUTES[0].id)}
                    className="lg:col-span-7 relative min-h-[340px] sm:min-h-[460px] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A]"
                  >
                    <ImageWithFallback
                      src={TREK_ROUTES[0].image}
                      alt={TREK_ROUTES[0].imageAlt}
                      fallbackTitle={TREK_ROUTES[0].name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A14]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-mono text-[#FAF8F4] tabular-nums">
                      <span>{TREK_ROUTES[0].startGate}</span>
                      <span className="text-[#F0BE64] font-semibold">
                        Peak {TREK_ROUTES[0].maxAltitudeM.toLocaleString('en-US')} m
                      </span>
                    </div>
                  </button>

                  <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
                    <div className="space-y-4">
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#FAF8F4]/20 pb-4">
                        <span className="font-mono text-xs tracking-[0.16em] uppercase font-semibold text-[#F0BE64]">
                          01 · Flagship Traverse
                        </span>
                        <span className="font-mono text-xs text-[#FAF8F4]/90 tabular-nums">
                          {TREK_ROUTES[0].days} Days · {TREK_ROUTES[0].groupSize}
                        </span>
                      </div>

                      <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.08] text-[#FAF8F4]">
                        {TREK_ROUTES[0].name}
                      </h3>
                      <p className="text-sm sm:text-base text-[#FAF8F4]/95 leading-relaxed">
                        {TREK_ROUTES[0].overview}
                      </p>

                      <div className="pt-2 grid grid-cols-2 gap-4 text-xs border-t border-[#FAF8F4]/15">
                        <div className="pt-3">
                          <span className="text-[#FAF8F4]/75 block">Best Windows</span>
                          <span className="text-[#FAF8F4] font-semibold mt-0.5 block">
                            {TREK_ROUTES[0].bestMonths}
                          </span>
                        </div>
                        <div className="pt-3">
                          <span className="text-[#FAF8F4]/75 block">Expedition Tariff</span>
                          <span className="font-mono text-[#F0BE64] font-semibold mt-0.5 block tabular-nums">
                            From {formatPrice(TREK_ROUTES[0].priceUsd, currency)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#FAF8F4]/20">
                      <button
                        type="button"
                        onClick={() => openPlanner({ routeId: TREK_ROUTES[0].id })}
                        className="inline-flex items-center gap-2.5 px-6 py-3 text-xs tracking-[0.12em] uppercase font-semibold bg-[#D9A14A] text-[#0E1A14] hover:bg-[#E7B562] transition-colors rounded-sm whitespace-nowrap"
                      >
                        Reserve 7-Day Dates
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenRoute(TREK_ROUTES[0].id)}
                        className="text-xs font-semibold text-[#FAF8F4] hover:text-[#F0BE64] underline underline-offset-4 transition-colors"
                      >
                        Inspect Day-by-Day Dossier
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Complementary Pair: Kilembe Route & Foothills Bamboo Hikes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {TREK_ROUTES.slice(1).map((route, idx) => (
                  <div
                    key={route.id}
                    className="group bg-white border border-[#0E1A14]/15 rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:border-[#C8913A]/75"
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenRoute(route.id)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1A14] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A]"
                    >
                      <ImageWithFallback
                        src={route.image}
                        alt={route.imageAlt}
                        fallbackTitle={route.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A14]/80 via-[#0E1A14]/15 to-transparent" />
                      <div className="absolute bottom-4 left-6 right-6 flex items-baseline justify-between gap-2 text-[#FAF8F4]">
                        <span className="font-mono text-xs font-medium tabular-nums">
                          0{idx + 2} · {route.days} Days · {route.maxAltitudeM.toLocaleString('en-US')} m
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#F0BE64] tabular-nums">
                          From {formatPrice(route.priceUsd, currency)}
                        </span>
                      </div>
                    </button>

                    <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                      <div>
                        <p className="text-xs font-semibold text-[#B87D24]">
                          {route.difficulty} · {route.bestMonths} · {route.groupSize}
                        </p>
                        <h3 className="font-serif text-3xl font-semibold text-[#0E1A14] mt-2">
                          {route.name}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base text-[#1C2A22] leading-relaxed">
                          {route.tagline}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-[#0E1A14]/12 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => handleOpenRoute(route.id)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1A14] hover:text-[#B87D24] transition-colors whitespace-nowrap"
                        >
                          See Dates &amp; Reserve
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="font-mono text-xs font-medium text-[#1C2A22]">{route.startGate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SankofaDivider label="Rwenzori Vertical Ecology" />

          {/* 4. Signature Elevation Scroll Feature: 1,600 m to 5,109 m */}
          <ElevationAscent onSelectTrekRoute={handleOpenRoute} />

          {/* 5. "What kind of journey?" — East Africa Journeys */}
          <section id="journeys" className="py-24 md:py-32 px-5 sm:px-8 border-b border-[#0E1A14]/10">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B87D24]">
                    Glaciers to Silverbacks · Tailor-Made East Africa
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-medium mt-2 leading-tight text-[#0E1A14]">
                    Turn one summit into the journey of a lifetime.
                  </h2>
                </div>
                <p className="text-xs font-mono font-medium text-[#1C2A22] tabular-nums">
                  01 — 05 Curated Disciplines
                </p>
              </div>

              {/* Architectural Numbered Editorial Tab Rail */}
              <div
                role="tablist"
                aria-label="East Africa Journey Categories"
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-y border-[#0E1A14]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#0E1A14]/10 bg-[#FAF8F4]"
              >
                {JOURNEY_STYLES.map((style, idx) => {
                  const active = style.id === activeJourney.id;
                  return (
                    <button
                      key={style.id}
                      id={`journey-tab-${style.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls="journey-tabpanel"
                      onClick={() => setActiveJourneyId(style.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          const next = JOURNEY_STYLES[(idx + 1) % JOURNEY_STYLES.length];
                          setActiveJourneyId(next.id);
                        } else if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          const prev =
                            JOURNEY_STYLES[(idx - 1 + JOURNEY_STYLES.length) % JOURNEY_STYLES.length];
                          setActiveJourneyId(prev.id);
                        }
                      }}
                      className={`px-5 py-4 text-left transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A] ${
                        active
                          ? 'bg-[#0E1A14] text-[#FAF8F4]'
                          : 'text-[#0E1A14] hover:bg-[#EAE4D7]/70'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[11px] font-semibold tabular-nums ${
                          active ? 'text-[#F0BE64]' : 'text-[#B87D24]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="mt-1 block font-serif text-lg font-semibold leading-snug">
                        {style.name}
                      </span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-[#F0BE64]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Journey Asymmetric Editorial Showcase */}
              <div
                id="journey-tabpanel"
                role="tabpanel"
                aria-labelledby={`journey-tab-${activeJourney.id}`}
                className="mt-8 grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#0E1A14]/15 bg-white"
              >
                <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[460px] bg-[#0E1A14] overflow-hidden">
                  <ImageWithFallback
                    key={activeJourney.id}
                    src={activeJourney.image}
                    alt={activeJourney.imageAlt}
                    fallbackTitle={activeJourney.name}
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A14]/80 via-[#0E1A14]/15 to-transparent" />
                  <div className="absolute bottom-6 left-7 right-7 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF8F4]">
                    <span className="font-medium">{activeJourney.region}</span>
                    <span className="font-mono font-semibold text-[#F0BE64] tabular-nums">
                      {activeJourney.duration} · From {formatPrice(activeJourney.startingUsd, currency)}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 lg:p-12 bg-[#FAF8F4]">
                  <div className="space-y-5">
                    <p className="text-xs font-mono font-semibold text-[#B87D24] tabular-nums">
                      {activeJourney.duration} · {activeJourney.region}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.12] text-[#0E1A14]">
                      {activeJourney.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-[#1C2A22] leading-relaxed">
                      {activeJourney.description}
                    </p>

                    <ul className="pt-4 space-y-3 border-t border-[#0E1A14]/15">
                      {activeJourney.highlights.map((hl) => (
                        <li key={hl} className="text-sm font-medium text-[#0E1A14] flex items-baseline gap-3">
                          <span className="font-mono text-xs text-[#B87D24]" aria-hidden="true">
                            —
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 border-t border-[#0E1A14]/12 mt-8 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        openPlanner({
                          routeId:
                            activeJourney.id === 'trekking'
                              ? 'central-circuit'
                              : 'custom-east-africa',
                          style: 'Private Guided',
                        })
                      }
                      className="inline-flex items-center gap-2.5 px-6 py-3 text-xs tracking-[0.12em] uppercase font-semibold bg-[#0E1A14] text-[#FAF8F4] hover:bg-[#C8913A] hover:text-[#0E1A14] transition-colors rounded-sm whitespace-nowrap"
                    >
                      Reserve This Custom Journey
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-xs font-semibold text-[#1C2A22] tabular-nums">
                      From {formatPrice(activeJourney.startingUsd, currency)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Guide Philosophy & How You Can Travel */}
          <section className="py-24 md:py-32 px-5 sm:px-8 bg-[#EAE4D7]/55">
            <div className="max-w-7xl mx-auto space-y-20">
              {/* Guide Quote & Portrait Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6 relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0E1A14]">
                  <ImageWithFallback
                    src={GUIDES_PORTRAIT_IMAGE}
                    alt="Ugandan Bakonzo mountain guides and porters crossing the Bigo Bog boardwalk surrounded by giant lobelias in the Rwenzori Mountains"
                    fallbackTitle="Bakonzo Mountain Team"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A67428]">
                    Guided by 142 Margherita Peak Summits
                  </p>
                  <blockquote className="font-serif text-2xl sm:text-4xl font-medium leading-[1.2] text-[#0E1A14]">
                    “When first light strikes Stanley Glacier and you stand above two countries on
                    equatorial ice, every ridge becomes pure electric joy—and our Bakonzo team
                    brings you down safely to hot fires and warm celebration.”
                  </blockquote>
                  <div className="pt-2 text-sm text-[#3E4C44]">
                    <p className="font-semibold text-[#0E1A14]">Masereka Moses</p>
                    <p>Lead High-Altitude Guide · 142 Margherita Peak Summits · Kasese Native</p>
                  </div>
                </div>
              </div>

              {/* 3 Travel Formats */}
              <div className="pt-12 border-t border-[#0E1A14]/15">
                <div className="max-w-xl mb-10">
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A67428]">
                    How You Travel
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-2">
                    Three ways to claim the mountain—all effortless.
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TRAVEL_MODES.map((mode) => (
                    <div
                      key={mode.id}
                      className="bg-[#FAF8F4] border border-[#0E1A14]/10 rounded-xl p-7 flex flex-col justify-between space-y-6"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#A67428]">{mode.subtitle}</p>
                        <h3 className="font-serif text-2xl font-medium text-[#0E1A14] mt-2">
                          {mode.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#3E4C44] leading-relaxed">
                          {mode.description}
                        </p>
                        <ul className="mt-5 space-y-2 text-xs text-[#0E1A14]/85">
                          {mode.details.map((d) => (
                            <li key={d} className="flex items-baseline gap-2">
                              <span className="text-[#A67428]" aria-hidden="true">
                                ·
                              </span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => openPlanner({ style: mode.title })}
                        className="text-left text-sm font-medium text-[#0E1A14] hover:text-[#A67428] transition-colors inline-flex items-center gap-2"
                      >
                        Inquire About {mode.title}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <SankofaDivider label="Heritage & Stewardship" />

          {/* 7. Community, Conservation & Proof (Why Sankofa + Guest Stories) */}
          <section id="conservation" className="py-20 md:py-28 px-5 sm:px-8">
            <div className="max-w-7xl mx-auto space-y-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4 space-y-4">
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A67428]">
                    Responsible Ascent
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight">
                    Why climbers trust Sankofa in the Rwenzoris.
                  </h2>
                  <p className="text-sm sm:text-base text-[#3E4C44] leading-relaxed">
                    Every expedition directly sustains Bakonzo mountain families, enforces strict
                    15 kg porter load limits, and protects Uganda’s fragile alpine bogs.
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {SANKOFA_PILLARS.map((pillar) => (
                    <div
                      key={pillar.number}
                      className="bg-white border border-[#0E1A14]/10 rounded-xl p-6 sm:p-7 space-y-3"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-xs text-[#A67428] tabular-nums">
                          {pillar.number}.
                        </span>
                        <span className="font-mono text-xs text-[#3E4C44] tabular-nums">
                          {pillar.metric}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-[#0E1A14]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#3E4C44] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Claim-to-Proof Adjacent Guest Stories */}
              <div className="pt-16 border-t border-[#0E1A14]/10">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A67428]">
                      Verified Expedition Logs
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium mt-1">
                      Stories from the trail.
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#3E4C44]">
                    <ShieldCheck className="w-4 h-4 text-[#A67428]" aria-hidden="true" />
                    <span>UTB Licensed · AUTO Member · 24/7 Satellite Monitored</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {GUEST_STORIES.map((story) => (
                    <figure
                      key={story.id}
                      className="bg-[#FAF8F4] border border-[#0E1A14]/10 rounded-xl p-7 sm:p-8 flex flex-col justify-between space-y-6"
                    >
                      <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-[#0E1A14]">
                        “{story.quote}”
                      </blockquote>
                      <figcaption className="pt-4 border-t border-[#0E1A14]/10 space-y-1 text-xs text-[#3E4C44]">
                        <p className="text-sm font-semibold text-[#0E1A14]">
                          {story.guestName} · {story.location}
                        </p>
                        <p>
                          {story.expedition} · {story.dateLabel}
                        </p>
                        <p className="text-[#A67428] font-medium pt-0.5">{story.outcome}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 8. Free 2027 Trek Guide PDF Lead Capture */}
          <section className="py-20 md:py-28 px-5 sm:px-8 bg-[#0E1A14] text-[#F4F1EA]">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-4">
                  <span className="w-18 h-18 rounded-md bg-[#FAF8F4] border border-[#C8913A]/65 p-1.5 shrink-0">
                    <img
                      src={SANKOFA_LOGO_PATH}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </span>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8913A]">
                    Sankofa Expedition Preparation
                  </p>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
                  Lock in your 2027 Summit Blueprint before permits sell out.
                </h2>
                <p className="text-sm sm:text-base text-[#F4F1EA]/85 leading-relaxed max-w-xl">
                  Get instant access to our Central Circuit vs. Kilembe comparison, glacier temperature
                  windows, technical gear checklist, and prime Bwindi gorilla permit dates in one PDF.
                </p>
              </div>

              <div className="lg:col-span-5">
                {guideDownloaded ? (
                  <div className="p-6 rounded-xl bg-[#16261E] border border-[#C8913A]/40 space-y-3">
                    <p className="font-serif text-2xl text-[#F4F1EA]">
                      Your 2027 Trek Dossier is downloading.
                    </p>
                    <p className="text-xs text-[#F4F1EA]/75 leading-relaxed">
                      Prepared for <span className="text-[#C8913A]">{guideEmail}</span>. If your
                      browser blocked automatic downloads, click below to save it manually.
                    </p>
                    <button
                      type="button"
                      onClick={() => downloadRwenzoriGuidePdf(guideEmail)}
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#C8913A] underline underline-offset-4"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Download PDF Again
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleGuideSubmit} className="space-y-3">
                    <label htmlFor="guide-email" className="sr-only">
                      Email address for PDF download
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="guide-email"
                        type="email"
                        required
                        value={guideEmail}
                        onChange={(e) => setGuideEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="flex-1 px-4 py-3 text-sm bg-[#16261E] text-[#F4F1EA] placeholder:text-[#F4F1EA]/45 border border-[#F4F1EA]/20 rounded-sm focus:outline-none focus:border-[#C8913A]"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#C8913A] text-[#0E1A14] hover:bg-[#B8822E] transition-colors rounded-sm whitespace-nowrap shrink-0"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        Get PDF Guide
                      </button>
                    </div>
                    {guideError && (
                      <p role="alert" className="text-xs text-[#E5988B]">
                        {guideError}
                      </p>
                    )}
                    <p className="text-xs text-[#F4F1EA]/55">
                      Instant PDF download · Zero spam, seasonal mountain dispatches only.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* 9. Quiet 3-Column Footer with Sankofa Emblem & Prominent WhatsApp */}
      <footer className="bg-[#EAE4D7] text-[#0E1A14] border-t border-[#0E1A14]/10 py-16 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#0E1A14]/10">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={SANKOFA_LOGO_PATH}
                  alt="Sankofa Tours and Travels logo"
                  referrerPolicy="no-referrer"
                  className="h-28 w-28 object-contain mix-blend-multiply shrink-0"
                />
                <span className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
                  Sankofa Tours and Travels
                </span>
              </div>
              <p className="text-sm text-[#3E4C44] max-w-xs leading-relaxed">
                Rwenzori mountain ascents and bespoke East Africa journeys operated from Kasese &amp;
                Kampala, Uganda.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_RAW}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#0E1A14] text-[#F4F1EA] hover:bg-[#1E3328] rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C8913A]" aria-hidden="true" />
                WhatsApp Guide Desk · {WHATSAPP_DISPLAY}
              </a>
            </div>

            <div className="md:col-span-2 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3E4C44]">
                Expeditions
              </p>
              <ul className="space-y-2 text-[#0E1A14]/85">
                {TREK_ROUTES.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => handleOpenRoute(r.id)}
                      className="text-left hover:text-[#A67428] transition-colors"
                    >
                      {r.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3E4C44]">
                East Africa &amp; Story
              </p>
              <ul className="space-y-2 text-[#0E1A14]/85">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveJourneyId('gorillas');
                      handleNavigateHome('journeys');
                    }}
                    className="hover:text-[#A67428] transition-colors"
                  >
                    Bwindi Gorilla Tracking
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveJourneyId('safari');
                      handleNavigateHome('journeys');
                    }}
                    className="hover:text-[#A67428] transition-colors"
                  >
                    Savannah &amp; Rift Safaris
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateHome('our-story')}
                    className="hover:text-[#A67428] transition-colors"
                  >
                    The Sankofa Philosophy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateHome('conservation')}
                    className="hover:text-[#A67428] transition-colors"
                  >
                    Porter Welfare &amp; Conservation
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3E4C44]">
                Operations &amp; Protection
              </p>
              <div className="space-y-2 text-xs text-[#3E4C44] leading-relaxed">
                <p>Daily Guide Desk: 08:00 – 19:00 EAT (UTC+3)</p>
                <p>Kasese Base &amp; Kampala Office, Uganda</p>
                <p>UTB Licensed Tour Operator · Guest Protection &amp; Permit Guarantee</p>
                <button
                  type="button"
                  onClick={() => openPlanner()}
                  className="pt-1 text-sm font-medium text-[#0E1A14] underline underline-offset-4 hover:text-[#A67428]"
                >
                  Open Trip Planner
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#3E4C44]">
            <p>© {new Date().getFullYear()} Sankofa Tours and Travels Ltd. All rights reserved.</p>
            <p>Mountains of the Moon · Uganda · East Africa</p>
          </div>
        </div>
      </footer>

      <PlanTripModal
        isOpen={plannerOpen}
        initialRouteId={plannerRouteId}
        initialDeparture={plannerDeparture}
        initialTravelStyle={plannerStyle}
        currency={currency}
        onClose={() => setPlannerOpen(false)}
      />
    </div>
  );
}
