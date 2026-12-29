# Animation library review

The portfolio is plain HTML, CSS, and vanilla JavaScript with locally vendored browser
assets. The review therefore favors libraries with a real JavaScript/browser API over
React-only component collections.

| Library | Core usage reviewed | Fit for this portfolio |
| --- | --- | --- |
| [affectUI](https://github.com/flohoeller/affectui) | React 19/TSX components installed through shadcn; agent-oriented UI and motion components. | Not selected directly: it requires a React/TSX component workflow. |
| [NumberFlow](https://github.com/barvian/number-flow) | Vanilla custom element: import `number-flow`, call `update(value)`, and configure `transformTiming`, `spinTiming`, `opacityTiming`, and `respectMotionPreference`. | **Selected** for the real portfolio statistics. |
| [Magic UI](https://github.com/magicuidesign/magicui) | Copy-paste animated React/Tailwind components and effects. | Not selected directly: it is designed for React/Tailwind apps rather than this static site. |
| [Liquid Glass React](https://github.com/rdev/liquid-glass-react) | React component with displacement, blur, aberration, and elasticity props. | Not selected: React-only and not needed for the monochrome portfolio art direction. |
| [dnd-kit](https://github.com/clauderic/dnd-kit) | Vanilla `@dnd-kit/dom` usage with `DragDropManager`, `Draggable`, and `Droppable`. | Reviewed but not selected: the portfolio does not need drag-and-drop, and it could interfere with card and modal interactions. |
| [bezier-easing](https://github.com/gre/bezier-easing) | `BezierEasing(x1, y1, x2, y2)` returns a reusable cubic-bezier easing function. | **Selected** for the shared custom Motion curves. |
| [Motion](https://github.com/motiondivision/motion) | JavaScript `animate()`, `inView()`, and `stagger()` APIs, with tweens, springs, and scroll-triggered animations. | **Selected** for site-wide entrances, scroll reveals, and small interactions. |
| [React Bits](https://github.com/DavidHDev/react-bits) | React/Next.js animated components installed through shadcn or jsrepo. | Not selected directly: it targets React/Next.js and has an additional license restriction to review. |
| [Animate UI](https://github.com/imskyleen/animate-ui) | React/TypeScript/Tailwind/Motion components distributed through shadcn. | Not selected directly: it requires the React component ecosystem. |

## Implementation

- **Motion 15.0.3:** local browser build for page entrances, staggered scroll reveals,
  navigation/filter interactions, and project-modal entrances.
- **NumberFlow 0.6.2:** local standalone ES module for the four real statistics. Final
  values remain in the light DOM and are labelled for accessibility.
- **bezier-easing 3.2.0:** local browser build for the shared easing functions.

The tuned curves are `out: [0.22, 1, 0.36, 1]`, `inOut: [0.65, 0, 0.35, 1]`, and
`hover: [0.2, 0.8, 0.2, 1]`. Motion reveals use a 0.72 second duration with a 0.06 second
stagger; page entrances use 0.45 seconds and modal entrances use 0.32 seconds. NumberFlow
uses 620 ms transform/spin timing and 280 ms opacity timing.

The existing GSAP hero, cursor, tilt, Lenis scrolling, and custom particle system remain
in place. Reduced-motion mode keeps content visible, leaves the particle fields static,
and disables NumberFlow animation.
