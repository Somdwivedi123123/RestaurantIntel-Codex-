import { Card, Stat } from '@/components/ui/card';

const features = [
  {
    title: 'Competitive Intelligence',
    description: 'Track peer menus, price deltas, reviews, and regulatory events with explainable alerts.',
    tags: ['Benchmarks', 'Menu diffs', 'Violations'],
    impact: '+12% guest capture'
  },
  {
    title: 'Dynamic Pricing & Menu Optimizer',
    description: 'Gemini-powered elasticity checks and optimizer suggestions tied to gross margin lift.',
    tags: ['Elasticity', 'What-if', 'Menu mix'],
    impact: '+8% margin'
  },
  {
    title: 'Peak Forecasting',
    description: 'Predict seat turns, staffing, and prep windows for every venue and daypart.',
    tags: ['Demand', 'Labor', 'Prep'],
    impact: '-14% wait time'
  },
  {
    title: 'Guest Retention',
    description: 'Churn risk scoring with ready-to-launch segments and win-back plays.',
    tags: ['Churn', 'Segments', 'Campaigns'],
    impact: '-18% churn risk'
  },
  {
    title: 'Regulatory Watch',
    description: 'Inspection/licensing monitors with compliance posture and opportunities to promote.',
    tags: ['Inspections', 'Licenses', 'Audit'],
    impact: '24h alerts'
  },
  {
    title: 'AI Strategy Reports',
    description: 'Claude-driven strategy briefs that connect raw data to action with audit trails.',
    tags: ['Narratives', 'Exports', 'Explainability'],
    impact: 'Share in 1 click'
  }
];

const workflow = [
  {
    title: 'Ingestion & Discovery',
    detail: 'POS, bookings, delivery APIs, compliant scrapers, inspection feeds, and social signals with robots.txt respect.',
    badge: 'Safety-first'
  },
  {
    title: 'LangGraph Orchestration',
    detail:
      'Agent mesh routes fast, multimodal asks to Gemini; deep strategic reasoning to Claude; all steps logged and explainable.',
    badge: 'AI routing'
  },
  {
    title: 'Quality & Feedback',
    detail: 'Validation nodes score data, detect anomalies, and trigger re-runs; user votes and audits retrain the system.',
    badge: 'Self-healing'
  },
  {
    title: 'Delivery',
    detail: 'Next.js dashboards stream insights via Vercel AI SDK; exports to PDF/slides and hooks for Slack/email alerts.',
    badge: 'Action-ready'
  }
];

const connectors = [
  {
    name: 'POS & bookings',
    source: 'Toast + OpenTable',
    status: 'Healthy',
    detail: 'Orders, covers, and table turns synced every 5 min via webhooks.',
    freshness: 'Last pull: 4m ago'
  },
  {
    name: 'Delivery & reviews',
    source: 'Swiggy/Zomato + Google/Yelp',
    status: 'Degraded',
    detail: 'Menu delta detected; review API rate-limited, retrying with backoff.',
    freshness: 'Last pull: 32m ago'
  },
  {
    name: 'Regulatory',
    source: 'Gov inspection APIs + HDScores',
    status: 'Healthy',
    detail: 'Licenses and inspection events monitored daily with compliance tags.',
    freshness: 'Last pull: 1h ago'
  },
  {
    name: 'Social & geolocation',
    source: 'Instagram/Hashtags + footfall feeds',
    status: 'Action needed',
    detail: 'App Check token expired; refresh to resume geo heatmaps.',
    freshness: 'Last pull: 3h ago'
  }
];

const pipelineHealth = [
  {
    label: 'Ingestion success',
    value: '96%',
    change: '+2.1% WoW',
    detail: 'Failed runs automatically re-queued; watchdog alerts on retries > 3.'
  },
  {
    label: 'Anomaly resolution',
    value: '89%',
    change: '+5.4% WoW',
    detail: 'LangGraph remediation node applied schema fixes and deduplication.'
  },
  {
    label: 'Forecast freshness',
    value: 'Daily 06:00',
    change: 'On schedule',
    detail: 'Peak-hour and demand forecasts regenerated pre-service with audit IDs.'
  }
];

const actionPlan = [
  {
    title: 'Adjust weekday lunch pricing',
    impact: '+4.1% margin uplift projected',
    owner: 'Pricing agent (Gemini elasticity + solver)',
    eta: 'Ready to publish',
    risk: 'Low'
  },
  {
    title: 'Staffing shift swap for Friday',
    impact: '-12% wait time at 7-9pm',
    owner: 'Peak forecast node',
    eta: 'Auto-scheduled',
    risk: 'Low'
  },
  {
    title: 'Win-back campaign: high-value diners',
    impact: 'Reach 184 guests, expect +9% return',
    owner: 'Retention engine + Claude copy',
    eta: 'Needs approval',
    risk: 'Medium'
  },
  {
    title: 'Resolve App Check token for geo feed',
    impact: 'Restore footfall insights and competitor heatmaps',
    owner: 'Observability watchdog',
    eta: 'Blocker',
    risk: 'High'
  }
];

const compliance = [
  {
    item: 'Data classification & encryption',
    status: 'Complete',
    note: 'Field-level encryption enabled for PII and payment metadata.'
  },
  {
    item: 'Audit trails',
    status: 'In progress',
    note: 'Agent-level logging wired; UI drilldowns shipping this sprint.'
  },
  {
    item: 'Robots.txt & consent',
    status: 'Complete',
    note: 'Scrapers respect robots.txt; consent tracking stored per tenant.'
  },
  {
    item: 'Data retention & DPIA',
    status: 'Planned',
    note: 'DPIA template drafted; needs stakeholder sign-off for EU/India.'
  }
];

const competitiveBenchmarks = [
  {
    name: 'Aroma Bistro',
    priceDelta: '+3.4% vs us',
    sentiment: '4.6★ (↑0.2)',
    inspection: 'Green · 14d ago',
    insight: 'Raised brunch mains; promo ends Sunday.'
  },
  {
    name: 'Harbor & Hearth',
    priceDelta: '-1.8% vs us',
    sentiment: '4.3★ (flat)',
    inspection: 'Amber · 8d ago',
    insight: 'Happy hour extended to 9pm; wait time spikes at 7:30pm.'
  },
  {
    name: 'Nova Dining Room',
    priceDelta: '+0.7% vs us',
    sentiment: '4.5★ (↓0.1)',
    inspection: 'Green · 21d ago',
    insight: 'Seasonal tasting launched; menu photos refreshed yesterday.'
  }
];

const pricingExperiments = [
  {
    test: 'Lunch mains elasticity',
    phase: 'Running',
    lift: '+4.1% GM forecast',
    guardrails: 'Protect CSAT > 4.5 · limit -7% covers',
    owner: 'Gemini elasticity + solver'
  },
  {
    test: 'Dessert bundle A/B',
    phase: 'Queued',
    lift: '+6.4% attach rate',
    guardrails: 'Respect allergy tags · avoid 7-9pm rush',
    owner: 'Pricing agent'
  },
  {
    test: 'Delivery surge pricing',
    phase: 'Review',
    lift: '+3.1% net after fees',
    guardrails: 'Fee caps per city · CCPA opt-out honored',
    owner: 'Ops + Compliance'
  }
];

const peakWindows = [
  {
    window: 'Fri 7:00-9:00pm',
    covers: '+19% vs norm',
    staffing: 'Add 1 runner · 1 expo',
    play: 'Pre-batch cocktails, limit walk-ins'
  },
  {
    window: 'Sat brunch',
    covers: '+11% vs norm',
    staffing: 'Prep 30 mins earlier',
    play: 'Feature brunch prix fixe; reorder croissants'
  },
  {
    window: 'Mon lunch',
    covers: '-7% vs norm',
    staffing: 'Reduce 1 FOH after 1pm',
    play: 'Launch win-back SMS for office diners'
  }
];

const retentionSignals = [
  {
    segment: 'Top 5% spend · 182 guests',
    risk: 'Medium',
    trigger: 'Visited 2-3x in 90d, silent last 45d',
    action: 'Claude write win-back email + loyalty top-up'
  },
  {
    segment: 'Family weekenders · 94 groups',
    risk: 'Low',
    trigger: 'Positive dessert mentions; high kid share',
    action: 'Offer pre-order for kids menu; photo upload reward'
  },
  {
    segment: 'Delivery loyalists · 240 guests',
    risk: 'High',
    trigger: 'Churn to competitor in radius; price sensitivity flagged',
    action: 'Gemini generate bundles within margin guardrails'
  }
];

const regulatoryRadar = [
  {
    title: 'Neighbor inspection: rodent citation',
    severity: 'High',
    detail: 'Inspection #45832 at Harbor & Hearth; violation posted publicly.',
    action: 'Publish cleanliness badge + offer tour this weekend'
  },
  {
    title: 'New allergen labeling rule (city)',
    severity: 'Medium',
    detail: 'Takes effect in 45 days; menu JSON schema already patched.',
    action: 'Add disclaimer to PDFs · sync with delivery partners'
  },
  {
    title: 'Liquor permit renewal reminder',
    severity: 'Low',
    detail: 'Renewal window opens in 10 days; auto-fill draft ready.',
    action: 'Route to GM for signature; notarize checklist attached'
  }
];

const menuEngineering = [
  {
    title: 'Reprice top-5 sellers',
    metric: '+5.2% CM target',
    detail: 'Elasticity backed by Gemini; guardrails avoid wait-time lift and protect CSAT > 4.5.',
    owner: 'Menu Ops · Claude review',
    status: 'Ready'
  },
  {
    title: 'Rotation test: seasonal mains',
    metric: '2-week sprint',
    detail: 'A/B limited-time mains; automated 86 list sync to delivery partners.',
    owner: 'Culinary · Pricing agent',
    status: 'Running'
  },
  {
    title: 'Bundles for delivery loyalists',
    metric: '+7.8% attach rate',
    detail: 'Gemini proposes combos within allergy + fee caps; SMS copy routed to Claude.',
    owner: 'Digital · Retention',
    status: 'Queued'
  }
];

const supplierRisks = [
  {
    supplier: 'Produce co-op',
    risk: 'Medium',
    signal: 'Weather volatility; Romaine price +12% forecasted',
    action: 'Lock alt vendor; auto-update COGS in pricing lab'
  },
  {
    supplier: 'Seafood distributor',
    risk: 'High',
    signal: 'Delay risk Friday deliveries; inspection pending in 3d',
    action: 'Shift specials; trigger compliance watch + backup menu'
  },
  {
    supplier: 'Bakery partner',
    risk: 'Low',
    signal: 'Stable · SLA 98% on-time; volume rebate unlocked',
    action: 'Increase croissant par for Sat brunch'
  }
];

const aiInvestigations = [
  {
    topic: 'Late table turns Friday',
    finding: 'Prep bottleneck at garnish station; 7.5 min drag',
    evidence: 'Sensors + POS pacing; Gemini timeline with photos',
    recommendation: 'Add runner 6:30-9pm · pre-plate garnishes'
  },
  {
    topic: 'Churn spike near competitor',
    finding: 'Guests defecting after price hike on delivery mains',
    evidence: 'Geo cohort drop + reviews mention value',
    recommendation: 'Deploy delivery bundle B · loyalty credit for 2 orders'
  },
  {
    topic: 'Drinks margin erosion',
    finding: 'Pour variance + free modifiers in POS',
    evidence: 'Weighted COGS > plan; audit trail shows promo misuse',
    recommendation: 'Lock POS rules · spot audit; Gemini forecast after fix'
  }
];

const multiVenue = [
  {
    venue: 'Downtown Flagship',
    kpi: 'GM 68% (+3.1%)',
    alert: 'Delivery API rate limit · failover active',
    focus: 'Keep surge pricing capped; watch CSAT 4.6'
  },
  {
    venue: 'Waterfront',
    kpi: 'Turns 2.8 (+0.4)',
    alert: 'Staffing tight Fri; forecast +21% covers',
    focus: 'Auto-schedule on-call; pre-batch cocktails'
  },
  {
    venue: 'Airport Express',
    kpi: 'Churn 9% (-2pts)',
    alert: 'Inspection in 5d; compliance pack ready',
    focus: 'Promote fast breakfast bundle; audit cleaning logs'
  }
];

const exportChannels = [
  {
    channel: 'Weekly AI deck',
    target: 'Leadership + investors',
    format: 'Claude slides + exportable PDF; links to evidence',
    cadence: 'Friday 9am'
  },
  {
    channel: 'Ops heatmap',
    target: 'GMs + floor leads',
    format: 'Live Next.js dashboard + Slack digest',
    cadence: 'Realtime + pre-service'
  },
  {
    channel: 'Compliance bundle',
    target: 'Legal + regulators',
    format: 'DPIA zip with traces, App Check logs, data lineage',
    cadence: 'On change + monthly'
  }
];

function statusTone(status: string) {
  switch (status) {
    case 'Healthy':
      return 'border-emerald-500/40 text-emerald-100 bg-emerald-500/10';
    case 'Degraded':
      return 'border-amber-500/40 text-amber-100 bg-amber-500/10';
    default:
      return 'border-rose-500/40 text-rose-100 bg-rose-500/10';
  }
}

export default function Home() {
  return (
    <main className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-8 lg:px-12 lg:pt-16">
      <div className="absolute inset-0 gradient-band" aria-hidden />
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-50 blur-3xl">
        <div className="col-start-2 col-end-4 row-start-2 row-end-5 bg-aurora/20" />
        <div className="col-start-4 col-end-7 row-start-1 row-end-4 bg-amber-500/10" />
      </div>
      <div className="relative mx-auto max-w-6xl space-y-12">
        <section className="section gradient-band relative overflow-hidden">
          <div className="absolute inset-0 grid-glow" aria-hidden />
          <div className="relative flex flex-col gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-6 lg:max-w-xl">
              <div className="badge border-amber-500/40 text-amber-100">Adaptive, explainable AI for restaurants</div>
              <div className="space-y-4">
                <h1 className="text-3xl font-semibold leading-tight text-slate-50 sm:text-4xl">
                  Restaurant Intelligence Platform
                </h1>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Build the first release with Next.js, Tailwind, LangGraph, Gemini, Claude, and Firebase—so managers and leaders
                  get live competitive benchmarks, smarter pricing, faster turns, and audit-ready AI insights.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-slate-200">
                <span className="tag">Next.js + Tailwind</span>
                <span className="tag">LangGraph orchestration</span>
                <span className="tag">Gemini & Claude routing</span>
                <span className="tag">Firebase Auth/Firestore</span>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-slate-200">
                <span className="badge border-emerald-400/40 text-emerald-100">GDPR/CCPA/DPDP aware</span>
                <span className="badge border-cyan-400/40 text-cyan-100">PWA-ready</span>
              </div>
            </div>
            <div className="section relative w-full max-w-md border-emerald-500/20 bg-slate-900/80">
              <div className="absolute inset-0 grid-glow" aria-hidden />
              <div className="relative space-y-6 p-6">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Live Intelligence Snapshot</span>
                  <span className="badge border-cyan-500/30 text-cyan-100">MVP preview</span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Stat label="Menu delta vs peers" value="-4.3%" trend="Opportunity" />
                  <Stat label="Forecasted covers" value="+18%" trend="Next 7d" />
                  <Stat label="Churn risk" value="12%" trend="Down 3pts" />
                  <Stat label="Compliance" value="Green" trend="24h monitor" />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Every card is driven by explainable AI agents. Click-throughs reveal provenance, model choice, and cost so
                  managers trust and act fast.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <p className="badge border-amber-500/40 text-amber-100">MVP Core Modules</p>
              <h2 className="text-2xl font-semibold text-slate-50">High-impact features delivered first</h2>
              <p className="text-slate-300">
                Map directly to the brief: competitive benchmarking, dynamic pricing, peak forecasting, retention, regulatory
                intelligence, and AI strategy reports.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-200">
              <span className="badge border-emerald-500/30 text-emerald-100">Explainable</span>
              <span className="badge border-cyan-500/30 text-cyan-100">Streaming</span>
              <span className="badge border-amber-500/30 text-amber-100">Self-healing</span>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} title={feature.title} description={feature.description}>
                <div className="flex flex-wrap gap-2">
                  {feature.tags.map((tag) => (
                    <span key={tag} className="badge border-slate-700 text-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-200">
                  <span>Impact target</span>
                  <span className="badge border-emerald-500/30 bg-emerald-500/10 text-emerald-100">{feature.impact}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <Card title="Agent & Data Workflow" description="From ingestion to explainable delivery, built on LangGraph + Gemini + Claude." actions={<span className="badge border-cyan-500/40 text-cyan-100">Composable nodes</span>}>
            <div className="grid gap-4 sm:grid-cols-2">
              {workflow.map((step) => (
                <div key={step.title} className="space-y-2 rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-center gap-2 text-sm text-slate-200">
                    <span className="badge border-slate-700">{step.badge}</span>
                    <span className="font-semibold text-slate-50">{step.title}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">{step.detail}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Deployment Blueprint"
            description="Firebase Hosting for Next.js SSR; Functions/Cloud Run for LangGraph with secrets in Secret Manager."
            actions={<span className="badge border-amber-500/40 text-amber-100">Week 1-2 target</span>}
          >
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                <span>Bootstrap Next.js + Tailwind dashboard shell with PWA baseline and accessibility checks.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                <span>Wire Firebase Auth (OAuth2), role claims, and Firestore schemas for tenants, venues, menu items, and logs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                <span>Expose LangGraph endpoints from Functions/Cloud Run with Gemini + Claude routing and audit logging.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-rose-400" />
                <span>CI/CD: lint, type-check, build, then staged deploy; App Check + HTTPS enforced.</span>
              </li>
            </ul>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card
            title="Data source connectivity"
            description="Live view of ingestion adapters powering benchmarks, pricing, and forecasts."
            actions={<span className="badge border-emerald-500/30 text-emerald-100">Realtime checks</span>}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {connectors.map((connector) => (
                <div key={connector.name} className="space-y-2 rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-50">{connector.name}</p>
                      <p className="text-xs text-slate-400">{connector.source}</p>
                    </div>
                    <span className={`badge ${statusTone(connector.status)}`}>{connector.status}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{connector.detail}</p>
                  <p className="text-xs text-slate-400">{connector.freshness}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Pipeline health & SLAs"
            description="Self-healing LangGraph nodes, watchdog alerts, and audit-ready runs."
            actions={<span className="badge border-cyan-500/30 text-cyan-100">Self-healing</span>}
          >
            <div className="space-y-4">
              {pipelineHealth.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <p className="font-semibold text-slate-50">{metric.label}</p>
                    <span className="badge border-emerald-500/30 text-emerald-100">{metric.change}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-slate-300">
                    <p className="text-xl font-semibold text-slate-50">{metric.value}</p>
                    <span className="badge border-slate-700 text-slate-200">Audit log</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{metric.detail}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <Card
            title="Upcoming AI actions"
            description="Actions generated by LangGraph routing Gemini for speed and Claude for strategy."
            actions={<span className="badge border-amber-500/30 text-amber-100">Ready to approve</span>}
          >
            <div className="space-y-3">
              {actionPlan.map((action) => (
                <div key={action.title} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-50">{action.title}</p>
                      <p className="text-sm text-slate-300 leading-relaxed">{action.impact}</p>
                      <p className="text-xs text-slate-400">{action.owner}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 text-xs text-slate-200">
                      <span className="badge border-cyan-500/30 text-cyan-100">{action.eta}</span>
                      <span className={`badge ${statusTone(action.risk === 'Low' ? 'Healthy' : action.risk === 'Medium' ? 'Degraded' : 'Action needed')}`}>
                        {action.risk} risk
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Compliance & audit readiness"
            description="Track GDPR/CCPA/DPDP/PCI steps with evidence for every AI decision."
            actions={<span className="badge border-emerald-500/30 text-emerald-100">Trust</span>}
          >
            <div className="space-y-3">
              {compliance.map((item) => (
                <div key={item.item} className="flex items-start justify-between gap-3 rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-50">{item.item}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.note}</p>
                  </div>
                  <span className={`badge ${statusTone(item.status === 'Complete' ? 'Healthy' : item.status === 'In progress' ? 'Degraded' : 'Action needed')}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <Card
            title="Competitive benchmarks"
            description="Peer set pricing, sentiment, and inspection signals feeding the pricing and retention loops."
            actions={<span className="badge border-cyan-500/40 text-cyan-100">Explainable deltas</span>}
          >
            <div className="space-y-3">
              {competitiveBenchmarks.map((competitor) => (
                <div key={competitor.name} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-200">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-50">{competitor.name}</p>
                      <p className="text-xs text-slate-400">{competitor.inspection}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="badge border-emerald-500/30 text-emerald-100">{competitor.priceDelta}</span>
                      <span className="badge border-cyan-500/30 text-cyan-100">{competitor.sentiment}</span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{competitor.insight}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Dynamic pricing lab"
            description="Guardrailed tests tracked with Gemini elasticity, constraints, and reviewer approvals."
            actions={<span className="badge border-amber-500/40 text-amber-100">Experiments</span>}
          >
            <div className="space-y-3">
              {pricingExperiments.map((experiment) => (
                <div key={experiment.test} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-start justify-between gap-2 text-sm text-slate-200">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-50">{experiment.test}</p>
                      <p className="text-xs text-slate-400">{experiment.owner}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 text-xs">
                      <span className="badge border-emerald-500/30 text-emerald-100">{experiment.lift}</span>
                      <span
                        className={`badge ${
                          experiment.phase === 'Running'
                            ? 'border-emerald-500/40 text-emerald-100 bg-emerald-500/10'
                            : experiment.phase === 'Queued'
                              ? 'border-cyan-500/40 text-cyan-100 bg-cyan-500/10'
                              : 'border-amber-500/40 text-amber-100 bg-amber-500/10'
                        }`}
                      >
                        {experiment.phase}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">{experiment.guardrails}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <Card
            title="Peak windows & staffing"
            description="Forecasted seat turns and labor moves with prep and inventory guidance."
            actions={<span className="badge border-emerald-500/30 text-emerald-100">Forecast</span>}
          >
            <div className="space-y-3">
              {peakWindows.map((window) => (
                <div key={window.window} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-200">
                    <p className="font-semibold text-slate-50">{window.window}</p>
                    <span className="badge border-cyan-500/30 text-cyan-100">{window.covers}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <span className="badge border-slate-700 text-slate-200">{window.staffing}</span>
                    <span className="badge border-amber-500/30 text-amber-100">{window.play}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Retention signals"
            description="Segment-aware plays with churn risk, triggers, and guardrails for messaging."
            actions={<span className="badge border-cyan-500/30 text-cyan-100">Churn radar</span>}
          >
            <div className="space-y-3">
              {retentionSignals.map((segment) => (
                <div key={segment.segment} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-start justify-between gap-2 text-sm text-slate-200">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-50">{segment.segment}</p>
                      <p className="text-xs text-slate-400">{segment.trigger}</p>
                    </div>
                    <span
                      className={`badge ${
                        segment.risk === 'Low'
                          ? 'border-emerald-500/40 text-emerald-100 bg-emerald-500/10'
                          : segment.risk === 'Medium'
                            ? 'border-amber-500/40 text-amber-100 bg-amber-500/10'
                            : 'border-rose-500/40 text-rose-100 bg-rose-500/10'
                      }`}
                    >
                      {segment.risk} risk
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{segment.action}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <Card
            title="Regulatory radar"
            description="Inspection, policy, and licensing events routed to compliance guardrails and playbooks."
            actions={<span className="badge border-rose-500/40 text-rose-100">Alerts</span>}
          >
            <div className="space-y-3">
              {regulatoryRadar.map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-start justify-between gap-2 text-sm text-slate-200">
                    <p className="text-sm font-semibold text-slate-50">{item.title}</p>
                    <span
                      className={`badge ${
                        item.severity === 'Low'
                          ? 'border-emerald-500/40 text-emerald-100 bg-emerald-500/10'
                          : item.severity === 'Medium'
                            ? 'border-amber-500/40 text-amber-100 bg-amber-500/10'
                            : 'border-rose-500/40 text-rose-100 bg-rose-500/10'
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                  <p className="mt-2 text-xs text-slate-400">{item.action}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Auditability & observability"
            description="Connect compliance radar to observability hooks and rollback switches."
            actions={<span className="badge border-emerald-500/30 text-emerald-100">Self-healing</span>}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                <p className="text-sm font-semibold text-slate-50">Tracing coverage</p>
                <p className="mt-1 text-2xl font-semibold text-emerald-200">99.1%</p>
                <p className="mt-2 text-xs text-slate-400">LangGraph spans + Gemini/Claude model choices stored with costs.</p>
              </div>
              <div className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                <p className="text-sm font-semibold text-slate-50">Rollback ready</p>
                <p className="mt-1 text-2xl font-semibold text-amber-200">8 playbooks</p>
                <p className="mt-2 text-xs text-slate-400">Schema drift, rate-limit throttling, PCI guardrails, and consent resets.</p>
              </div>
              <div className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                <p className="text-sm font-semibold text-slate-50">Alert destinations</p>
                <p className="mt-1 text-2xl font-semibold text-cyan-200">Slack + Email + Pager</p>
                <p className="mt-2 text-xs text-slate-400">Routes by severity; escalates to human review when consent anomalies hit.</p>
              </div>
              <div className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                <p className="text-sm font-semibold text-slate-50">Data lineage</p>
                <p className="mt-1 text-2xl font-semibold text-emerald-200">Full chain</p>
                <p className="mt-2 text-xs text-slate-400">Source to decision with exportable DPIA bundle and inspection evidence.</p>
              </div>
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <Card
            title="Menu engineering sprints"
            description="Claude + Gemini guided experiments that keep pricing elastic, profitable, and compliant."
            actions={<span className="badge border-cyan-500/40 text-cyan-100">Experiment-ready</span>}
          >
            <div className="space-y-3">
              {menuEngineering.map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-50">{item.title}</p>
                      <p className="text-xs text-slate-400">{item.owner}</p>
                    </div>
                    <span
                      className={`badge ${
                        item.status === 'Ready'
                          ? 'border-emerald-500/40 text-emerald-100 bg-emerald-500/10'
                          : item.status === 'Running'
                            ? 'border-cyan-500/40 text-cyan-100 bg-cyan-500/10'
                            : 'border-amber-500/40 text-amber-100 bg-amber-500/10'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-emerald-200">
                    <span className="badge border-emerald-500/30 bg-emerald-500/10 text-emerald-100">{item.metric}</span>
                    <span className="badge border-slate-700 text-slate-200">Guardrails on</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Supplier resilience & COGS"
            description="Procurement signals feed pricing lab and compliance monitors automatically."
            actions={<span className="badge border-amber-500/40 text-amber-100">COGS aware</span>}
          >
            <div className="space-y-3">
              {supplierRisks.map((supplier) => (
                <div key={supplier.supplier} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <p className="font-semibold text-slate-50">{supplier.supplier}</p>
                    <span
                      className={`badge ${
                        supplier.risk === 'Low'
                          ? 'border-emerald-500/40 text-emerald-100 bg-emerald-500/10'
                          : supplier.risk === 'Medium'
                            ? 'border-amber-500/40 text-amber-100 bg-amber-500/10'
                            : 'border-rose-500/40 text-rose-100 bg-rose-500/10'
                      }`}
                    >
                      {supplier.risk} risk
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{supplier.signal}</p>
                  <p className="mt-2 text-xs text-slate-400">{supplier.action}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <Card
            title="AI investigations"
            description="Root-cause analysis stories with linked evidence, model choices, and next best actions."
            actions={<span className="badge border-cyan-500/40 text-cyan-100">Explainable</span>}
          >
            <div className="space-y-3">
              {aiInvestigations.map((investigation) => (
                <div key={investigation.topic} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-start justify-between gap-3 text-sm text-slate-200">
                    <p className="text-sm font-semibold text-slate-50">{investigation.topic}</p>
                    <span className="badge border-slate-700 text-slate-200">Traceable</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{investigation.finding}</p>
                  <p className="mt-1 text-xs text-slate-400">Evidence: {investigation.evidence}</p>
                  <p className="mt-2 text-xs font-semibold text-emerald-200">{investigation.recommendation}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Multi-venue health"
            description="Venue-level KPIs wired to LangGraph guardrails so leadership can spot risk early."
            actions={<span className="badge border-emerald-500/40 text-emerald-100">Portfolio view</span>}
          >
            <div className="space-y-3">
              {multiVenue.map((venue) => (
                <div key={venue.venue} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-200">
                    <p className="font-semibold text-slate-50">{venue.venue}</p>
                    <span className="badge border-cyan-500/30 text-cyan-100">{venue.kpi}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{venue.alert}</p>
                  <p className="mt-2 text-xs text-slate-400">{venue.focus}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card
            title="Collaboration & exports"
            description="Keep leadership, operators, and regulators aligned with AI-generated deliverables."
            actions={<span className="badge border-amber-500/40 text-amber-100">Shareable</span>}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {exportChannels.map((channel) => (
                <div key={channel.channel} className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-4">
                  <p className="text-sm font-semibold text-slate-50">{channel.channel}</p>
                  <p className="mt-1 text-xs text-slate-400">{channel.target}</p>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{channel.format}</p>
                  <p className="mt-2 text-xs text-slate-400">Cadence: {channel.cadence}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card
            title="Governance ready"
            description="Exports connect to audit trails, data lineage, and consent proofs for every decision."
            actions={<span className="badge border-emerald-500/40 text-emerald-100">Trusted</span>}
          >
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                <span>Every export links to LangGraph spans, Gemini/Claude model selection, and token costs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                <span>Consent + DPIA evidence packaged with App Check logs for auditors and regulators.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
                <span>Overrides and human approvals recorded with actor, time, and rationale for replay.</span>
              </li>
            </ul>
          </Card>
        </section>

        <section className="section p-8 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3 lg:max-w-2xl">
              <p className="badge border-cyan-500/40 text-cyan-100">Self-improving and compliant</p>
              <h3 className="text-2xl font-semibold text-slate-50">Explainable, auditable, and self-healing by design</h3>
              <p className="text-slate-300">
                Every AI step is traceable with inputs, outputs, model choice, latency, and cost; anomalies trigger rollback and
                reprocessing. Compliance tags (GDPR/CCPA/DPDP/PCI) ride along with data so regulators and users trust the system.
              </p>
              <div className="flex flex-wrap gap-2 text-sm text-slate-200">
                <span className="badge border-emerald-500/40 text-emerald-100">Audit trails</span>
                <span className="badge border-amber-500/40 text-amber-100">Guardrails</span>
                <span className="badge border-cyan-500/40 text-cyan-100">User feedback loop</span>
                <span className="badge border-slate-700 text-slate-200">App Check</span>
              </div>
            </div>
            <div className="grid min-w-[260px] gap-4 rounded-2xl border border-slate-800/70 bg-slate-900/70 p-6">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Data quality score</span>
                <span className="badge border-emerald-500/30 text-emerald-100">92/100</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Model routing balance</span>
                <span className="badge border-cyan-500/30 text-cyan-100">Gemini 60% / Claude 40%</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Rollback protections</span>
                <span className="badge border-amber-500/30 text-amber-100">Enabled</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Audit coverage</span>
                <span className="badge border-emerald-500/30 text-emerald-100">100% agent steps</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
