import React from 'react'

/**
 * Payload ships its own logo on the login screen and its own icon in the nav sidebar.
 * Both are replaced here with the mill's mark so nobody signing in sees someone else's
 * branding.
 *
 * The artwork is inlined rather than pointed at `/logo.svg` because the admin panel is
 * dark: the weft threads have to invert with the theme, which only works when they can
 * inherit `currentColor`. The gold warp (#a9701a) sits at roughly 3.1:1 against
 * Payload's near-black background, so it is lifted there.
 */

const brandCSS = `
  .mill-graphic__warp { fill: #a9701a; }
  [data-theme='dark'] .mill-graphic__warp { fill: #d9a445; }
`

/** The same weave as `MillMark`, drawn at the same 48-unit grid. */
const Mark: React.FC = () => (
  <g>
    <rect fill="currentColor" x="1" y="4" width="46" height="10" rx="2" />
    <rect fill="currentColor" x="1" y="19" width="46" height="10" rx="2" />
    <rect fill="currentColor" x="1" y="34" width="46" height="10" rx="2" />
    <rect className="mill-graphic__warp" x="4" y="1" width="10" height="46" rx="2" />
    <rect className="mill-graphic__warp" x="19" y="1" width="10" height="46" rx="2" />
    <rect className="mill-graphic__warp" x="34" y="1" width="10" height="46" rx="2" />
    <rect fill="currentColor" x="4" y="4" width="10" height="10" />
    <rect fill="currentColor" x="34" y="4" width="10" height="10" />
    <rect fill="currentColor" x="19" y="19" width="10" height="10" />
    <rect fill="currentColor" x="4" y="34" width="10" height="10" />
    <rect fill="currentColor" x="34" y="34" width="10" height="10" />
  </g>
)

export const Logo: React.FC = () => (
  <svg
    aria-label="Hazrat Shah Chandrapuri Jute Mills"
    className="graphic-logo"
    role="img"
    style={{ height: 'auto', maxWidth: '26rem', width: '100%' }}
    viewBox="0 0 520 64"
    xmlns="http://www.w3.org/2000/svg"
  >
    <style>{brandCSS}</style>
    <g transform="translate(4, 8)">
      <Mark />
    </g>
    <text
      fill="currentColor"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="24"
      fontWeight="700"
      letterSpacing="1.4"
      transform="translate(68, 30)"
    >
      HAZRAT SHAH CHANDRAPURI
    </text>
    <text
      fill="currentColor"
      fillOpacity="0.72"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="15"
      fontWeight="600"
      letterSpacing="3.6"
      transform="translate(69, 52)"
    >
      JUTE MILLS LTD. · KHULNA
    </text>
  </svg>
)

/** The mark alone, padded to sit centred in Payload's square nav slot. */
export const Icon: React.FC = () => (
  <svg
    aria-label="Hazrat Shah Chandrapuri Jute Mills"
    className="graphic-icon"
    height="100%"
    role="img"
    viewBox="-4 -4 56 56"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
  >
    <style>{brandCSS}</style>
    <Mark />
  </svg>
)
