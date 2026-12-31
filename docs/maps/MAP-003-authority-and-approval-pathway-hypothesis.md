# MAP-003 - Authority and approval pathway hypothesis

- Version: 1.0 | Date: 2026-12-31 | Scope: Corridor-specific hypothesis, not universal
- Evidence: REF-001 repository, REF-002 live front page, REF-004 six-chapter overlay. External approvals: none evidenced.
- Independent critical framework. No approval, partnership, authority, demand, funding or legal certainty claimed.
- Files: [Mermaid](MAP-003-authority-and-approval-pathway-hypothesis.mmd) | [SVG](MAP-003-authority-and-approval-pathway-hypothesis.svg) | [PNG](MAP-003-authority-and-approval-pathway-hypothesis.png) | [Atlas PDF](TAMKIN-MAP-atlas.pdf)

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
%% MAP-003 Authority and approval pathway hypothesis | v1.0 | 2026-12-31 | Corridor-specific hypothesis, not universal
flowchart TD
 N0["Define corridor, nationality, purpose, residence<br/>[proposed]"]:::proposed
 N1["Identify competent deciding authority<br/>[pending]"]:::pending
 N2["Check recognition and jurisdiction constraints<br/>[pending]"]:::pending
 N3["Written guidance sought<br/>[pending]"]:::pending
 N4["Route A: direct competent authority<br/>[conditional]"]:::conditional
 N5["Route B: Turkish channel if required<br/>[conditional]"]:::conditional
 N6["Route C: embassy or consulate if competent<br/>[conditional]"]:::conditional
 N7["Route D: no lawful route - stop<br/>[conditional]"]:::conditional
 N8["Approval recorded in APR register<br/>[internal]"]:::internal
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 -->|"if competent"| N4
 N3 -->|"if required"| N5
 N3 -->|"if competent"| N6
 N3 -->|"if none"| N7
 N4 --> N8
 N5 --> N8
 N6 --> N8
 classDef verified fill:#ffffff,stroke:#2e6b4f,stroke-width:2px,color:#222
 classDef proposed fill:#ffffff,stroke:#741634,stroke-width:2px,color:#222
 classDef conditional fill:#ffffff,stroke:#9a7b2d,stroke-width:2px,color:#222
 classDef pending fill:#ffffff,stroke:#666666,stroke-width:2px,color:#222
 classDef unverified fill:#ffffff,stroke:#a33b3b,stroke-width:2px,color:#222
 classDef independent fill:#ffffff,stroke:#345a7a,stroke-width:2px,color:#222
 classDef internal fill:#ffffff,stroke:#4a4a4a,stroke-width:2px,color:#222
```

## Explanatory note

KKTC to Turkish authorities to Embassy is a hypothesis for some corridors only, not universal, agreed or approved. APR: not requested.

## Reading rule

Competent authority current written requirements prevail over this map; revise and re-version on conflict.
