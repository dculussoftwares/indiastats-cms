'use client'

import React, { useEffect, useRef, useState } from 'react'

/* eslint-disable @typescript-eslint/no-explicit-any */
let L: any = null
if (typeof window !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  L = require('leaflet')
}

/** Becomes true `delay` ms after mount — used to trigger entry animations. */
export function useMounted(delay = 0): boolean {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setMounted(true), delay)
    return () => clearTimeout(id)
  }, [delay])
  return mounted
}

/**
 * Renders GeoJSON with native Leaflet (faster than react-leaflet's GeoJSON for hundreds of
 * features). Must be rendered inside a react-leaflet MapContainer. The layer is rebuilt only
 * when `refreshKey` changes, not when `style`/`onEachFeature` identities change.
 */
export function NativeGeoJSON({
  data,
  style,
  onEachFeature,
  refreshKey,
  interactive = true,
}: {
  data: any
  style: any
  onEachFeature: any
  refreshKey?: string
  interactive?: boolean
}) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const map = require('react-leaflet').useMap()
  const layerRef = useRef<any>(null)

  useEffect(() => {
    if (!map || !L) return
    if (layerRef.current) map.removeLayer(layerRef.current)
    layerRef.current = L.geoJSON(data, { style, onEachFeature, interactive }).addTo(map)
    return () => {
      if (layerRef.current && map) map.removeLayer(layerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, refreshKey])

  return null
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Bottom news ticker that slides through `items` every 5 seconds. */
export function Ticker({ items, label = 'LIVE' }: { items: string[]; label?: string }) {
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState<'enter' | 'show' | 'exit'>('show')

  useEffect(() => {
    const id = setInterval(() => {
      setPhase('exit')
      setTimeout(() => {
        setIdx((i) => (i + 1) % items.length)
        setPhase('enter')
        setTimeout(() => setPhase('show'), 40)
      }, 280)
    }, 5000)
    return () => clearInterval(id)
  }, [items.length])

  const slideStyle: React.CSSProperties = {
    transition: 'transform 0.28s ease, opacity 0.28s ease',
    transform:
      phase === 'enter'
        ? 'translateX(28px)'
        : phase === 'exit'
          ? 'translateX(-28px)'
          : 'translateX(0)',
    opacity: phase === 'show' ? 1 : 0,
  }

  return (
    <div className="flex shrink-0 items-center gap-3 overflow-hidden border-t border-gray-800 bg-gray-950 px-4 py-2.5">
      <span className="flex shrink-0 items-center gap-1.5 rounded bg-red-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-300 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-red-200" />
        </span>
        {label}
      </span>
      <div className="flex-1 overflow-hidden">
        <p className="truncate text-sm font-medium text-gray-200" style={slideStyle}>
          {items[idx]}
        </p>
      </div>
    </div>
  )
}

export function DonutProgress({
  pct,
  color,
  size = 56,
}: {
  pct: number
  color: string
  size?: number
}) {
  const r = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const animated = useMounted(400)
  const dash = animated ? (pct / 100) * circ : 0

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1f2937" strokeWidth={6} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeDasharray={circ}
        strokeDashoffset={circ - dash}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1) 0.4s' }}
      />
    </svg>
  )
}

export function StatusBarRow({
  label,
  count,
  total,
  color,
  delay,
}: {
  label: string
  count: number
  total: number
  color: string
  delay: number
}) {
  const barIn = useMounted(delay)
  return (
    <div className="mb-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs text-gray-500">{label}</span>
        <span className="text-sm font-bold text-white">{count}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-gray-800">
        <div
          className="h-1.5 rounded-full"
          style={{
            width: barIn ? `${(count / total) * 100}%` : '0%',
            backgroundColor: color,
            transition: 'width 1s cubic-bezier(0.4,0,0.2,1) 0.25s',
          }}
        />
      </div>
    </div>
  )
}
