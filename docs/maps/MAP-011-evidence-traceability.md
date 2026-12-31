# MAP-011 - Evidence traceability

- Version: 1.0 | Date: 2026-12-31 | Scope: Claim to source to decision
- Evidence: REF-001 repository, REF-002 live front page, REF-004 six-chapter overlay. External approvals: none evidenced.
- Independent critical framework. No approval, partnership, authority, demand, funding or legal certainty claimed.
- Files: [Mermaid](MAP-011-evidence-traceability.mmd) | [SVG](MAP-011-evidence-traceability.svg) | [PNG](MAP-011-evidence-traceability.png) | [Atlas PDF](TAMKIN-MAP-atlas.pdf)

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
%% MAP-011 Evidence traceability | v1.0 | 2026-12-31 | Claim to source to decision
flowchart TD
 N0["Public claim drafted<br/>[proposed]"]:::proposed
 N1["Claim graded 1-6<br/>[internal]"]:::internal
 N2["REF source attached<br/>[pending]"]:::pending
 N3["Reviewer checks source and date<br/>[internal]"]:::internal
 N4["Publish only if grade permits<br/>[conditional]"]:::conditional
 N5["Decision, map, register linked<br/>[internal]"]:::internal
 N6["Expiry and revalidation date<br/>[internal]"]:::internal
 N7["Withdraw if evidence fails<br/>[conditional]"]:::conditional
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N5
 N5 --> N6
 N6 -->|"if stale"| N7
 classDef verified fill:#ffffff,stroke:#2e6b4f,stroke-width:2px,color:#222
 classDef proposed fill:#ffffff,stroke:#741634,stroke-width:2px,color:#222
 classDef conditional fill:#ffffff,stroke:#9a7b2d,stroke-width:2px,color:#222
 classDef pending fill:#ffffff,stroke:#666666,stroke-width:2px,color:#222
 classDef unverified fill:#ffffff,stroke:#a33b3b,stroke-width:2px,color:#222
 classDef independent fill:#ffffff,stroke:#345a7a,stroke-width:2px,color:#222
 classDef internal fill:#ffffff,stroke:#4a4a4a,stroke-width:2px,color:#222
```

## Explanatory note

Grades: 1 verified, 2 corroborated, 3 proposed, 4 conditional, 5 unverified, 6 withdrawn. Grades 5-6 not fact.

## Reading rule

Competent authority current written requirements prevail over this map; revise and re-version on conflict.
