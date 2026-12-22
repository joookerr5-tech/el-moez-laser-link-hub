# Project memory

## Product intent & audience

- Mobile-first personal/brand landing page (Vite + React), primarily for phone visitors.
- Audience is Arabic-speaking; interface text and platform names are in Arabic.
- Includes a cash/payment number card with copy-to-clipboard functionality and confirmation feedback.

## Brand personality & voice

- Luxury, polished feel ("فاخر"); golden accent styling conveys premium branding.
- Official logo is a fixed brand asset — adjust sizing/display only, never replace it.

## Visual design & UX direction

- Gold dotted subtle background pattern for a premium look.
- RTL Arabic layout; ensure Arabic text and icons align naturally (watch RTL direction inside action buttons).
- Large touch-friendly cards and buttons sized for mobile tapping.
- Prevent horizontal scroll/overflow and element clipping on small screens.
- Social/contact links rendered in a specific approved Arabic ordering — preserve order when editing.
- Copy interaction should show a confirmation message after copying.

## Decisions, constraints & rationale

- Removed an outdated tag referencing an entity unrelated to the brand; avoid re-adding it.
- Project builds successfully; TypeScript checks pass. Pre-existing warnings remain in ready-made third-party components — considered non-impacting, leave as-is.
- Fixes target mobile attractiveness without altering brand identity elements.

## Open questions & assumptions

- Assumed the luxury reference style (from a provided image) is the desired final look; confirm if further polish iterations are wanted.
- Exact purpose of the cash number (personal wallet vs. business payments) not clarified.