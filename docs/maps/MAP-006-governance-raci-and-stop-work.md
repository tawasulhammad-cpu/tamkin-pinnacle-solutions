# MAP-006 - Governance RACI and stop-work

- Version: 1.0 | Date: 2026-12-31 | Scope: Decision rights and escalation
- Evidence: REF-001 repository, REF-002 live front page, REF-004 six-chapter overlay. External approvals: none evidenced.
- Independent critical framework. No approval, partnership, authority, demand, funding or legal certainty claimed.
- Files: [Mermaid](MAP-006-governance-raci-and-stop-work.mmd) | [SVG](MAP-006-governance-raci-and-stop-work.svg) | [PNG](MAP-006-governance-raci-and-stop-work.png) | [Atlas PDF](TAMKIN-MAP-atlas.pdf)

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
%% MAP-006 Governance RACI and stop-work | v1.0 | 2026-12-31 | Decision rights and escalation
flowchart TD
 N0["Founder / accountable lead (A)<br/>[internal]"]:::internal
 N1["Operations lead (R)<br/>[internal]"]:::internal
 N2["Finance lead (R/A payments)<br/>[internal]"]:::internal
 N3["Safeguarding and data lead (A)<br/>[internal]"]:::internal
 N4["Independent adviser / reviewer (C)<br/>[independent]"]:::independent
 N5["Client / community voice (C/I)<br/>[pending]"]:::pending
 N6["Stop-work: illegality, harm, misclaim<br/>[internal]"]:::internal
 N7["Record decision, dissent, restart criteria<br/>[internal]"]:::internal
 N0 -->|"directs"| N1
 N1 --> N2
 N1 -->|"escalates"| N3
 N4 -->|"advises"| N0
 N5 -->|"informs"| N0
 N3 -->|"may trigger"| N6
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

Any lead may stop work on safety, legality or misrepresentation; restart needs written criteria.

## Reading rule

Competent authority current written requirements prevail over this map; revise and re-version on conflict.
