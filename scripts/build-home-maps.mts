/**
 * Turns the constituency GeoJSON files into small SVG paths for the home page map.
 * Run after changing a file in public/geojson: pnpm exec tsx scripts/build-home-maps.mts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { getAllStates } from '../src/config/states/index'

type Ring = [number, number][]

const WIDTH = 1000
const TOLERANCE = 0.8 // in map units (1/1000 of the map width)

// Douglas-Peucker line simplification
function simplify(points: Ring, tolerance: number): Ring {
  if (points.length < 3) return points
  const [ax, ay] = points[0]
  const [bx, by] = points[points.length - 1]
  const length = Math.hypot(bx - ax, by - ay)
  let index = 0
  let max = 0
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i]
    const distance = length
      ? Math.abs((by - ay) * px - (bx - ax) * py + bx * ay - by * ax) / length
      : Math.hypot(px - ax, py - ay)
    if (distance > max) {
      max = distance
      index = i
    }
  }
  if (max <= tolerance) return [points[0], points[points.length - 1]]
  return [
    ...simplify(points.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplify(points.slice(index), tolerance),
  ]
}

const mercatorY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))

mkdirSync('public/maps', { recursive: true })

for (const state of getAllStates()) {
  const geo = JSON.parse(readFileSync(`public${state.mapGeoJson}`, 'utf-8'))
  const seats = geo.features.map((f: any) => ({
    no: Number(f.properties.ac),
    polygons: (f.geometry.type === 'Polygon'
      ? [f.geometry.coordinates]
      : f.geometry.coordinates) as Ring[][],
  }))

  const all: Ring = seats.flatMap((s: any) => s.polygons.flat(2))
  const xs = all.map(([lon]) => (lon * Math.PI) / 180)
  const ys = all.map(([, lat]) => mercatorY(lat))
  const minX = xs.reduce((a, b) => Math.min(a, b))
  const maxX = xs.reduce((a, b) => Math.max(a, b))
  const minY = ys.reduce((a, b) => Math.min(a, b))
  const maxY = ys.reduce((a, b) => Math.max(a, b))
  const scale = WIDTH / (maxX - minX)
  const height = Math.ceil((maxY - minY) * scale)
  const project = ([lon, lat]: [number, number]): [number, number] => [
    ((lon * Math.PI) / 180 - minX) * scale,
    (maxY - mercatorY(lat)) * scale,
  ]

  const paths: Record<number, string> = {}
  for (const seat of seats) {
    let d = ''
    for (const ring of seat.polygons.flat(1) as Ring[]) {
      const points = ring.map(project)
      // A closed ring starts and ends on the same point, so simplify it in two halves
      const half = Math.floor(points.length / 2)
      const line = [
        ...simplify(points.slice(0, half + 1), TOLERANCE).slice(0, -1),
        ...simplify(points.slice(half), TOLERANCE),
      ]
      if (line.length < 4) continue
      d += `M${line
        .slice(0, -1)
        .map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`)
        .join('L')}Z`
    }
    paths[seat.no] = (paths[seat.no] ?? '') + d
  }

  const out = JSON.stringify({ width: WIDTH, height, paths })
  writeFileSync(`public/maps/${state.slug}.json`, out)
  console.log(state.slug, Object.keys(paths).length, 'seats', (out.length / 1024).toFixed(0), 'KB')
}
