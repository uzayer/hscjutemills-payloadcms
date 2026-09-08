import React from 'react'

import { cn } from '@/utilities/ui'

/**
 * The mill's mark: three weft picks crossed over three warp ends, with the crossings
 * drawn where the weft floats over. Taken from `reference/index.html`.
 *
 * Rendered inline rather than as a `<symbol>` reference so it works in the admin panel,
 * in link previews, and anywhere the sprite is not on the page.
 */
export const MillMark: React.FC<{ className?: string; title?: string }> = ({
  className,
  title = 'Hazrat Shah Chandrapuri Jute Mills',
}) => (
  <svg
    className={cn('size-9 shrink-0', className)}
    role="img"
    aria-label={title}
    viewBox="0 0 48 48"
  >
    {/* weft (horizontal picks) */}
    <rect fill="currentColor" x="1" y="4" width="46" height="10" rx="2" />
    <rect fill="currentColor" x="1" y="19" width="46" height="10" rx="2" />
    <rect fill="currentColor" x="1" y="34" width="46" height="10" rx="2" />
    {/* warp (vertical ends) laid over */}
    <rect fill="var(--fibre)" x="4" y="1" width="10" height="46" rx="2" />
    <rect fill="var(--fibre)" x="19" y="1" width="10" height="46" rx="2" />
    <rect fill="var(--fibre)" x="34" y="1" width="10" height="46" rx="2" />
    {/* crossings where the weft floats over the warp */}
    <rect fill="currentColor" x="4" y="4" width="10" height="10" />
    <rect fill="currentColor" x="34" y="4" width="10" height="10" />
    <rect fill="currentColor" x="19" y="19" width="10" height="10" />
    <rect fill="currentColor" x="4" y="34" width="10" height="10" />
    <rect fill="currentColor" x="34" y="34" width="10" height="10" />
  </svg>
)
