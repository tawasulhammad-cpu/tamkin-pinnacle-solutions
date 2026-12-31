# MAP-007 - Data lifecycle

- Version: 1.0 | Date: 2026-12-31 | Scope: Personal data collection to deletion
- Evidence: REF-001 repository, REF-002 live front page, REF-004 six-chapter overlay. External approvals: none evidenced.
- Independent critical framework. No approval, partnership, authority, demand, funding or legal certainty claimed.
- Files: [Mermaid](MAP-007-data-lifecycle.mmd) | [SVG](MAP-007-data-lifecycle.svg) | [PNG](MAP-007-data-lifecycle.png) | [Atlas PDF](TAMKIN-MAP-atlas.pdf)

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
%% MAP-007 Data lifecycle | v1.0 | 2026-12-31 | Personal data collection to deletion
flowchart TD
 N0["Collect minimum, lawful basis stated<br/>[proposed]"]:::proposed
 N1["Consent or contract and privacy notice<br/>[pending]"]:::pending
 N2["Secure storage, role-based access<br/>[internal]"]:::internal
 N3["Use only for stated purpose<br/>[internal]"]:::internal
 N4["Share only with named authority or provider<br/>[conditional]"]:::conditional
 N5["Retention schedule applied<br/>[internal]"]:::internal
 N6["Access, correction, deletion rights<br/>[conditional]"]:::conditional
 N7["Breach detection and notification<br/>[internal]"]:::internal
 N8["Deletion or anonymisation certified<br/>[internal]"]:::internal
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N5
 N5 --> N6
 N2 -->|"if breach"| N7
 N6 --> N8
 N5 --> N8
 classDef verified fill:#ffffff,stroke:#2e6b4f,stroke-width:2px,color:#222
 classDef proposed fill:#ffffff,stroke:#741634,stroke-width:2px,color:#222
 classDef conditional fill:#ffffff,stroke:#9a7b2d,stroke-width:2px,color:#222
 classDef pending fill:#ffffff,stroke:#666666,stroke-width:2px,color:#222
 classDef unverified fill:#ffffff,stroke:#a33b3b,stroke-width:2px,color:#222
 classDef independent fill:#ffffff,stroke:#345a7a,stroke-width:2px,color:#222
 classDef internal fill:#ffffff,stroke:#4a4a4a,stroke-width:2px,color:#222
```

## Explanatory note

GDPR and KVKK applicability validated per corridor. Founder activity tracking internal, minimised, in privacy notices.

## Reading rule

Competent authority current written requirements prevail over this map; revise and re-version on conflict.
