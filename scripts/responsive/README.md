# Responsive measurement

Two throwaway-quality scripts that were worth keeping, because the obvious ways of
checking a phone layout both lie.

`--window-size` on headless Chrome is **not** device emulation. A narrow window still
lays out at the desktop viewport and then clips, so screenshots taken that way look
catastrophically broken at 320px and 390px whether or not anything is actually wrong.
Both scripts drive `Emulation.setDeviceMetricsOverride` over CDP instead, which is the
real thing.

Chrome is launched with an isolated `--user-data-dir`. Do not remove that: pointing
headless Chrome at the default profile crashes the browser the person at the keyboard
is using.

```bash
# Serve the site first, then:
PROFILE=/tmp/hsc-chrome node scripts/responsive/measure.mjs http://localhost:3000 390
PROFILE=/tmp/hsc-chrome node scripts/responsive/shot.mjs  http://localhost:3000 390 844 out.png
```

`measure.mjs` reports `scrollWidth - clientWidth` and names the outermost elements that
cause it, ignoring anything inside an `overflow-x: auto|scroll|hidden` ancestor — a wide
table inside a scroller is the design, not a bug. It also lists sub-32px tap targets.

`shot.mjs` takes a device-emulated screenshot at 2x, optionally clicking a selector
first (used to capture the mobile menu open).

Clean up the profile directories afterwards; they are a few MB each.
