'use client'

import { useState } from 'react'

interface PartyLogoProps {
  party: string
  /** Width in px — height is auto (75% of width to match natural logo ratio) */
  size?: number
  className?: string
}

/**
 * Renders a party logo from /images/{party}.png.
 * If the image is missing, shows the party code in a small badge instead.
 */
export function PartyLogo({ party, size = 20, className }: PartyLogoProps) {
  const [failed, setFailed] = useState(false)
  const height = Math.round(size * 0.75)

  if (failed) {
    return (
      <span
        title={party}
        className={className}
        style={{
          width: size,
          height,
          flexShrink: 0,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          borderRadius: 2,
          background: '#f3f4f6',
          color: '#6b7280',
          fontSize: Math.max(5, Math.round(height * 0.4)),
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        {party.slice(0, 4)}
      </span>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${party}.png`}
      alt=""
      style={{ width: size, height, objectFit: 'contain', flexShrink: 0 }}
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
