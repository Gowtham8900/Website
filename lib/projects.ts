export type ProjectType = 'Work' | 'Side Projects' | 'OSS';

export type Project = {
  slug: string;
  title: string;
  type: ProjectType;
  impact: string;
  stack: string[];
  role: string;
  outcomes: string[];
  problem: string;
  approach: string;
  architecture: string;
  results: string[];
  lessons: string;
};

export const projects: Project[] = [
  {
    slug: 'boom-inventory-integration',
    title: 'Boom / Inventory Integration',
    type: 'Work',
    impact: 'Unified inventory data flow across internal systems, reducing sync lag by 78%.',
    stack: ['.NET', 'Azure Functions', 'Service Bus', 'EF Core'],
    role: 'Lead Engineer',
    outcomes: ['-78% sync latency', '99.95% processing reliability', '2x faster support triage'],
    problem: 'Inventory updates were delayed and inconsistent across sales and operations tools.',
    approach: 'Built event-driven sync with idempotent handlers and replay-safe workflows.',
    architecture: 'Service Bus topics fan-out into isolated function handlers with retry DLQ strategy.',
    results: ['Near-real-time stock updates', 'Fewer manual overrides', 'Clear observability for failures'],
    lessons: 'Designing event contracts early made integrations dramatically easier to evolve.'
  },
  {
    slug: 'rules-engine-fees',
    title: 'Application Rules Engine & Fees',
    type: 'Work',
    impact: 'Introduced configurable pricing/rules engine that enabled same-day policy changes.',
    stack: ['.NET', 'TypeScript', 'React', 'Azure'],
    role: 'Full-stack Engineer',
    outcomes: ['Policy rollout in hours instead of weeks', '35% fewer fee disputes'],
    problem: 'Business rules were hardcoded, making policy updates risky and slow.',
    approach: 'Created composable rule definitions with versioning, approvals, and simulation mode.',
    architecture: 'Rule compiler service + admin UI + audit event stream for traceability.',
    results: ['Safe incremental rollouts', 'Transparent fee logic', 'Reduced operational escalations'],
    lessons: 'Simulation tooling is as important as the engine itself for stakeholder trust.'
  },
  {
    slug: 'lease-doc-generation-pipeline',
    title: 'Lease Document Generation Pipeline',
    type: 'Work',
    impact: 'Automated document generation pipeline cut prep time from 45m to under 5m.',
    stack: ['.NET', 'Azure Functions', 'Storage Queues', 'OpenTelemetry'],
    role: 'Platform Engineer',
    outcomes: ['~89% faster processing', 'Lower legal formatting errors'],
    problem: 'Manual lease assembly caused delays and frequent formatting inconsistencies.',
    approach: 'Implemented template-driven renderer with queue-backed orchestration and validation.',
    architecture: 'Producer/consumer functions with template registry and signed output storage.',
    results: ['Faster agreement turnaround', 'Audit-ready document history'],
    lessons: 'Strict template versioning prevents subtle but costly legal document regressions.'
  },
  {
    slug: 'openradius-ai',
    title: 'OpenRadius.ai',
    type: 'Side Projects',
    impact: 'Built AI-assisted property insights prototype with geospatial trend summaries.',
    stack: ['Next.js', 'TypeScript', 'React', 'Azure'],
    role: 'Founder / Engineer',
    outcomes: ['From concept to MVP in 6 weeks', 'High retention in pilot users'],
    problem: 'Users struggled to evaluate market neighborhoods with fragmented information.',
    approach: 'Combined local data feeds with concise AI-generated neighborhood snapshots.',
    architecture: 'Next.js app with API aggregation layer and prompt safety guardrails.',
    results: ['Faster area comparisons', 'Cleaner user decision path'],
    lessons: 'Domain framing and trust cues matter more than model complexity in UX.'
  },
  {
    slug: 'rentmate',
    title: 'RentMate',
    type: 'Side Projects',
    impact: 'Created renter workflow app for reminders, budgeting, and lease milestone tracking.',
    stack: ['React', 'TypeScript', '.NET', 'EF Core'],
    role: 'Product Engineer',
    outcomes: ['Improved on-time payments in beta cohort', 'Strong weekly engagement'],
    problem: 'Renters often missed key lease dates and budget planning checkpoints.',
    approach: 'Designed lightweight dashboard with contextual nudges and schedule automation.',
    architecture: 'SPA frontend with modular API and notification service.',
    results: ['Users stayed organized', 'Reduced late fee incidents'],
    lessons: 'Simple reminders plus good default workflows outperform complex feature sets.'
  },
  {
    slug: 'observability-otel-dashboards',
    title: 'Observability + OTel Dashboards',
    type: 'Work',
    impact: 'Introduced distributed tracing and SLO dashboards that cut MTTR by 52%.',
    stack: ['OpenTelemetry', 'Azure Monitor', '.NET', 'Service Bus'],
    role: 'Observability Engineer',
    outcomes: ['-52% MTTR', 'Unified traces across services'],
    problem: 'Incidents required jumping across disconnected logs and dashboards.',
    approach: 'Standardized instrumentation with semantic conventions and golden signals.',
    architecture: 'OTel collectors route telemetry into centralized dashboards and alert policies.',
    results: ['Faster debugging', 'Better release confidence', 'Proactive incident detection'],
    lessons: 'Observability becomes powerful only when teams align on shared SLOs.'
  }
];

export const projectTypes: Array<'All' | ProjectType> = ['All', 'Work', 'Side Projects', 'OSS'];
