# Visual enhancement - Contemporary Institutional Elegance

Enhancement, not redesign. Baseline recoverable at commit aef9a15 and prior six-chapter design.

## Tokens

Primary gold #B9975B, RGB 185 151 91. Tonal range dark #8C7340, soft #D6C29A, pale #EFE6D2. Burgundy #741634, deep #541024. Greys #2B2B2B, #5F5F5F, #E4E1DC. Silver satin #C9CCD1 to #EEF0F2, subtle gradient and grain via repeating-linear-gradient at low opacity, no chrome effect. Gold is flat digital colour only, never physical, metallic, textured, bright yellow or excessive gradient.

Visible proportion guide: grey and white 55-65 percent, burgundy 20-25 percent, gold 8-12 percent.

## Application

Gold: navigation indicators, heading rules, dividers, icons, borders, diagram emphasis nodes, document and dashboard accents, button accents, status markers. Silver brushed satin: side tabs and panels. Diagram language: silver connectors, burgundy primary nodes, gold emphasis. Typography Georgia display, system sans body; 8px spacing scale; hierarchy preserved. States hover, active, selected, disabled, focus-visible, loading. Tables and document library use burgundy header, gold rule, grey zebra rows.

## QA change report

Contrast: burgundy on white and white on burgundy pass for large and normal text; gold used for accents and large markers, not small body text. Keyboard focus outline gold-dark 3px offset. Touch targets minimum 44px in framework controls. Responsive single column under 640px, no horizontal overflow intended. Performance: CSS only, no new assets or network calls. Security and access boundaries unchanged. Recover by reverting visual commit.
