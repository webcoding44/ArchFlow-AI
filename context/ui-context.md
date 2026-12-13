# UI Context

## Theme

Dark only. No light mode. The visual language is a deep navy technical workspace with layered surfaces, cyan actions, cool neutral text, and restrained violet accents for AI features.

All colors are defined as CSS custom properties in `globals.css` and mapped to Tailwind tokens via `@theme inline`. Components must use these tokens â€” no hardcoded hex values or raw Tailwind color classes like `zinc-*`.

| Role             | CSS Variable           | Hex / Value                |
| ---------------- | ---------------------- | -------------------------- |
| Page background  | `--bg-base`            | `#0b1020`                   |
| Surface          | `--bg-surface`         | `#111a2b`                   |
| Elevated surface | `--bg-elevated`        | `#18253a`                   |
| Subtle surface   | `--bg-subtle`          | `#202f46`                   |
| Default border   | `--border-default`     | `#26364e`                   |
| Subtle border    | `--border-subtle`      | `#344761`                   |
| Primary text     | `--text-primary`       | `#f3f6fc`                   |
| Secondary text   | `--text-secondary`     | `#c0ccdc`                   |
| Muted text       | `--text-muted`         | `#91a2b8`                   |
| Faint text       | `--text-faint`         | `#708198`                   |
| Brand accent     | `--accent-primary`     | `#38bdf8` (sky blue)        |
| Brand dim        | `--accent-primary-dim` | `rgba(56, 189, 248, 0.12)`  |
| AI accent        | `--accent-ai`          | `#7668f5` (violet)          |
| AI text          | `--accent-ai-text`     | `#a69dff`                   |
| Error            | `--state-error`        | `#ff4d4f`                   |
| Success          | `--state-success`      | `#34d399`                   |
| Warning          | `--state-warning`      | `#fbbf24`                   |
Tailwind utility names map to these variables. Use `bg-bg-base`, `bg-bg-surface`, `text-text-primary`, `text-text-muted`, `border-border-default`, `text-accent-primary`, and `bg-accent-primary-dim`.

## Typography

| Role      | Font       | CSS Variable        |
| --------- | ---------- | ------------------- |
| UI text   | Geist Sans | `--font-geist-sans` |
| Code/mono | Geist Mono | `--font-geist-mono` |

Both fonts are loaded via `next/font/google` and applied as CSS variables on the `<html>` element. The base `body` uses Geist Sans with `antialiased`.

## Border Radius

Radius increases with surface depth â€” smaller for inner elements, larger for outer containers.

| Context           | Class         |
| ----------------- | ------------- |
| Inline / small UI | `rounded-xl`  |
| Cards / panels    | `rounded-2xl` |
| Modal / overlay   | `rounded-3xl` |

## Canvas

### Node Color Palette

8 defined color pairs. Each pair specifies a dark node fill and a vivid contrasting text color tuned for readability on the dark canvas. Defined in `types/canvas.ts` as `NODE_COLORS`.

| Node fill | Text color | Character              |
| --------- | ---------- | ---------------------- |
| `#18253A` | `#E6EEF8` | Neutral dark (default) |
| `#102B45` | `#78C8FF` | Blue                   |
| `#2C2345` | `#C3B7FF` | Purple                 |
| `#382A18` | `#FFC978` | Amber                  |
| `#3A2028` | `#FF9CA8` | Red                    |
| `#3B2035` | `#FFA4D4` | Pink                   |
| `#173528` | `#87E4B4` | Green                  |
| `#15343A` | `#73DED8` | Teal                   |

Default node color: `#18253A` with `#E6EEF8` text.

### Edge Style

Smooth-step path with an arrow marker. Default edge color: `#f8fafc`. Stroke width is thin â€” edges are visually secondary to nodes.

### Node Shapes

6 supported shapes, defined in `types/canvas.ts` as `NODE_SHAPES`. Complex shapes (diamond, hexagon, cylinder) are rendered as inline SVGs rather than CSS borders.

- `rectangle` â€” default general-purpose node
- `diamond` â€” decision / gateway
- `circle` â€” event / endpoint
- `pill` â€” service / process
- `cylinder` â€” database / storage
- `hexagon` â€” external system / boundary

### Connection Handles

Small white circular handles, hidden by default, revealed on node hover. Appear at all four sides of a node.

### Canvas Background

React Flow `<Background>` component. Canvas sits on the base background color.

## Component Library

shadcn/ui on top of Tailwind. No custom design system. Components live in `components/ui/`. Use the `shadcn` CLI to add new components rather than writing them from scratch.

## Layout Patterns

- Authentication: responsive branded two-panel composition with a product architecture illustration and centered Clerk form.
- Editor home: project overview hero and responsive project cards, using the existing project creation and sidebar navigation.
- Editor workspace: full-viewport layout â€” floating sidebar overlay on the left, center canvas, slide-over AI sidebar on the right. On compact screens, canvas controls reposition and the AI panel uses a viewport-constrained width.
- Sidebars: floating overlay with dark semi-transparent background and subtle border.
- Modals and dialogs: centered overlay, `rounded-3xl`, dark background with backdrop blur.
- Navbar: top bar with dark background and bottom border.

## Icons

Lucide React. Stroke-based icons only â€” no filled variants. Icon sizes: `h-4 w-4` for inline, `h-5 w-5` for buttons, `h-8 w-8` for feature icons in empty states.
