export type CurrencyCode = 'USD' | 'UGX';

export interface ItineraryDay {
  day: number;
  title: string;
  camp: string;
  elevationM: number;
  elevationChange: string;
  durationHours: string;
  distanceKm: number;
  summary: string;
  habitat: string;
}

export interface DepartureDate {
  id: string;
  window: string;
  seasonNote: string;
  style: 'Small Group' | 'Private Window';
  spotsRemaining: number;
  priceUsd: number;
}

export interface GearCategory {
  category: string;
  items: {
    id: string;
    name: string;
    note: string;
  }[];
}

export interface RouteFaq {
  question: string;
  answer: string;
}

export interface TrekRoute {
  id: string;
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  overview: string;
  image: string;
  imageAlt: string;
  days: number;
  maxAltitudeM: number;
  difficulty: string;
  bestMonths: string;
  groupSize: string;
  startGate: string;
  priceUsd: number;
  summitPeak: string;
  included: string[];
  notIncluded: string[];
  itinerary: ItineraryDay[];
  departures: DepartureDate[];
  gearList: GearCategory[];
  faqs: RouteFaq[];
}

export interface ElevationZone {
  id: string;
  altitudeM: number;
  rangeLabel: string;
  name: string;
  campReference: string;
  flora: string;
  temperature: string;
  description: string;
  bgHex: string;
  isLightSurface: boolean;
}

export interface JourneyStyle {
  id: string;
  name: string;
  region: string;
  duration: string;
  headline: string;
  description: string;
  highlights: string[];
  startingUsd: number;
  image: string;
  imageAlt: string;
}

export interface TravelMode {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface GuestStory {
  id: string;
  guestName: string;
  location: string;
  expedition: string;
  dateLabel: string;
  quote: string;
  outcome: string;
}

export const UGX_RATE = 3700;

export const SANKOFA_LOGO_PATH =
  '/assets/optimized/sankofa-logo.webp';

export const HERO_IMAGE_PATH =
  '/assets/optimized/hero-glacier-1376.webp';

export const HERO_IMAGE_SRCSET =
  '/assets/optimized/hero-glacier-960.webp 960w, /assets/optimized/hero-glacier-1376.webp 1376w';

export const EAST_AFRICA_GORILLA_IMAGE =
  '/assets/optimized/journey_gorillas.webp';

export const GUIDES_PORTRAIT_IMAGE =
  '/assets/optimized/guide_rwenzori_porters.webp';

export const WHATSAPP_NUMBER_RAW = '256743816991';
export const WHATSAPP_DISPLAY = '+256 743 816 991';

export function formatPrice(usd: number, currency: CurrencyCode): string {
  if (currency === 'USD') {
    return `$${usd.toLocaleString('en-US')}`;
  }
  const ugx = Math.round((usd * UGX_RATE) / 10000) * 10000;
  return `UGX ${ugx.toLocaleString('en-US')}`;
}

export const TREK_ROUTES: TrekRoute[] = [
  {
    id: 'central-circuit',
    slug: 'central-circuit',
    name: 'Central Circuit Trail',
    kicker: '7 Days · 5,109 m · Nyakalengija Loop',
    tagline: 'The classic equatorial ascent through Bujuku Valley to Margherita Peak.',
    overview:
      'Opened by early mountaineers along the Mubuku and Bujuku river valleys, the Central Circuit remains the quintessential Rwenzori traverse. Over seven measured days you ascend from Bakonzo farmland through bamboo corridors, mossy heather cathedrals, and the prehistoric giant lobelias of Bigo Bog before stepping onto the Stanley Glacier at dawn.',
    image: '/assets/optimized/route_kilembe_margherita.webp',
    imageAlt:
      'Real alpine view of glacier-crowned Alexandra Peak and Margherita Peak rising into equatorial clouds in the Rwenzori Mountains',
    days: 7,
    maxAltitudeM: 5109,
    difficulty: 'Strenuous Alpine',
    bestMonths: 'Jun–Aug & Dec–Feb',
    groupSize: '2–8 Guests',
    startGate: 'Nyakalengija Gate (1,615 m)',
    priceUsd: 2650,
    summitPeak: 'Margherita Peak (5,109 m)',
    included: [
      'Uganda Wildlife Authority park entrance and mountaineering permits',
      'Senior UWA-certified high-altitude Bakonzo lead guide and glacier rope team',
      'Dedicated porter team (strict 15 kg load limit) and expedition camp chef',
      'All mountain hut accommodation, thick foam mattresses, and hot dining service',
      'Technical summit gear: crampons, harness, helmet, ice axe, and fixed-line hardware',
      'Garmin inReach satellite tracking, pulse oximetry checks, and emergency Gamow access',
      'Private 4x4 transfers from Kasese airstrip or Fort Portal lodge to trailhead',
    ],
    notIncluded: [
      'International airfare to Entebbe (EBB) and domestic charter to Kasese (available on request)',
      'Personal alpine sleeping bag (-10°C comfort) and Gore-Tex shell layering',
      'High-altitude mountaineering travel insurance (mandatory coverage to 5,200 m)',
      'Customary crew gratuities for guides, cooks, and porters',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Nyakalengija to Nyabitaba Hut',
        camp: 'Nyabitaba Hut',
        elevationM: 2651,
        elevationChange: '+1,036 m',
        durationHours: '5–6 hrs',
        distanceKm: 10.2,
        habitat: 'Montane rainforest & Mubuku River suspension bridges',
        summary:
          'Morning briefing and gear inspection with your Bakonzo lead guide at Nyakalengija (1,615 m). Follow the Mubuku River past Bakonzo gardens into dense montane canopy alive with Rwenzori turacos and black-and-white colobus monkeys.',
      },
      {
        day: 2,
        title: 'Nyabitaba to John Matte Hut',
        camp: 'John Matte Hut',
        elevationM: 3505,
        elevationChange: '+854 m',
        durationHours: '6–7 hrs',
        distanceKm: 11.4,
        habitat: 'Bamboo groves & giant heather cloud forest',
        summary:
          'Cross the Kurt Shafer Bridge at the confluence of the Mubuku and Bujuku rivers. Climb through slippery bamboo corridors and gnarled giant heather draped in golden Usnea lichen to John Matte Hut.',
      },
      {
        day: 3,
        title: 'John Matte to Bujuku Hut',
        camp: 'Bujuku Hut',
        elevationM: 3962,
        elevationChange: '+457 m',
        durationHours: '5–6 hrs',
        distanceKm: 9.6,
        habitat: 'Lower & Upper Bigo Bog · Giant Lobelia zone',
        summary:
          'Traverse wooden boardwalks over the otherworldly Bigo Bog framed by giant groundsels and lobelia spires. Continue past Lake Bujuku with sweeping views of Mount Baker and Mount Speke.',
      },
      {
        day: 4,
        title: 'Bujuku to Elena Hut (Acclimatization)',
        camp: 'Elena Hut',
        elevationM: 4541,
        elevationChange: '+579 m',
        durationHours: '4–5 hrs',
        distanceKm: 5.8,
        habitat: 'Alpine granite moraine & glacial scree',
        summary:
          'Ascend steep moss-covered rock steps through Scott-Elliot Pass approach toward Elena Hut perched on rocky slabs below the Stanley Glacier. Afternoon rope, crampon, and ice-axe rehearsal with your summit guide.',
      },
      {
        day: 5,
        title: 'Margherita Summit (5,109 m) & Kitandara Lakes',
        camp: 'Kitandara Hut',
        elevationM: 4023,
        elevationChange: '+568 m / -1,086 m',
        durationHours: '10–12 hrs',
        distanceKm: 13.5,
        habitat: 'Stanley & Margherita Glaciers · Twin Glacial Lakes',
        summary:
          'Depart at 02:00 AM under starlight, roping up across the Stanley Plateau before a steep mixed-ice ascent to Margherita Peak (5,109 m) at sunrise. Descend carefully via Scott-Elliot Pass to the twin lakes at Kitandara.',
      },
      {
        day: 6,
        title: 'Kitandara to Guy Yeoman Hut',
        camp: 'Guy Yeoman Hut',
        elevationM: 3505,
        elevationChange: '+259 m / -777 m',
        durationHours: '6 hrs',
        distanceKm: 10.8,
        habitat: 'Freshfield Pass (4,282 m) & Mubuku headwaters',
        summary:
          'Climb smoothly over Freshfield Pass overlooking the Congolese plains before descending lush alpine meadows, rock shelters, and cascading waterfalls to Guy Yeoman Hut.',
      },
      {
        day: 7,
        title: 'Guy Yeoman to Nyakalengija Gate',
        camp: 'Trailhead Finish',
        elevationM: 1615,
        elevationChange: '-1,890 m',
        durationHours: '6–7 hrs',
        distanceKm: 15.1,
        habitat: 'Kichuchu cliffs, bamboo & montane descent',
        summary:
          'Final descent past the Kichuchu rock overhang and through Nyabitaba ridge back to Nyakalengija Gate. Celebrate with your mountain crew before private transfer to your Fort Portal sanctuary lodge.',
      },
    ],
    departures: [
      {
        id: 'cc-jun-12',
        window: '12–18 Jun 2027',
        seasonNote: 'Early dry window · Crisp summit skies',
        style: 'Small Group',
        spotsRemaining: 4,
        priceUsd: 2650,
      },
      {
        id: 'cc-jul-17',
        window: '17–23 Jul 2027',
        seasonNote: 'Peak dry season · Optimal glacier travel',
        style: 'Small Group',
        spotsRemaining: 2,
        priceUsd: 2790,
      },
      {
        id: 'cc-aug-14',
        window: '14–20 Aug 2027',
        seasonNote: 'Clear morning ridge conditions',
        style: 'Small Group',
        spotsRemaining: 5,
        priceUsd: 2790,
      },
      {
        id: 'cc-dec-18',
        window: '18–24 Dec 2027',
        seasonNote: 'Solstice dry season departure',
        style: 'Small Group',
        spotsRemaining: 6,
        priceUsd: 2850,
      },
      {
        id: 'cc-private',
        window: 'Any Date · 2027–2028',
        seasonNote: 'Tailored pace, private chef & bespoke dates',
        style: 'Private Window',
        spotsRemaining: 8,
        priceUsd: 3150,
      },
    ],
    gearList: [
      {
        category: 'Alpine & Technical (Provided by Sankofa)',
        items: [
          { id: 'cc-g1', name: '12-point mountaineering crampons', note: 'Fitted to your boots at Kasese base' },
          { id: 'cc-g2', name: 'UIAA climbing harness, helmet & ice axe', note: 'Inspected prior to every rotation' },
          { id: 'cc-g3', name: 'Rubber bog boots (Wellington style)', note: 'Essential for lower Bigo Bog crossings' },
        ],
      },
      {
        category: 'Layering & Footwear (Bring Personal)',
        items: [
          { id: 'cc-g4', name: 'B2 rigid-sole mountaineering boots', note: 'Broken-in ankle support for glacier crampons' },
          { id: 'cc-g5', name: '3-layer Gore-Tex hardshell jacket & trousers', note: 'Taped seams for equatorial mist and sleet' },
          { id: 'cc-g6', name: '800-fill down expedition parka', note: 'For Elena Hut (-4°C) and 02:00 AM summit push' },
          { id: 'cc-g7', name: 'Merino base layers (2 sets) & thermal gloves', note: 'Plus waterproof outer summit mittens' },
        ],
      },
      {
        category: 'Camp & Personal Essentials',
        items: [
          { id: 'cc-g8', name: 'Sleeping bag rated -10°C comfort', note: 'Rental bags sterilized & available on request' },
          { id: 'cc-g9', name: '400+ lumen headlamp with spare lithium batteries', note: 'Critical for pre-dawn Margherita glacier ascent' },
          { id: 'cc-g10', name: '3L hydration system + insulated bottle', note: 'Prevents freezing above 4,400 m' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need prior technical ice-climbing experience for Margherita Peak?',
        answer:
          'You do not need advanced alpine climbing credentials, though prior multi-day hiking experience and strong cardiovascular stamina are essential. At Elena Hut on Day 4, our guides conduct a thorough crampon, harness, and fixed-rope rehearsal before the summit push.',
      },
      {
        question: 'How does Sankofa manage altitude acclimatization?',
        answer:
          'Every Central Circuit itinerary follows a gradual daily ascent profile with twice-daily pulse oximetry and symptom screening by your lead guide. We carry portable oxygen, Gamow hyperbaric backup on private departures, and maintain direct Garmin inReach dispatch to our Kasese operations desk.',
      },
      {
        question: 'What is the weather like on the Mountains of the Moon?',
        answer:
          'Expect equatorial microclimates: warm humid rainforest at 1,600 m, cool mist in the heather zone, and sub-zero winds (-4°C to -8°C) above 4,500 m. June–August and December–February bring the driest trails and clearest summit sunrises.',
      },
      {
        question: 'How heavy is the pack I carry myself?',
        answer:
          'Guests carry only a light 6–8 kg daypack with water, rain shell, camera, and summit layers. Our dedicated Bakonzo porters carry your main duffel (capped strictly at 15 kg per porter) alongside group dining equipment.',
      },
    ],
  },
  {
    id: 'kilembe-trail',
    slug: 'kilembe-trail',
    name: 'Kilembe Southern Glacier Route',
    kicker: '8 Days · 5,109 m · Glacial Valleys',
    tagline: 'Dramatic alpine ridges, hanging valleys, and high glacial tarns along the southern flank.',
    overview:
      'Ascending from the historic copper-mining valley of Kilembe, the southern trail offers a more secluded, architecturally sculpted line up Mount Stanley. With an extra acclimatization night in high-alpine Bugata and Hunwick’s camps, this eight-day expedition rewards steady climbers with uninterrupted views over seven glacial lakes and a quiet approach to Margherita Peak.',
    image: '/assets/optimized/route_kilembe_kitandara.webp',
    imageAlt: 'High-altitude glacial waters of Lake Kitandara framed by jagged granite peaks in the Rwenzori Mountains',
    days: 8,
    maxAltitudeM: 5109,
    difficulty: 'Challenging Alpine',
    bestMonths: 'Jun–Sep & Dec–Feb',
    groupSize: '2–6 Guests',
    startGate: 'Kilembe Rangers Post (1,450 m)',
    priceUsd: 2980,
    summitPeak: 'Margherita Peak (5,109 m)',
    included: [
      'Uganda Wildlife Authority park fees and southern route conservation levies',
      'Lead Bakonzo mountaineering guide, assistant summit guide, and camp chef',
      'Wooden mountain lodge & eco-camp accommodation throughout the southern traverse',
      'Full technical glacier equipment (crampons, ropes, harnesses, ice axes, helmets)',
      'Twice-daily oxygen saturation monitoring and satellite emergency dispatch',
      'Ground logistics between Entebbe/Kasese and Kilembe base lodge',
    ],
    notIncluded: [
      'International flights and Uganda tourist visa',
      'Personal mountaineering boots and -10°C sleeping system (available to rent)',
      'High-altitude rescue insurance up to 5,200 m',
      'Personal snacks, drinks at base lodges, and crew tips',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Kilembe Base to Sine Camp',
        camp: 'Sine Camp',
        elevationM: 2596,
        elevationChange: '+1,146 m',
        durationHours: '5–6 hrs',
        distanceKm: 9.5,
        habitat: 'Nyamwamba Valley rainforest & Enock’s Falls',
        summary:
          'Climb through tall afro-montane forest beside the rushing Nyamwamba River, pausing at moss-veiled waterfalls before reaching timber cabins nestled beside rushing cascades at Sine Camp.',
      },
      {
        day: 2,
        title: 'Sine Camp to Mutinda Camp',
        camp: 'Mutinda Camp',
        elevationM: 3588,
        elevationChange: '+992 m',
        durationHours: '6–7 hrs',
        distanceKm: 8.8,
        habitat: 'Kalalama Bamboo Ridge & Giant Heather',
        summary:
          'Ascend the steep bamboo escarpment past Kalalama Camp (3,134 m), opening onto heather-draped moss gardens and Mutinda Rock Lookout.',
      },
      {
        day: 3,
        title: 'Mutinda Camp to Bugata Camp',
        camp: 'Bugata Camp',
        elevationM: 4100,
        elevationChange: '+512 m',
        durationHours: '5 hrs',
        distanceKm: 7.4,
        habitat: 'Mutinda Bog & Lake Bugata alpine cirque',
        summary:
          'Cross golden tussock boardwalks framed by everlasting flowers and giant lobelias into the wide amphitheater of Lake Bugata, guarded by Mount Baker.',
      },
      {
        day: 4,
        title: 'Bugata to Hunwick’s Camp via Bamwanjara Pass',
        camp: 'Hunwick’s Camp',
        elevationM: 3974,
        elevationChange: '+350 m / -476 m',
        durationHours: '5–6 hrs',
        distanceKm: 8.2,
        habitat: 'Bamwanjara Pass (4,450 m) & Kacholpe Lakes',
        summary:
          'Climb Bamwanjara Pass for sweeping panoramas of Mount Stanley, Mount Speke, and Mount Baker before descending gently to Hunwick’s Camp beside clear glacial tarns.',
      },
      {
        day: 5,
        title: 'Hunwick’s Camp to Margherita Camp',
        camp: 'Margherita Camp',
        elevationM: 4485,
        elevationChange: '+511 m',
        durationHours: '4–5 hrs',
        distanceKm: 5.4,
        habitat: 'Scott-Elliot granite shelves & alpine moraine',
        summary:
          'Short, deliberate climb up the rock ridges bordering Lake Kitandara to Margherita Camp at 4,485 m. Early dinner and final harness and crampon calibration.',
      },
      {
        day: 6,
        title: 'Margherita Summit (5,109 m) & Descent to Hunwick’s',
        camp: 'Hunwick’s Camp',
        elevationM: 3974,
        elevationChange: '+624 m / -1,135 m',
        durationHours: '10–12 hrs',
        distanceKm: 12.1,
        habitat: 'Stanley & Margherita Glaciers',
        summary:
          'Alpine start at 02:00 AM across the Stanley Plateau and up the final snow-and-rock pitch to Africa’s third-highest summit at 5,109 m. Return carefully down to warm soup at Hunwick’s Camp.',
      },
      {
        day: 7,
        title: 'Hunwick’s Camp to Kiharo Camp',
        camp: 'Kiharo Camp',
        elevationM: 3430,
        elevationChange: '-544 m',
        durationHours: '5–6 hrs',
        distanceKm: 11.2,
        habitat: 'Oliver’s Pass & Nyamwamba glacial valley',
        summary:
          'Follow the broad glacial trough beneath towering granite cliffs and moss-covered boulders down to serene Kiharo Camp.',
      },
      {
        day: 8,
        title: 'Kiharo Camp to Kilembe Gate',
        camp: 'Kilembe Finish',
        elevationM: 1450,
        elevationChange: '-1,980 m',
        durationHours: '6 hrs',
        distanceKm: 14.6,
        habitat: 'Rainforest canyon & valley exit',
        summary:
          'Final forest descent beside roaring river rapids to Kilembe Rangers Post for summit certificates and private vehicle transfer.',
      },
    ],
    departures: [
      {
        id: 'kt-jun-20',
        window: '20–27 Jun 2027',
        seasonNote: 'Quiet southern ridge · Peak alpine clarity',
        style: 'Small Group',
        spotsRemaining: 3,
        priceUsd: 2980,
      },
      {
        id: 'kt-jul-26',
        window: '26 Jul–2 Aug 2027',
        seasonNote: 'Dry-season flagship summit departure',
        style: 'Small Group',
        spotsRemaining: 4,
        priceUsd: 3120,
      },
      {
        id: 'kt-sep-06',
        window: '6–13 Sep 2027',
        seasonNote: 'Wildflower bloom in lower valleys',
        style: 'Small Group',
        spotsRemaining: 5,
        priceUsd: 2980,
      },
      {
        id: 'kt-private',
        window: 'Custom Dates · 2027–2028',
        seasonNote: 'Private expedition team & extra acclimatization day option',
        style: 'Private Window',
        spotsRemaining: 6,
        priceUsd: 3450,
      },
    ],
    gearList: [
      {
        category: 'Technical Glacier Kit (Provided)',
        items: [
          { id: 'kt-g1', name: 'Steel crampons & UIAA ice axe', note: 'Individually fitted before departure' },
          { id: 'kt-g2', name: 'Alpine climbing harness, helmet & twin carabiners', note: 'Managed by certified rope guides' },
        ],
      },
      {
        category: 'Apparel & Boots (Bring Personal)',
        items: [
          { id: 'kt-g3', name: 'Waterproof rigid trekking/mountaineering boots', note: 'Crampon-compatible stiff sole' },
          { id: 'kt-g4', name: 'Breathable hardshell jacket & over-trousers', note: 'Windproof above 4,000 m' },
          { id: 'kt-g5', name: 'Insulated summit down jacket (-10°C)', note: 'Crucial at Margherita Camp' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How does the Kilembe Trail compare to the Central Circuit?',
        answer:
          'The Kilembe Trail spans 8 days instead of 7, giving your body an additional acclimatization night around 4,000 m and traversing a chain of seven glacial lakes. It also receives slightly fewer trekkers than the Central Circuit.',
      },
      {
        question: 'Are the timber huts along Kilembe Trail private?',
        answer:
          'Yes—camps feature clean timber cabins with bunk beds, mattresses, and dedicated dining shelters, giving you dry warmth even during evening highland mist.',
      },
    ],
  },
  {
    id: 'foothills-bamboo',
    slug: 'foothills-bamboo',
    name: 'Rwenzori Foothills & Bamboo Day Hikes',
    kicker: '1–3 Days · 2,650 m · Montane Forest',
    tagline: 'Immersive guided forest walks, Bakonzo cultural encounters, and emerald canopy trails.',
    overview:
      'Designed for travellers seeking the magic of the Mountains of the Moon without a week-long technical climb. Walk beneath towering tree ferns and emerald bamboo alongside local Bakonzo naturalists, spot three-horned chameleons and Rwenzori turacos, and share traditional mountain coffee in foothill homesteads.',
    image: '/assets/optimized/route_foothills_trail.webp',
    imageAlt: 'Lush tropical montane forest canopy along the Mahoma Nature Trail in the Rwenzori Mountains foothills',
    days: 3,
    maxAltitudeM: 2651,
    difficulty: 'Moderate Forest Trek',
    bestMonths: 'Year-Round',
    groupSize: '1–8 Guests',
    startGate: 'Nyakalengija or Ruboni Village',
    priceUsd: 680,
    summitPeak: 'Nyabitaba Ridge (2,651 m)',
    included: [
      'UWA forest conservation fees and specialist local Bakonzo naturalist guide',
      '2 nights in boutique mountain-view eco-lodge & Nyabitaba forest camp option',
      'Ruboni village artisan & mountain coffee roasting experience',
      'All freshly prepared highland meals and trail picnics',
    ],
    notIncluded: [
      'Transfers from Entebbe/Kampala (can be paired with Queen Elizabeth safari)',
      'Personal waterproof trail boots and rain jacket',
      'Optional gratuities',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Ruboni Foothills & Bakonzo Heritage Walk',
        camp: 'Ruboni Foothill Sanctuary',
        elevationM: 1850,
        elevationChange: '+320 m',
        durationHours: '4 hrs',
        distanceKm: 6.4,
        habitat: 'Mubuku river terraces & community forest',
        summary:
          'Morning walk through terraced foothill ridges with a Bakonzo elder, learning traditional alpine lore, medicinal forest flora, and roasting Arabica beans grown in volcanic soil.',
      },
      {
        day: 2,
        title: 'Montane Canopy to Nyabitaba Bamboo Ridge',
        camp: 'Nyabitaba Hut or Return to Lodge',
        elevationM: 2651,
        elevationChange: '+1,036 m',
        durationHours: '6 hrs',
        distanceKm: 10.2,
        habitat: 'Pristine montane rainforest & bamboo belt',
        summary:
          'Follow the classic Mubuku gorge path beneath towering Podocarpus trees and bamboo cathedrals, watching for blue monkeys, L’Hoest’s monkeys, and scarlet-tufted sunbirds.',
      },
      {
        day: 3,
        title: 'Mubuku Gorge Waterfall & Departure',
        camp: 'Trailhead Finish',
        elevationM: 1615,
        elevationChange: '-1,036 m',
        durationHours: '4 hrs',
        distanceKm: 7.5,
        habitat: 'River canyons & sunlit forest glades',
        summary:
          'Gentle morning descent beside crystal mountain pools before continuing onward to Queen Elizabeth National Park or Kasese airstrip.',
      },
    ],
    departures: [
      {
        id: 'fb-daily',
        window: 'Daily Departures · Year-Round',
        seasonNote: 'Flexible 1, 2, or 3-day itinerary',
        style: 'Private Window',
        spotsRemaining: 8,
        priceUsd: 680,
      },
      {
        id: 'fb-combo',
        window: 'Paired with Queen Elizabeth Safari',
        seasonNote: 'Seamless 4-day mountain & savannah pairing',
        style: 'Private Window',
        spotsRemaining: 6,
        priceUsd: 1390,
      },
    ],
    gearList: [
      {
        category: 'Daypack Essentials',
        items: [
          { id: 'fb-g1', name: 'Waterproof trail hiking boots', note: 'Good lug traction for forest roots' },
          { id: 'fb-g2', name: 'Lightweight rain shell & gaiters', note: 'Highland showers pass quickly' },
          { id: 'fb-g3', name: 'Binoculars & 2L hydration bottle', note: 'Ideal for Albertine Rift endemic birdlife' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can this trek be done as a single-day hike?',
        answer:
          'Yes. We offer 1-day guided foothill and waterfall walks starting at 08:00 AM, as well as 2-day and 3-day stays sleeping up at Nyabitaba Hut (2,651 m) for sunrise views of the Portal Peaks.',
      },
    ],
  },
];

export const ELEVATION_ZONES: ElevationZone[] = [
  {
    id: 'montane',
    altitudeM: 1600,
    rangeLabel: '1,600 – 2,200 m',
    name: 'Equatorial Montane Forest',
    campReference: 'Nyakalengija & Sine Approach',
    flora: 'Wild fig canopies, tree ferns, Rwenzori turaco & colobus troops',
    temperature: '18°C – 24°C',
    description:
      'Your ascent begins in warm emerald mist along the Mubuku and Nyamwamba valleys—ancient forest corridors tended for centuries by Bakonzo mountain communities.',
    bgHex: '#0E1A14',
    isLightSurface: false,
  },
  {
    id: 'bamboo',
    altitudeM: 2500,
    rangeLabel: '2,200 – 3,000 m',
    name: 'Bamboo & Mimulopsis Belt',
    campReference: 'Nyabitaba & Kalalama Ridges',
    flora: 'Towering Arundinaria bamboo cathedrals and orchid-laced ridges',
    temperature: '10°C – 16°C',
    description:
      'Air cools noticeably as dense bamboo stalks filter shafts of morning light onto steep, root-woven ridges overlooking the valley floor far below.',
    bgHex: '#15281E',
    isLightSurface: false,
  },
  {
    id: 'heather',
    altitudeM: 3300,
    rangeLabel: '3,000 – 3,800 m',
    name: 'Giant Heather & Moss Cloud Forest',
    campReference: 'John Matte & Mutinda Camps',
    flora: 'Gnarled Erica trees draped in golden-green hanging Usnea moss',
    temperature: '4°C – 11°C',
    description:
      'Step into an eerie, silent cathedral of twisted giant heather upholstered in waist-deep emerald moss and drifting equatorial cloud.',
    bgHex: '#23362C',
    isLightSurface: false,
  },
  {
    id: 'alpine',
    altitudeM: 4100,
    rangeLabel: '3,800 – 4,500 m',
    name: 'Afro-Alpine Giant Lobelia & Glacial Lakes',
    campReference: 'Bujuku, Bugata & Kitandara',
    flora: 'Prehistoric Lobelia wollastonii, giant groundsels & dark mirror tarns',
    temperature: '-1°C – 7°C',
    description:
      'The canopy opens dramatically beneath towering granite amphitheaters where botanical species found nowhere else on Earth thrive beside still glacial lakes.',
    bgHex: '#59665F',
    isLightSurface: false,
  },
  {
    id: 'glacier',
    altitudeM: 5109,
    rangeLabel: '4,500 – 5,109 m',
    name: 'Stanley Glacier & Margherita Summit',
    campReference: 'Elena Hut to Margherita Peak',
    flora: 'Bare lichen-studded gneiss, rime ice & equatorial glaciers',
    temperature: '-8°C – 2°C',
    description:
      'Less than fifty kilometers north of the equator, step onto ancient blue glacier ice at dawn to stand atop Africa’s third-highest summit.',
    bgHex: '#EAECEF',
    isLightSurface: true,
  },
];

export const JOURNEY_STYLES: JourneyStyle[] = [
  {
    id: 'trekking',
    name: 'Rwenzori Alpine Ascents',
    region: 'Rwenzori Mountains National Park, Uganda',
    duration: '7–8 Days',
    headline: 'Summit-focused expeditions across equatorial glaciers.',
    description:
      'Our flagship discipline: unhurried Central Circuit and Kilembe Trail ascents led exclusively by veteran Bakonzo guides with full technical rope teams and satellite oversight.',
    highlights: [
      'Private or 8-guest max departures',
      'Certified crampon & glacier rope support',
      'Custom acclimatization pacing options',
    ],
    startingUsd: 2650,
    image: '/assets/optimized/journey_rwenzori_peaks.webp',
    imageAlt: 'Aerial sunrise over snow-capped Margherita Peak and misty valleys of the Rwenzori Mountains',
  },
  {
    id: 'gorillas',
    name: 'Mountain Gorilla Tracking',
    region: 'Bwindi Impenetrable Forest & Mgahinga',
    duration: '4–6 Days',
    headline: 'Silent forest encounters in ancient UNESCO rainforest.',
    description:
      'Pair your Rwenzori descent with a short charter south to Bwindi. Spend an unforgettable hour observing habituated silverback families amid fern-lined mist.',
    highlights: [
      'Guaranteed UWA gorilla trekking permits',
      'Private rainforest sanctuary lodges',
      'Optional Batwa forest heritage walks',
    ],
    startingUsd: 3400,
    image: '/assets/optimized/journey_gorillas.webp',
    imageAlt: 'Wild silverback mountain gorilla resting amid emerald ferns in Bwindi Impenetrable Forest',
  },
  {
    id: 'safari',
    name: 'East Africa Savannah Safaris',
    region: 'Queen Elizabeth, Murchison & Serengeti',
    duration: '5–10 Days',
    headline: 'Tree-climbing lions, boat cruises & Great Rift plains.',
    description:
      'Directly below the Rwenzori massif lies Queen Elizabeth National Park and the Kazinga Channel. Extend across Lake Victoria into Tanzania’s Serengeti or Kenya’s Mara.',
    highlights: [
      'Private 4x4 Land Cruisers with pop-up roofs',
      'Ishasha sector lions & Kazinga boat safaris',
      'Seamless bush flights from Kasese airstrip',
    ],
    startingUsd: 3150,
    image: '/assets/optimized/safari_qenp_lion.webp',
    imageAlt: 'Wild lioness and cub striding through golden grasslands in Queen Elizabeth National Park, Uganda',
  },
  {
    id: 'culture',
    name: 'Heritage & Community Trails',
    region: 'Kasese Foothills, Fort Portal & Toro Kingdom',
    duration: '3–5 Days',
    headline: 'Return to the living wisdom of the mountain foothills.',
    description:
      'True to Sankofa—"return and fetch it"—experience Bakonzo storytelling, high-altitude Arabica coffee cultivation, and crater-lake homestead hospitality.',
    highlights: [
      'Guided Ruboni village walks & elders’ lore',
      'Crater-lake canoeing & tea estate stays',
      'Direct community revenue share on every booking',
    ],
    startingUsd: 1450,
    image: '/assets/optimized/heritage_coffee_drying.webp',
    imageAlt: 'Smallholder Ugandan farmers sorting and drying crimson Arabica coffee cherries in the Rwenzori foothills of Kasese',
  },
  {
    id: 'custom',
    name: 'Bespoke Multi-Country Circuit',
    region: 'Uganda · Kenya · Tanzania',
    duration: '12–18 Days',
    headline: 'One cohesive East African expedition tailored around your calendar.',
    description:
      'Combine Margherita Peak, Bwindi gorillas, Kibale chimpanzees, and Serengeti migration camps under a single dedicated Sankofa expedition director.',
    highlights: [
      'Private bush charter connectivity',
      'Dedicated expedition concierge 24/7',
      'Curated luxury & conservation-first lodges',
    ],
    startingUsd: 6900,
    image: '/assets/optimized/circuit_serengeti_elephants.webp',
    imageAlt: 'Herd of wild African elephants moving across the golden savannah plains of Serengeti National Park, Tanzania',
  },
];

export const TRAVEL_MODES: TravelMode[] = [
  {
    id: 'private',
    title: 'Private Guided',
    subtitle: '1–6 Guests · Your Pace',
    description:
      'Move on your own schedule with a dedicated senior Bakonzo guide, private camp chef, and flexible acclimatization buffers.',
    details: [
      'Any departure date year-round',
      'Custom lodge & charter pairings',
      'Dedicated 1-to-1 summit rope ratio',
    ],
  },
  {
    id: 'small-group',
    title: 'Small Group Departures',
    subtitle: 'Max 8 Climbers · Fixed 2027 Windows',
    description:
      'Share the trail and mountain dining shelter with a carefully capped circle of fellow alpine trekkers during peak dry seasons.',
    details: [
      'Guaranteed dry-season departures',
      'Full porter & technical gear team',
      'Shared summit camaraderie',
    ],
  },
  {
    id: 'bespoke',
    title: 'Bespoke Helicopter & Lodge',
    subtitle: 'Full East Africa Integration',
    description:
      'Seamless air transfers linking Entebbe, Kasese, Bwindi, and Serengeti with sanctuary lodges before and after your mountain ascent.',
    details: [
      'Direct Kasese airstrip transfers',
      'Pre-climb massage & recovery days',
      'Concierge permit & customs handling',
    ],
  },
];

export const SANKOFA_PILLARS = [
  {
    number: '01',
    title: 'Bakonzo Mountain Expertise',
    metric: '100% Local Summit Crews',
    description:
      'Every Sankofa ascent is led by senior guides born in the Rwenzori foothills, combining multi-generational route intuition with certified glacier rescue training.',
  },
  {
    number: '02',
    title: 'Safety & 24/7 Dispatch',
    metric: '2x Daily Oximetry · Garmin inReach',
    description:
      'Twice-daily oxygen saturation tracking, strict acclimatization protocols, satellite comms on every crew, and Kasese operations monitoring round the clock.',
  },
  {
    number: '03',
    title: 'Fair Porter Welfare',
    metric: '15 kg Strict Load Cap',
    description:
      'We exceed national mountain standards with weighed 15 kg porter packs, living wages paid directly without middlemen, and waterproof cold-weather kit for every crew member.',
  },
  {
    number: '04',
    title: 'Conservation & Legacy',
    metric: '2.5% Direct Community Fund',
    description:
      'Every expedition funds foothill bamboo reforestation, trail boardwalk maintenance in Bigo Bog, and youth alpine training in Kasese.',
  },
];

export const GUEST_STORIES: GuestStory[] = [
  {
    id: 'story-1',
    guestName: 'Dr. Clara Lindqvist',
    location: 'Zurich, Switzerland',
    expedition: 'Kilembe Southern Glacier Route · 8 Days',
    dateLabel: 'July 2026',
    quote:
      'Crossing the Stanley Glacier at sunrise felt completely unhurried. Knowing my guide Moses had led over a hundred ascents—and watching how respectfully the porters were equipped and cared for—made this the finest expedition I have ever joined.',
    outcome: 'Summited Margherita Peak (5,109 m) + 3-day Bwindi Gorilla extension',
  },
  {
    id: 'story-2',
    guestName: 'Marcus & Elena Vance',
    location: 'Seattle, USA',
    expedition: 'Central Circuit + Queen Elizabeth Safari · 11 Days',
    dateLabel: 'January 2026',
    quote:
      'From our landing in Entebbe to fresh hot soup waiting at Bujuku Hut at nearly 4,000 meters, Sankofa handled every detail quietly and impeccably. Stepping off the glacier straight into savannah wildlife two days later was unforgettable.',
    outcome: 'Private 2-guest summit traverse with seamless Kasese bush flight',
  },
];
