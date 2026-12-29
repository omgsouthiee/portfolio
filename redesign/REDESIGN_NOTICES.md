# React redesign — library and license notices

The redesign keeps the legacy static portfolio unchanged in `../public`. This app is a
separate React/Vite implementation in `redesign/`.

## Direct integrations

| Repository | Version / source | Use in this app | License |
| --- | --- | --- | --- |
| affectUI | Registry `button` component | `src/components/affectui/Button.tsx` provides the primary and secondary hero actions. | MIT; see `src/components/affectui/LICENSE`. |
| NumberFlow | 0.6.2 | `src/components/NumberFlowNumber.jsx` wraps the NumberFlow custom element for the four derived portfolio statistics. | MIT; see `licenses/number-flow-LICENSE.md`. |
| Magic UI | Registry `marquee` component | `src/components/magicui/Marquee.tsx` provides the discipline ticker. The arbitrary gap syntax was adapted for the local Tailwind 3 setup. | MIT; see `src/components/magicui/LICENSE.md`. |
| Liquid Glass React | 1.1.1 | The hero profile surface uses the package's `LiquidGlass` component with monochrome settings. | MIT; see `licenses/liquid-glass-react-LICENSE`. |
| dnd-kit | core 6.3.1, sortable 10.0.0, utilities 3.2.2 | `src/components/ProjectBoard.jsx` provides pointer/touch project-card sorting. The order is saved in local storage; arrow keys provide an additional accessible reorder path. | MIT; see `licenses/dnd-kit-core-LICENSE` and `licenses/dnd-kit-sortable-LICENSE`. |
| bezier-easing | 3.2.0 | `src/motion.js` constructs the shared `out`, `inOut`, and `hover` easing functions. | MIT; see `licenses/bezier-easing-LICENSE`. |
| Motion | 15.0.3 | Route transitions, hero entrances, card reveals, modal transitions, skill bars, and animated disclosures use `motion/react`. | MIT; see `licenses/motion-LICENSE.md`. |

## Original alternatives

The following repositories were reviewed, but their source components are **not copied**
into this app:

- **React Bits** — `ParticleField` and `OrbitMark` are original canvas/SVG compositions
  inspired by motion-oriented orbital and particle interfaces.
- **Animate UI** — `MotionDisclosure` is an original accessible disclosure built with
  Motion and `AnimatePresence`, inspired by animated-primitive patterns.

This follows the approved approach of using original alternatives for repositories with
Commons Clause restrictions rather than redistributing their components.

## Data and content

`src/data.js` is generated from the portfolio's existing `public/config.json` and
`public/assets/js/data/*.js` files. It contains the existing profile, project, research,
skills, and scholarship content. The scholarship inventory continues to label its example
entry as illustrative and unverified.
