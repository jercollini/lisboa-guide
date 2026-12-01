import { useEffect, useState } from 'react'
import { guide } from '../guide/config'
import { places } from '../guide/places'
import { itinerary } from '../guide/itinerary'
import type { Design, SeasonEvent } from '../types'

export const DESIGNS: Design[] = ['app', 'revista', 'ruta']

// The guide's own design, or ?design=<id> to preview another one.
export function resolveDesign(search = typeof location === 'undefined' ? '' : location.search): Design {
  const asked = new URLSearchParams(search).get('design')
  if (asked && (DESIGNS as string[]).includes(asked)) return asked as Design
  return guide.design ?? 'app'
}

// Fonts per design, loaded only when that design is in use.
export const DESIGN_FONTS: Partial<Record<Design, string>> = {
  revista:
    'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,400&family=Instrument+Sans:wght@400;500;600&display=swap',
  ruta: 'https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;800&family=Inter:wght@400;500;600;700&display=swap',
}

export const mapsUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`

export const placeById = new Map(places.map((p) => [p.id, p]))

/** First place photo of each day, used as the day's picture. */
export const dayImage = (day: number) => {
  const stop = itinerary.find((d) => d.day === day)?.stops.find((s) => s.placeId && placeById.has(s.placeId))
  return stop ? placeById.get(stop.placeId!)!.image : guide.heroImage
}

export const pad = (n: number) => String(n).padStart(2, '0')

/** Current time in the guide's city, refreshed every 30 s. */
export function useLocalTime() {
  const format = () =>
    new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: guide.timezone }).format(new Date())
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30_000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return time
}

export interface Section {
  to: string
  label: string
  short: string
  icon: string
}

const BASE_SECTIONS: Section[] = [
  { to: '/plan', label: 'Plan día a día', short: 'Plan', icon: 'calendar' },
  { to: '/lugares', label: 'Lugares imprescindibles', short: 'Lugares', icon: 'places' },
  { to: '/comida', label: 'Comida típica', short: 'Comer', icon: 'food' },
  { to: '/transporte', label: 'Cómo moverse', short: 'Moverse', icon: 'transport' },
  { to: '/frases', label: 'Frases útiles', short: 'Frases', icon: 'phrases' },
  { to: '/mapa', label: 'Mapa', short: 'Mapa', icon: 'map' },
  { to: '/emergencias', label: 'Emergencias', short: 'SOS', icon: 'sos' },
]

/** Sections of the guide; the season one, if any, goes right after the plan. */
export const sectionsFor = (seasonName?: string): Section[] =>
  seasonName
    ? [BASE_SECTIONS[0], { to: '/temporada', label: seasonName, short: 'Temporada', icon: 'star' }, ...BASE_SECTIONS.slice(1)]
    : BASE_SECTIONS

export const SECTIONS = sectionsFor(guide.season?.name)

export const titleFor = (path: string) => SECTIONS.find((s) => s.to === path)?.label

/** Scroll to the top on route change, or to the #anchor in ?go=<id>. */
export function useScrollOnRoute(pathname: string, search: string) {
  useEffect(() => {
    const id = new URLSearchParams(search).get('go')
    const el = id ? document.getElementById(id) : null
    if (el) el.scrollIntoView({ block: 'start' })
    else window.scrollTo(0, 0)
  }, [pathname, search])
}

// ---- Trip dates and season ----

const parseDay = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}
const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('es-ES', { ...opts, timeZone: 'UTC' })
const dayMonth = fmt({ day: 'numeric', month: 'short' })
const weekdayDayMonth = fmt({ weekday: 'short', day: 'numeric', month: 'short' })
const clean = (s: string) => s.replace(/\./g, '').replace(',', '')

/** Days between two YYYY-MM-DD dates, both included. */
export const spanDays = (from: string, to: string) =>
  Math.round((parseDay(to).getTime() - parseDay(from).getTime()) / 86_400_000) + 1

/** "29 dic – 2 ene", or undefined when the guide has no dates. */
export const tripRange = (dates = guide.dates) =>
  dates && `${clean(dayMonth.format(parseDay(dates.from)))} – ${clean(dayMonth.format(parseDay(dates.to)))}`

/** "lun 29 dic" for itinerary day n (1-based), or undefined without dates. */
export const dayDate = (n: number, dates = guide.dates) => {
  if (!dates) return undefined
  const d = parseDay(dates.from)
  d.setUTCDate(d.getUTCDate() + n - 1)
  return clean(weekdayDayMonth.format(d))
}

/** Photo and location of a season event: its own, or its place's. */
export const eventImage = (e: SeasonEvent) => e.image ?? (e.placeId ? placeById.get(e.placeId)?.image : undefined)
export const eventSpot = (e: SeasonEvent) => {
  const p = e.placeId ? placeById.get(e.placeId) : undefined
  if (p) return { lat: p.lat, lng: p.lng, name: p.name }
  return e.lat != null && e.lng != null ? { lat: e.lat, lng: e.lng, name: undefined } : undefined
}
