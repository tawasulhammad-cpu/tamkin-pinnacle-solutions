# MAP-008 - Financial flows and fee separation

- Version: 1.0 | Date: 2026-12-31 | Scope: Client money never mixed
- Evidence: REF-001 repository, REF-002 live front page, REF-004 six-chapter overlay. External approvals: none evidenced.
- Independent critical framework. No approval, partnership, authority, demand, funding or legal certainty claimed.
- Files: [Mermaid](MAP-008-financial-flows-and-fee-separation.mmd) | [SVG](MAP-008-financial-flows-and-fee-separation.svg) | [PNG](MAP-008-financial-flows-and-fee-separation.png) | [Atlas PDF](TAMKIN-MAP-atlas.pdf)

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
%% MAP-008 Financial flows and fee separation | v1.0 | 2026-12-31 | Client money never mixed
flowchart TD
 N0["Client pays TAMKIN service fee<br/>[proposed]"]:::proposed
 N1["Client pays third-party fee separately<br/>[conditional]"]:::conditional
 N2["Operating account (TAMKIN fees only)<br/>[internal]"]:::internal
 N3["Client and disbursement ledger<br/>[internal]"]:::internal
 N4["Authority, university or provider paid<br/>[independent]"]:::independent
 N5["Refund to original payer where due<br/>[conditional]"]:::conditional
 N6["Reconciliation and audit trail<br/>[internal]"]:::internal
 N7["No client-funds holding without legal basis<br/>[internal]"]:::internal
 N0 --> N2
 N1 --> N3
 N3 --> N4
 N3 -->|"if refund"| N5
 N2 --> N6
 N3 --> N6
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

Holding client money is a legal gate; until cleared clients pay third parties directly where possible.

## Reading rule

Competent authority current written requirements prevail over this map; revise and re-version on conflict.
