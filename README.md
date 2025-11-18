# Restaurant Intelligence Platform (RestaurantIntel-Codex)

## Vision
An adaptive, AI-native web app that gives restaurant managers and leaders actionable intelligence on pricing, competition, guest retention, and regulatory changes—while remaining transparent, compliant, and continuously self-improving.

## Core Tech Stack
- **Frontend:** Next.js (TypeScript) + Tailwind CSS; PWA-ready, accessible, responsive dashboards.
- **AI Orchestration:** LangGraph for multi-agent flows; Vercel AI SDK for streaming UX.
- **Model Providers:** Gemini API for fast multimodal tasks; Claude API for deep strategic reasoning and report generation.
- **Data & Hosting:** Firebase (Auth, Firestore, Storage), Firebase Functions for secure APIs, optional Cloud Run for heavy jobs; Firebase Hosting/SSR for deployment.
- **Security:** OAuth2/Firebase Auth, role-based access, field-level encryption, audit trails; GDPR/CCPA/DPDP/PCI-aware data handling.

## MVP Scope (High-Impact Pain Points)
1. **Competitive Benchmarking:** Track peer menus, pricing, reviews, and regulatory events.
2. **Dynamic Pricing & Menu Optimizer:** Recommend price moves with projected financial impact.
3. **Peak Hour & Turnover Forecasting:** Predict demand, staffing, and seating efficiency.
4. **Guest Retention Engine:** Churn risk detection, segmentation, and win-back triggers.
5. **Regulatory Intelligence:** Alerts on inspections, licenses, violations, and compliance posture.
6. **AI Strategy Reports:** Explainable, exportable presentations linking data → insight → action.

## Architecture Overview
- **Next.js App Layer**
  - App Router with server actions for secure data mutations.
  - Tailwind design system; dashboard primitives (cards, tables, charts, alerts).
  - Vercel AI SDK hooks for streaming insights, chat-style analyst, and presentations.
- **LangGraph Agent Mesh**
  - Nodes for: competitive data ingestion, pricing optimizer, demand forecasting, regulatory watcher, guest retention, and strategy report synthesis.
  - Router to delegate short, multimodal asks to Gemini; deep reasoning to Claude.
  - Feedback loop node to log user votes, detect anomalies, and trigger retraining/tuning.
- **Data Layer (Firebase)**
  - Firestore for tenants, venues, menu items, competitors, insights, and audit logs.
  - Firebase Storage for uploads (menus, receipts, images) with signed URL access.
  - Scheduled ingestion via Firebase Functions/Cloud Run; Pub/Sub pipelines for scraping and API pulls.
- **Security & Compliance**
  - Firebase Auth + custom claims for roles (owner, manager, analyst, viewer).
  - Per-tenant encryption for sensitive fields; audit tables for every AI decision and correction.
  - Safe scraping adapters with robots.txt respect and compliance tagging.

## AI & Data Pipelines
- **Source Discovery & Ingestion**
  - Connectors for POS/bookings, delivery aggregators, Google/Yelp/TripAdvisor, inspection APIs, and compliant scraping.
  - Periodic crawlers scan for new datasets/APIs; human-in-the-loop approval for risky sources.
- **Processing & Quality**
  - LangGraph workflows with validation nodes, anomaly detection, and rollback paths.
  - Data quality scores stored per record; self-healing routines re-run failed steps.
- **Explainability & Observability**
  - Every agent step logged with inputs/outputs, model choice, cost, and confidence.
  - User-facing “Why/How” panels showing provenance and impact estimates.

## Gemini, LangGraph, and Firebase Integration (Starter Steps)
1. **Scaffold Frontend**
   - `npx create-next-app@latest --ts` with Tailwind; set up reusable dashboard layout.
   - Add Vercel AI SDK for streaming chat/responses.
2. **Initialize Firebase**
   - Enable Auth, Firestore, Storage; set security rules with tenant isolation.
   - Configure `firebase-tools` CI deploys (Hosting + Functions) and emulator suite for local dev.
3. **LangGraph Service**
   - Create a Node.js Functions/Cloud Run service exposing LangGraph graphs.
   - Implement Gemini + Claude clients with keyed routing (Gemini: fast/multimodal; Claude: reasoning/reports).
   - Add feedback/metrics hooks to Firestore (per-run logs, latency, token costs, confidence).
4. **Core Workflows**
   - **Competitive Benchmarking:** ingestion nodes (scrapers/APIs) → normalization → Firestore collections → dashboard cards & alerts.
   - **Dynamic Pricing:** demand elasticity estimation (Gemini) + optimization solver; return recommended deltas with margin/impact explanation.
   - **Peak Forecasting:** time-series model per venue; LangGraph node to refresh forecasts daily; surface staffing/prep suggestions.
   - **Guest Retention:** churn scoring; trigger segments and campaign suggestions.
   - **Regulatory Watch:** scheduled checks against inspection/licensing sources; alert routing to Slack/email and in-app feed.
5. **Deployment**
   - Use Firebase Hosting for Next.js SSR; Functions/Cloud Run for LangGraph + APIs.
   - Secrets via Firebase environment config/Secret Manager; enforce HTTPS and App Check.
   - CI: lint/test → build → deploy to staging → gated prod promote.

## Milestones
- **Week 1-2:** Frontend scaffold, auth, base dashboard, Firebase rules, CI/CD.
- **Week 3-4:** LangGraph backend with Gemini/Claude routing; competitive benchmarking ingestion; logging and observability.
- **Week 5-6:** Pricing optimizer, peak forecasting, retention scoring, regulatory alerts; explainability panels.
- **Week 7+:** Self-healing pipelines, advanced source discovery, chaos testing, and production hardening.

## Compliance & Safety Checklist
- DPIA + data mapping; consent/retention policies per region.
- Encrypt sensitive fields; rotate keys; enable audit logging on every data touch.
- Respect robots.txt and terms; attribute data sources; document lawful basis for processing.
- Red-team AI prompts; add guardrails for PII exposure and hallucination mitigation.

## Success Metrics
- Accuracy of pricing/forecast recommendations (vs. actuals).
- Reduction in table turnover time and staffing variance.
- Competitive coverage freshness (menu/price/review deltas per week).
- User trust: percentage of insights accepted/voted useful; auditability scores.
- Uptime/latency of agent workflows and ingestion pipelines.

## Getting Started (Local Dev)
The repo now includes the initial Next.js + Tailwind scaffold described above, ready for Firebase, LangGraph, and Gemini/Claude integrations.

1. **Install dependencies** (Node 18.18+):
   ```bash
   npm install
   ```
2. **Run the dev server**:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` for the Restaurant Intelligence landing dashboard.
3. **Lint and type-check**:
   ```bash
   npm run lint
   npm run typecheck
   ```
4. **Firebase setup (next steps)**:
   - Initialize Firebase (`firebase init hosting functions firestore storage emulators`).
   - Add `.env.local` with Firebase keys, Gemini/Claude API keys, and Firestore emulator flags for local dev.
   - Deploy via Firebase Hosting/Functions or Cloud Run as outlined in the architecture.

> Note: If you cannot reach npm from this environment, dependency installation will fail. The scaffold still illustrates the intended structure and UI shell for the MVP.
