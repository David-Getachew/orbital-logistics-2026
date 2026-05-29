import { Link } from 'react-router-dom';

const STEPS = [
  {
    num: '01',
    title: 'Select a Constellation',
    body: 'Click any glowing gold node on the LEO ring — SpaceX Starlink, Amazon Kuiper, or ClearSpace / ISAM. Each node represents a major commercial operator positioned at a fixed orbital angle.',
  },
  {
    num: '02',
    title: 'Watch the Connection Beam',
    body: 'An animated gold connection line springs from the selected node to the floating information card on the right panel, visualizing the data link between orbital position and operator intelligence.',
  },
  {
    num: '03',
    title: 'Read Deployment Progress',
    body: 'The RadialBarChart displays satellites deployed versus fleet target for the selected operator. The metallic gold arc (#d97706) fills proportionally; the center label shows deployment percentage.',
  },
  {
    num: '04',
    title: 'Browse the Operator Registry',
    body: 'The Shadcn data table below lists all operators with market segment, fleet metrics, investment, and status badges. Click any row to sync selection with the orbital map.',
  },
  {
    num: '05',
    title: 'Explore Aggregate Metrics',
    body: 'The KPI strip at the top animates total deployed satellites, fleet targets, and aggregate investment. Hover the Capital Allocation bar to see investment breakdown by market segment.',
  },
  {
    num: '06',
    title: 'Deep Analytics Deck',
    body: 'Scroll below the orbital map to the Sector Intelligence section. Compare fleet stacks, trace quarterly deployment trajectories, and simulate launch cadence with the interactive slider.',
  },
  {
    num: '07',
    title: 'Capital Efficiency & Live Intel',
    body: 'Click efficiency cards to compare $M per satellite across operators. The Live Orbit Intel ticker auto-cycles sector events — click progress dots to jump between headlines.',
  },
];

const DATA_SOURCES = [
  { project: 'SpaceX Starlink', source: 'SpaceX public filings · FCC constellation authorization · v3 operational metrics' },
  { project: 'Amazon Kuiper', source: 'Amazon / Kuiper Systems deployment disclosures · enterprise broadband program data' },
  { project: 'ClearSpace / ISAM', source: 'ClearSpace-1 mission validation · ESA debris removal partnership · ISAM servicing benchmarks' },
];

export default function Docs() {
  return (
    <div className="bg-slate-50 text-slate-800 font-sans min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 gold-gradient text-white text-xs font-semibold px-4 py-2.5 rounded-sm shadow-sm hover:opacity-90 transition-opacity mb-8"
        >
          ← Back to Dashboard
        </Link>

        <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em] mb-2">
          Documentation
        </p>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          How Orbital Logistics Works
        </h1>
        <p className="text-slate-500 text-sm font-light mb-8 leading-relaxed">
          This interactive infographic visualizes the 2026 Low Earth Orbit space economy —
          commercial satellite constellations, deployment progress, and capital allocation.
          All data is embedded locally; no external APIs are called.
        </p>

        <section className="bg-white shadow-sm border border-slate-200 p-5 mb-4">
          <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-3">
            Overview
          </h2>
          <p className="text-sm font-light text-slate-600 leading-relaxed">
            Orbital Logistics maps three orbital altitude bands — LEO, MEO, and GEO — as
            concentric rings in a top-down view centered on Earth. Commercial operators are
            positioned on the LEO ring as interactive gold nodes. The dashboard is designed
            as a portfolio-grade macroeconomic visualization with McKinsey-style aesthetics:
            pristine white cards, slate-50 backgrounds, and a strict white-and-gold accent palette.
          </p>
        </section>

        <section className="bg-white shadow-sm border border-slate-200 p-5 mb-4">
          <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-4">
            How to Interact
          </h2>
          <div className="space-y-4">
            {STEPS.map((step) => (
              <div key={step.num} className="flex gap-4">
                <span className="shrink-0 w-8 h-8 gold-gradient text-white text-xs font-bold flex items-center justify-center">
                  {step.num}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{step.title}</h3>
                  <p className="text-xs font-light text-slate-500 mt-1 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white shadow-sm border border-slate-200 p-5 mb-4">
          <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-4">
            Data Sources
          </h2>
          <div className="space-y-3">
            {DATA_SOURCES.map((d) => (
              <div key={d.project} className="border-l-2 border-amber-500 pl-3">
                <p className="text-xs font-semibold text-slate-800">{d.project}</p>
                <p className="text-[11px] font-light text-slate-500 mt-0.5">{d.source}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white shadow-sm border border-slate-200 p-5 mb-4">
          <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-4">
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              'React 19 + TypeScript',
              'Vite 8',
              'Tailwind CSS 3',
              'Framer Motion',
              'Recharts RadialBarChart',
              'Shadcn UI Table',
              'React Router v7',
              'Outfit (Google Fonts)',
              'Vercel SPA Deploy',
            ].map((tech) => (
              <div
                key={tech}
                className="bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700"
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white shadow-sm border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-3">
            Design System
          </h2>
          <p className="text-xs font-light text-slate-500 mb-3">
            White Mode layout with slate-50 background, white cards, and gold gradient accents.
            No blues, purples, or neon colors.
          </p>
          <div className="flex gap-2 flex-wrap">
            <div className="flex-1 min-w-[80px] h-8 bg-slate-50 border border-slate-200 flex items-center justify-center text-[10px] text-slate-500">
              bg-slate-50
            </div>
            <div className="flex-1 min-w-[80px] h-8 bg-white border border-slate-200 flex items-center justify-center text-[10px] text-slate-500">
              bg-white
            </div>
            <div className="flex-1 min-w-[80px] h-8 gold-gradient flex items-center justify-center text-[10px] text-white font-semibold">
              amber → yellow
            </div>
            <div className="flex-1 min-w-[80px] h-8 border border-slate-200 flex items-center justify-center text-[10px] text-amber-700 font-semibold" style={{ backgroundColor: '#d97706', color: 'white' }}>
              #d97706
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
