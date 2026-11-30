# Veriq landing copy draft (English)

Voice: technical-dry. Pairs: exact, not cold. Person: "you" for what the buyer's team gets, "we" for the work; the product is the subject in feature lines. Sentences: 8 to 16 words. Humour: none. House words: investigation, evidence, tool call, claim, source. Never: virtue words, puns, stat strips.

## Nav

Product (menu) · Status · FAQ · Sign in · Request a pilot

Product menu columns:
- Investigations: The answer / An open investigation with its sources; Evidence / Every claim checked against a tool call; Connectors / Read-only reads from your systems
- Menu card: Evidence validator / Claims without a source never reach the screen.

## Hero

H1: Investigations for support teams

Lead: Veriq reads your transaction systems, service health and logs, then writes the cause in plain words, every claim citing its source. Four-week pilot with your team.

Button: Request a pilot

## Answer (the product, big)

H2: Every investigation, answered with its evidence

Paragraph: An agent sends the complaint. Veriq runs the tools your engineers registered, then writes what happened, each finding with the tool call it came from.

Link: See how answers are checked

## Guardrails (four cards)

H2: The guardrails are the product. What Veriq will and will not do, in code.

- Checks every claim's source / A runtime validator rejects any claim without a tool call from the same execution, before the answer reaches the agent.
- Runs on your access rights / Each execution acts on behalf of the user who started it, inside their tool and data scope.
- Reads through registered tools / The model picks tools; the tools produce the numbers. No free-form SQL touches a database.
- Records every action / Tool calls, approvals and permission changes are written to an immutable audit log, one row per organization.

## Statement

Statement: No answer without evidence

Line under it: When a tool fails or data is missing, Veriq says so in the answer. It never fills the gap with a guess.

## Connectors

H2: Reads your systems through registered tools

Paragraph: Your engineers map each business app to the services, metrics and logs behind it. Veriq queries them read-only, with credentials the model never sees.

Link: Read the FAQ

Four names:
- Read-only by default / Writes need a separate tool and an approval.
- Credentials stay sealed / Encrypted at rest, never in prompts or traces.
- No free-form SQL / Every query is a parameterized tool your team defined.
- Configured per organization / Service catalog and playbooks your engineers own.

## Evidence

H2: Binds every claim to its source

Sentences: Each investigation runs as a recorded execution. The model selects tools, the engine checks permissions and data scope, and the validator binds each claim to a tool call from the same run.

Facts:
- Claims without a source are rejected before display
- Missing data is named, never guessed
- Hypotheses carry their supporting and missing evidence

Link: Sign in to your workspace

## Status

H2: Where the product stands. Stated per part, plainly.

Rows:
- Multi-tenant isolation / built / organization_id on every record, Postgres row-level security, cross-org access tested to zero in CI.
- Authentication / built / Password and OIDC single sign-on, with an audit trail.
- Evidence pipeline / in build / Structured answers with source references; the runtime validator is next.
- Support Investigation flow / in build / Complaint in, evidence-backed answer, reviewed draft, confirmed escalation.
- Pilot with CS teams / not started / Phase 1 exit needs a four-week pilot with real agents; selection is open.

## FAQ

H2: Questions

Line: What teams ask before a pilot.

- Does Veriq send replies to customers? / No. It drafts them; a CS agent reviews, edits and sends.
- Can it change production data? / No. Refunds, status changes and restarts are outside its scope by design.
- Which systems does it read? / PostgreSQL, MySQL, Loki, Prometheus and REST APIs, through read-only connectors your engineers register.
- What happens when data is missing? / The answer says so, naming what failed. It never fills the gap with a guess.
- Which languages does it answer in? / Bahasa Indonesia and English.
- Where does it run? / Self-hosted, one container with PostgreSQL. Your data stays in your infrastructure.

## Pilot form

H2: Run the pilot with your team

Line: We select teams with a supported monitoring stack and read-only transaction data.

Fields: Work email / Company / Monitoring stack / What your team investigates

Button: Request a pilot

## Close and footer

Close H2: See the cause, not the queue

Close line: Four weeks, your CS agents, your data.

Close button: Request a pilot

Footer: Veriq / Investigations for support teams. / Product: The answer, Guardrails, Evidence / Pilot: Status, FAQ, Request a pilot

Legal: (c) 2026 Veriq. Product names and logos are trademarks of their owners.
