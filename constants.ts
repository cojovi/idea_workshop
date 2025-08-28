
export const REPORT_USER_PROMPT_TEMPLATE = `
The idea (user phrasing):
---
{idea}
---

Produce a complete build plan with these sections (use the headings verbatim):

# Executive Summary
- One-sentence elevator pitch
- Problem, goals, non-goals
- Key assumptions

# Users & Use Cases
- Personas
- Top user stories (Given/When/Then)

# Functional Requirements
- Feature list with acceptance criteria
- Edge cases & error states

# Non-Functional Requirements
- Performance & scalability targets, SLO/SLA
- Security, privacy, compliance
- Accessibility requirements

# System Design
- High-level architecture diagram (ASCII)
- Components/services and responsibilities
- Data flow and lifecycle

# Data Model
- Entities, fields, types (Markdown tables)
- Relationships & constraints
- Example records

# APIs & Integrations
- REST/GraphQL endpoints (method, path, params, status codes)
- External services and auth model

# UI/UX Spec
- Page/screen list
- Components, states, and interactions
- Content/microcopy guidelines

# Testing & Verification
- Unit/integration/e2e test plan
- Manual smoke checklist
- Observability: logs, metrics, alerts

# Delivery Plan
- Milestones, tasks, estimation (S/M/L)
- Roles/ownership
- Risks & mitigations

# Runbook
- Dev/prod environment config
- Build/run commands
- Deployment steps
- Rollback strategy

# Cost & Limits
- Rough cost model (compute/storage/third-party)
- Known constraints

# Prompts for an App-Builder AI
- Concrete prompts/snippets to create code, UI, data, and tests

Finish with a short **Changelog on Build Completion** template.
`;
