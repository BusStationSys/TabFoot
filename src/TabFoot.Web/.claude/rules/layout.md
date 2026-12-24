# Layout and visual style

**Status: approved on 2026-12-24.** Angular 22, CoreUI template and sidebar menu.
**Palette: A, provisional.** Sponsors will vote on A, B or C (`docs/paletas.md`). Use A
until the user reports the result, and keep every color in a variable. Implement it by customizing the CoreUI theme, not by replacing its
components. How screens behave is in `screens.md`. The menu and the page frame exist
only in `src/app/layout/`.

## Shell

- Base: the CoreUI admin template, with its sidebar component. Do not copy its demo
  pages.
- Desktop: fixed sidebar of 232px on the left, content on the right. No top header.
  The signed-in user and "Sair" are at the bottom of the sidebar.
- Below 768px: the sidebar becomes a CoreUI offcanvas, opened from a top bar with the
  logo and a menu button.
- Menu order: Painel, Competições, Partidas, Relatórios. Then the group "Cadastros":
  Times, Técnicos, Locais. Show only items whose feature already exists.
- Page order: back link (when there is one), title with its actions on the right, then
  the content in white panels.

## Tokens

Define the values only in `src/styles.scss`, as the Sass variables that CoreUI reads
(`$primary`, `$danger` and the others) and as CSS variables for the rest. Components
use the variables, never the values. A color change must need only this file.

| Token | Value | Use |
|---|---|---|
| Sidebar | `#0f4d2e` | Sidebar background |
| Sidebar border | `#0f4d2e` | Line between sidebar and content |
| Sidebar text | `#dcefe3` | Menu items |
| Sidebar group label | `#a9d1b8` | "Cadastros" |
| Sidebar active | `#1b6b43` | Current menu item |
| Sidebar active text | `#ffffff` | Text of the current menu item |
| Logo text | `#ffffff` | "TabFoot" in the sidebar |
| Score plate | `#0f4d2e` | Behind final scores, with white text |
| Primary | `#15803d` | Main button, links, active tab |
| Done | `#15803d` | Finished rounds |
| Highlight | `#ea6a12` | Current round, focus ring, logo |
| Danger | `#b42318` | Delete, field errors |
| Background | `#f3f6f3` | Page |
| Panel | `#ffffff` | Panels |
| Panel border | `#d5ddd6` | Border of panels |
| Text | `#14211b` | Main text |
| Muted text | `#4d5b53` | Labels and support text |
| Field border | `#8fa196` | Inputs, secondary buttons |

- Keep one variable for each token, even when two have the same value today. The palette
  may change to B or C, in `docs/paletas.md`, where they differ.
- Orange means "happening now". Never use it on buttons or for text: it has low contrast
  on white and looks like the delete red.
- Font: Barlow for text, Barlow Condensed 700 for page titles and scores only. Host
  the files in the project instead of loading them from Google.
- Base size 16px, never below 14px. Page title 36px, panel title 20px.
- Spacing in multiples of 4px. Radius 8px on panels and 6px on controls. No shadows on
  panels.
- Buttons and inputs are at least 48px high. Icon buttons are at least 44px.
- One primary button per page area.

## Page patterns

- **Dashboard**: about the competition in progress, not general counters. Current round
  with its matches first, then standings and the last results. The main action is
  "Lançar resultados".
- **Matches**: one card per match, with a minus and a plus button for each team. It must
  work with one hand on a phone. A finished match hides the buttons and offers
  "Corrigir resultado".
- **Standings**: columns Pos., Time, P, J, V, E, D, GP, GC, SG, with a legend below.
  Keep the order the API returns. Never recalculate it in the browser.
- **Reports**: options on the left, preview on the right. When printing, show only the
  report, in black on white, on A4.
- **Team mark**: a disc with rings in the team's color, like a button. If the API has no
  color, use the primary color for every team.
