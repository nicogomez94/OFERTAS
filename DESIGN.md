# Design System Document: Editorial Discovery

## 1. Overview & Creative North Star

### The Creative North Star: "The Urban Curator"
This design system moves away from the "utility-first" clutter of typical coupon apps. Instead, it adopts the persona of **The Urban Curator**. We treat local deals not as cheap commodities, but as curated city experiences. By leveraging high-contrast editorial typography, intentional asymmetry, and a sophisticated "paper-on-glass" layering technique, we transform a simple deals app into a premium digital magazine for the modern urbanite.

**The Design Philosophy:**
*   **Intentional White Space:** We use breath as a luxury. Large margins and generous leading signal quality.
*   **Layered Authority:** We replace harsh borders with tonal depth, creating a tactile UI that feels physically assembled rather than digitally rendered.
*   **Asymmetric Energy:** By occasionally breaking the strict grid—overlapping images over containers or offsetting text—we create a sense of movement and discovery.

---

## 2. Colors & Surface Architecture

The palette is anchored by a deep, authoritative Burgundy and a vibrant, energetic Gold. To achieve a high-end feel, these colors must be used as accents against a sophisticated range of warm neutrals.

### Palette Highlights
*   **Primary (`#570013` / `#800020`):** Used for brand moments and deep "Editorial" backgrounds.
*   **Secondary (`#785900` / `#fdc003`):** Reserved for high-conversion CTAs and "Value" callouts (discounts, badges).
*   **Surface Foundation (`#fdf8f5`):** A warm, off-white "fine paper" base that reduces eye strain and feels more premium than pure white.

### The "No-Line" Rule
**Explicit Instruction:** Prohibit the use of 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts or subtle tonal transitions.
*   *Instead of a border:* Place a `surface_container_lowest` card on a `surface_container_low` background.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
1.  **Base Layer:** `surface` (#fdf8f5)
2.  **Sectioning Layer:** `surface_container_low` (#f8f3f0) for large background blocks.
3.  **Component Layer:** `surface_container_lowest` (#ffffff) for the highest prominence "cards."

### The "Glass & Gradient" Rule
To add soul to the UI, use subtle linear gradients. 
*   **CTA Gradient:** Transition from `primary` (#570013) to `primary_container` (#800020) at a 135-degree angle.
*   **Hero Glass:** Use semi-transparent `surface` colors with a `backdrop-filter: blur(20px)` for floating navigation elements to create an integrated, modern depth.

---

## 3. Typography: The Editorial Voice

We pair **Plus Jakarta Sans** (Display) with **Manrope** (Body). This combination balances the geometric, modern authority of the headlines with the approachable, friendly warmth of the body text.

*   **Display-LG (Plus Jakarta Sans, 3.5rem):** Used for hero deal percentages. High impact, low frequency.
*   **Headline-MD (Plus Jakarta Sans, 1.75rem):** Used for category titles. This is the "voice" of the city.
*   **Title-MD (Manrope, 1.125rem, Semi-Bold):** Used for deal titles. It must feel like a news headline—concise and bold.
*   **Body-LG (Manrope, 1rem):** Used for descriptions. High line-height (1.6) is mandatory to maintain the editorial feel.
*   **Label-MD (Manrope, 0.75rem, All-Caps):** Used for merchant names (e.g., "CARNICERIA EL GAUCHO"). Increased letter-spacing (+0.05em) adds a touch of high-fashion branding.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved through **Tonal Layering**. We do not use traditional structural lines. A card's "lift" is defined by its shift from the background color. 

### Ambient Shadows
Where floating is required (e.g., a "Back to Top" button or a floating Filter bar), use **Ambient Shadows**:
*   **Color:** Hex `#1c1b1a` at 5% opacity.
*   **Blur:** 24px - 40px (Extra-diffused).
*   **Spread:** -4px (Tucked in).
*   *Note:* Shadows should feel like a soft glow, never a "drop shadow."

### The "Ghost Border" Fallback
If accessibility requires a container edge, use a **Ghost Border**: 
*   `outline_variant` (#e0bfbf) at 15% opacity. It should be felt, not seen.

---

## 5. Components

### Deal Cards (The Hero Component)
*   **Structure:** No borders. Use `surface_container_lowest` (#ffffff) for the card body.
*   **Image:** 1:1 or 4:3 aspect ratio with `xl` (1.5rem) rounded corners.
*   **Asymmetry:** The "Discount Badge" (`secondary_container`) should overlap the top-left corner of the image by 12px, breaking the internal container box.
*   **Spacing:** Use 24px (1.5rem) internal padding. No dividers; use 12px of vertical space between the title and the price.

### Category Lists
*   **Layout:** Horizontal scroll with no visible scrollbar. 
*   **Item Styling:** Use `surface_container_high` with `full` roundedness (Pill shape).
*   **State:** Active categories use the `primary` background with `on_primary` text.

### Navigation Header (Desktop)
*   **Style:** Fixed at the top with a Glassmorphism effect (`surface` at 80% opacity + blur).
*   **Search Bar:** Instead of a box, use a `surface_container_highest` pill. It should feel like a recessed "carved" element in the header.
*   **Typography:** All-caps `label-md` for navigation links to maintain the professional, curated tone.

### Buttons
*   **Primary:** `primary` background, `xl` roundedness. Use the "Signature Gradient" (Primary to Primary Container).
*   **Secondary:** Ghost style. No background, `outline_variant` at 20% opacity, with `primary` text.

---

## 6. Do's and Don'ts

### Do
*   **Do** use overlapping elements. Let an image or a badge "spill out" of its container to create a custom, non-templated look.
*   **Do** use "Surface Tonalities" to group information. Use a light beige (`surface_container_low`) background for a "Related Deals" section to separate it from the main feed.
*   **Do** utilize the `xl` (1.5rem) rounding scale for main containers to keep the app feeling "friendly" and modern as requested.

### Don't
*   **Don't** use 1px solid dividers between list items. Use 16px of vertical white space or a subtle background color shift.
*   **Don't** use high-contrast black shadows. They "dirty" the warm burgundy and gold palette.
*   **Don't** crowd the edges. If a component feels tight, add another 8px of padding. In this system, "Premium" is synonymous with "Space."