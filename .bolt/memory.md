# Project memory

## Product intent & audience

- Mobile-first personal/brand landing page (Vite + React), primarily for phone visitors.
- Audience is Arabic-speaking; interface text and platform names are in Arabic.
- Includes a cash/payment number card with copy-to-clipboard functionality and confirmation feedback.
- Key goal: compact single-page layout with no internal navigation or scrolling friction.

## Brand personality & voice

- Luxury, polished feel ("فاخر"); golden accent styling conveys premium branding.
- Official logo is a fixed brand asset — adjust sizing/display only, never replace it.

## Visual design & UX direction

- Gold dotted subtle background pattern for a premium look.
- RTL Arabic layout; ensure Arabic text and icons align naturally (watch RTL direction inside action buttons).
- Social/contact links displayed as a 2×2 grid on mobile (two per row) in square-ish compact cards, to save vertical space — user-requested layout; preserve it in future edits.
- Compact card sizing: smaller icons/text inside contact cards while keeping platform names legible and tap targets adequate.
- Social/contact links rendered in a specific approved Arabic ordering — preserve order when mapping into the grid.
- Prevent horizontal scroll/overflow and element clipping on small screens; allow natural scrolling only on very short screens.
- Copy interaction should show a confirmation message after copying.

## Decisions, constraints & rationale

- Removed an outdated tag referencing an entity unrelated to the brand; avoid re-adding it.
- Project builds successfully; TypeScript checks pass. Pre-existing warnings (including a hydration warning) in ready-made third-party components are non-impacting — leave as-is.
- Layout changes target mobile compactness without altering brand identity elements.

## Open questions & assumptions

- Assumed the luxury reference style (from a provided image) is the desired final look; confirm if further polish iterations are wanted.
- Exact purpose of the cash number (personal wallet vs. business payments) not clarified.