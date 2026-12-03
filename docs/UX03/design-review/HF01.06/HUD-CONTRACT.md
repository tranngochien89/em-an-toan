# HF01.06 — Game HUD contract

The canonical UX03 reducer is the sole navigation/progress authority. The shared header exposes Back, map, journal and adult preview according to model state. Semantic controls are keyboard-focusable, visible focus and 44 CSS px minimum height. At narrow widths navigation wraps; no duplicate shell or progress state. No score, coin, account or timer. Local narration can report voice unavailable without remote service.

`ui.tsx` provides typed React exports; `ActionButton` is used by the real experience. Native controls cover default, hover, focus, pressed, selected and disabled states; existing renderer covers art fallback; CSS supports long labels and reduced motion. Gallery specimens remain review-only and do not grant approval.
