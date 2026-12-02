# design-system-first

Build the design system before screens: tokens (colours, spacing, radii), then
text styles, then components, then screens made from them. A screen never
uses a raw value or a one-off element where a token or component exists or
should exist; add it to the system first.

**Why:** a screen built on the system stays consistent and can be changed in
one place; one-offs drift and have to be hunted down later.

**Example:**

- Bad: a button drawn on the Orders screen with a hard-coded `#2E7D32` fill.
- Good: a `Button` component using the `color/primary` token, placed on the screen.
