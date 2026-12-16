# TRINETRA | B2B SaaS Go-to-Market Case Study

**Turn low site adoption into a follow-up someone owns.**

TRINETRA is a portfolio prototype for customer success teams managing multi-site product rollouts. The launch wedge is India-based diagnostic networks and healthcare technology vendors. The same workflow applies to other B2B software teams with multi-location deployments.

**Status:** strategy and prototype only. All example accounts, segment scores, funnel assumptions, pricing and financial outputs are synthetic. No live customers, market validation, sales or revenue are claimed. No employer, client or patient data is included.

## Try the demo

[Open the dashboard source](index.html) · [Read the GTM memo](docs/strategy.md) · [Download the scenario inputs](data/scenarios.csv)

Download or clone this repository and open `index.html` in a browser. No install, sign-in or backend.

1. Start with **Base case**. Follow 100 target accounts → 12 qualified demos → 4 expected pilots → 2 expected paid accounts.
2. Cut pilot-to-paid conversion from 50% to 25%. Expected paid accounts fall to 1; modeled acquisition payback increases from ~4.4 to ~8.9 months. Use this to explain why pilot success criteria matter before spending more on acquisition.
3. Switch to **Site adoption**. Harbor Lab is 45% below its monthly usage target. Review the assigned follow-up and mark it reviewed; the change is saved only in your browser when storage is enabled.

## Decision in 60 seconds

| Decision | Recommendation |
|---|---|
| First segment | Diagnostic networks with 5–30 sites and manual spreadsheet reviews |
| Economic buyer | Head of Operations or Diagnostics Business Head |
| Champion | Regional operations lead or customer success manager |
| Opening offer | ₹25,000 proposed 30-day pilot for up to 10 sites; ₹15,000/month proposed after the pilot |
| Acquisition | Founder-led targeted outreach first; channel partners after a repeatable pilot |
| Core success signal | Share of active pilot sites reporting weekly and overdue actions closed on time |
| Stop rule | Do not scale outreach unless pilots show repeatable activation and at least one paid conversion |

## Repository map

- `index.html` — interactive launch model and post-sale adoption workflow.
- `model.js` — pure scenario calculations and seeded assumptions.
- `data/scenarios.csv` — conservative, base and upside inputs.
- `docs/strategy.md` — segmentation, positioning, launch channels, pricing, experiments and decision rules.
- `docs/launch-assets.md` — sample landing copy, outreach draft and pilot handoff checklist.
- `docs/interview.md` — suggested résumé wording, demo script and what to validate yourself.
- `tests/model.test.cjs` — deterministic model tests. Run `node --test tests/model.test.cjs`.

## What this proves

The repository demonstrates how a product or GTM team can connect targeting and pilot economics to onboarding and customer adoption. It does not prove market demand or actual commercial outcomes.
