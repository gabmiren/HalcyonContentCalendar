# Halcyon reel cover kit (style approved 30 Nov 2026)

BEM-inspired cover style, recoloured to Halcyon. One HTML page draws every cover; `?n=<id>` picks the cover, `&guide=1` adds the red 1080x1440 grid-crop box.

## Layout (1080x1920)
- Kicker: Poppins 600, 44 px, caps, one word in cyan via `[brackets]`, from y ~300.
- Optional small line: Poppins 800, 96 px (e.g. "THE MARKET IS GOING", "THIS WEEK'S").
- Big headline: Poppins 900, up to 210 px, auto-fit to 940 px, 1 to 3 words, ending in a cyan "." (or "?" / "!").
- Optional grey sub-line: 600, 42 px, #AFAFAF.
- Subject below (y ~650 to 1540): a scene from the reel itself (plate) or a drawn object, with cyan glow.
- Small logo_word (210 px) at y 1560. Everything key inside y 240 to 1680.
- Dark ground #03070a, top/bottom dark gradients, vignette under the text, light grain.

## Reel scene as the subject (preferred for narrated reels)
1. Render a frame of the reel's intro scene with its headline hidden (`page.html?plate=1` in the reel folder; add one if missing). Snapshot after every element has animated in.
2. Recolour to Halcyon: navy -> dark teal-black, red -> cyan or grey, cards dark with cyan outlines, cyan glow on the key board. Either recolour the SVG (see `halcyonize()` in the weekly reel) or use the `teal` filter here and redraw the hero board in pure #00FBF4 on top.
3. Add the plate to `PLATE` in page.html with its y offset, add a `T[n]` headline, render with `node shot2.js <n>`.

Examples: n=8 weekly movers (planner), n=9 the market is going 23 hours, n=2 to 6 drawn subjects.
