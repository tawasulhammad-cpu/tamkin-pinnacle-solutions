# MAP-009 - Risk complaints and escalation

- Version: 1.0 | Date: 2026-12-31 | Scope: Harm, complaint and remedy
- Evidence: REF-001 repository, REF-002 live front page, REF-004 six-chapter overlay. External approvals: none evidenced.
- Independent critical framework. No approval, partnership, authority, demand, funding or legal certainty claimed.
- Files: [Mermaid](MAP-009-risk-complaints-and-escalation.mmd) | [SVG](MAP-009-risk-complaints-and-escalation.svg) | [PNG](MAP-009-risk-complaints-and-escalation.png) | [Atlas PDF](TAMKIN-MAP-atlas.pdf)

## Legend

| Status | Colour | Meaning |
|---|---|---|
| verified | #2e6b4f | Documentary evidence held |
| proposed | #741634 | TAMKIN proposal, not approved |
| conditional | #9a7b2d | Only if condition met |
| pending | #666666 | Awaiting evidence or decision |
| unverified | #a33b3b | Asserted, not evidenced |
| independent | #345a7a | Independent third party or authority |
| internal | #4a4a4a | Internal control or record |

## Mermaid source

```mermaid
%% MAP-009 Risk complaints and escalation | v1.0 | 2026-12-31 | Harm, complaint and remedy
flowchart TD
 N0["Risk or complaint received<br/>[pending]"]:::pending
 N1["Acknowledge and triage severity<br/>[internal]"]:::internal
 N2["Immediate harm stopped<br/>[conditional]"]:::conditional
 N3["Investigate independently of handler<br/>[internal]"]:::internal
 N4["Remedy: correction, apology, refund review<br/>[conditional]"]:::conditional
 N5["External: regulator, court, ombudsman<br/>[independent]"]:::independent
 N6["Lessons and register updated<br/>[internal]"]:::internal
 N7["Repeat-risk stop-work review<br/>[internal]"]:::internal
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N6
 N3 -->|"if unresolved"| N5
 N5 --> N6
 N6 --> N7
 classDef verified fill:#ffffff,stroke:#2e6b4f,stroke-width:2px,color:#222
 classDef proposed fill:#ffffff,stroke:#741634,stroke-width:2px,color:#222
 classDef conditional fill:#ffffff,stroke:#9a7b2d,stroke-width:2px,color:#222
 classDef pending fill:#ffffff,stroke:#666666,stroke-width:2px,color:#222
 classDef unverified fill:#ffffff,stroke:#a33b3b,stroke-width:2px,color:#222
 classDef independent fill:#ffffff,stroke:#345a7a,stroke-width:2px,color:#222
 classDef internal fill:#ffffff,stroke:#4a4a4a,stroke-width:2px,color:#222
```

## Explanatory note

External routes depend on jurisdiction and regulated status; none claimed until validated.

## Reading rule

Competent authority current written requirements prevail over this map; revise and re-version on conflict.
