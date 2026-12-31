# MAP-002 - Visa journey exceptions and refunds

- Version: 1.0 | Date: 2026-12-31 | Scope: Generic journey; corridor rules prevail
- Evidence: REF-001 repository, REF-002 live front page, REF-004 six-chapter overlay. External approvals: none evidenced.
- Independent critical framework. No approval, partnership, authority, demand, funding or legal certainty claimed.
- Files: [Mermaid](MAP-002-visa-journey-exceptions-and-refunds.mmd) | [SVG](MAP-002-visa-journey-exceptions-and-refunds.svg) | [PNG](MAP-002-visa-journey-exceptions-and-refunds.png) | [Atlas PDF](TAMKIN-MAP-atlas.pdf)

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
%% MAP-002 Visa journey exceptions and refunds | v1.0 | 2026-12-31 | Generic journey; corridor rules prevail
flowchart TD
 N0["Enquiry and eligibility screen<br/>[proposed]"]:::proposed
 N1["Corridor and document checklist<br/>[conditional]"]:::conditional
 N2["Fee quote: TAMKIN vs third-party fees<br/>[proposed]"]:::proposed
 N3["Client instruction and consent<br/>[pending]"]:::pending
 N4["Preparation and quality check<br/>[internal]"]:::internal
 N5["Submission to deciding authority<br/>[independent]"]:::independent
 N6["Decision (authority only)<br/>[independent]"]:::independent
 N7["Exception: refusal, delay, extra evidence<br/>[conditional]"]:::conditional
 N8["Refund review per contract and consumer law<br/>[conditional]"]:::conditional
 N9["Closure, records and complaint route<br/>[internal]"]:::internal
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N5
 N5 --> N6
 N6 -->|"if adverse"| N7
 N7 --> N8
 N8 --> N9
 N6 -->|"if granted"| N9
 classDef verified fill:#ffffff,stroke:#2e6b4f,stroke-width:2px,color:#222
 classDef proposed fill:#ffffff,stroke:#741634,stroke-width:2px,color:#222
 classDef conditional fill:#ffffff,stroke:#9a7b2d,stroke-width:2px,color:#222
 classDef pending fill:#ffffff,stroke:#666666,stroke-width:2px,color:#222
 classDef unverified fill:#ffffff,stroke:#a33b3b,stroke-width:2px,color:#222
 classDef independent fill:#ffffff,stroke:#345a7a,stroke-width:2px,color:#222
 classDef internal fill:#ffffff,stroke:#4a4a4a,stroke-width:2px,color:#222
```

## Explanatory note

Never promise a visa outcome. Refunds distinguish service fees, disbursements and non-refundable third-party fees.

## Reading rule

Competent authority current written requirements prevail over this map; revise and re-version on conflict.
