// Data sanity checks: they catch the usual mistakes when a new guide is generated.
import { describe, it, expect } from 'vitest'
import { guide } from './config'
import { places } from './places'
import { dishes } from './food'
import { itinerary } from './itinerary'
import { phraseGroups } from './phrases'
import { emergencyContacts } from './emergency'
import { transport } from './transport'

// ~45 km around the city center; day trips (e.g. Sintra from Lisbon) fit inside.
const MAX_DEG = 0.45
const near = (lat: number, lng: number) =>
  Math.abs(lat - guide.coords.lat) < MAX_DEG && Math.abs(lng - guide.coords.lng) < MAX_DEG

describe('guide data', () => {
  it('has a complete config', () => {
    expect(guide.city).toBeTruthy()
    expect(guide.repo).toMatch(/^[a-z0-9-]+$/)
    expect(guide.days).toBeGreaterThan(0)
    expect(guide.heroImage).toMatch(/^https:\/\//)
  })

  it('has one itinerary entry per trip day, numbered in order', () => {
    expect(itinerary.map((d) => d.day)).toEqual(
      Array.from({ length: guide.days }, (_, i) => i + 1),
    )
  })

  it('only links itinerary stops to existing places', () => {
    const ids = new Set(places.map((p) => p.id))
    for (const day of itinerary)
      for (const stop of day.stops)
        if (stop.placeId) expect(ids, `unknown placeId ${stop.placeId}`).toContain(stop.placeId)
  })

  it('uses unique ids', () => {
    for (const list of [places, dishes]) {
      const ids = list.map((x) => x.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('places and food spots are near the city and have https images', () => {
    for (const p of places) {
      expect(near(p.lat, p.lng), `${p.name} is far from ${guide.city}`).toBe(true)
      expect(p.image).toMatch(/^https:\/\//)
    }
    for (const d of dishes) {
      if (d.image) expect(d.image).toMatch(/^https:\/\//)
      if (d.spot)
        expect(near(d.spot.lat, d.spot.lng), `${d.spot.name} is far from ${guide.city}`).toBe(true)
    }
  })

  it('has content in every section', () => {
    expect(places.length).toBeGreaterThanOrEqual(6)
    expect(dishes.length).toBeGreaterThanOrEqual(6)
    expect(transport.length).toBeGreaterThanOrEqual(3)
    expect(phraseGroups.flatMap((g) => g.items).length).toBeGreaterThanOrEqual(10)
    expect(emergencyContacts.some((c) => c.phone === '112')).toBe(true)
  })

  it('has trip dates that match the number of days, when set', () => {
    if (!guide.dates) return
    const { from, to } = guide.dates
    for (const d of [from, to]) {
      expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(d)), `invalid date ${d}`).toBe(false)
    }
    const span = (Date.parse(to) - Date.parse(from)) / 86_400_000 + 1
    expect(span, 'dates must cover exactly guide.days days').toBe(guide.days)
  })

  it('has a complete season section, when set', () => {
    const season = guide.season
    if (!season) return
    expect(season.name).toBeTruthy()
    expect(season.intro).toBeTruthy()
    expect(season.notices.length).toBeGreaterThanOrEqual(1)
    expect(season.events.length).toBeGreaterThanOrEqual(1)
    const ids = season.events.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
    const placeIds = new Set(places.map((p) => p.id))
    for (const e of season.events) {
      expect(e.when, `${e.name} needs "when"`).toBeTruthy()
      if (e.placeId) expect(placeIds, `unknown placeId ${e.placeId}`).toContain(e.placeId)
      if (e.image) expect(e.image).toMatch(/^https:\/\//)
      if (e.lat != null || e.lng != null) {
        expect(e.lat != null && e.lng != null, `${e.name} needs both lat and lng`).toBe(true)
        expect(near(e.lat!, e.lng!), `${e.name} is far from ${guide.city}`).toBe(true)
      }
    }
  })
})
