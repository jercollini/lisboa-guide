// The kit's sample guide has no season, so these tests add one to the config.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { GuideConfig } from '../types'

vi.mock('../guide/config', async (importOriginal) => {
  const { guide } = await importOriginal<{ guide: GuideConfig }>()
  const { places } = await import('../guide/places')
  return {
    guide: {
      ...guide,
      days: 4,
      dates: { from: '2026-12-29', to: '2027-01-01' },
      season: {
        name: 'Navidad y Fin de Año',
        intro: 'Lo que cambia en estas fechas.',
        notices: [{ title: 'Festivos', body: 'El 1 de enero cierran muchos museos.' }],
        events: [
          { id: 'mercado', name: 'Mercado navideño', when: 'Hasta el 26 de diciembre', kind: 'Mercado', description: 'Puestos y luces.', placeId: places[0].id },
          { id: 'nochevieja', name: 'Nochevieja en la plaza', when: '31 de diciembre, medianoche', kind: 'Evento', description: 'Fuegos artificiales.', tip: 'Llegad pronto.', lat: guide.coords.lat, lng: guide.coords.lng },
        ],
      },
    } satisfies GuideConfig,
  }
})
vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  TileLayer: () => null,
  Marker: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Popup: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))
vi.mock('leaflet', () => ({ default: { divIcon: () => ({}), latLngBounds: () => ({}) } }))

import App from '../App'
import { dayDate, sectionsFor, spanDays, tripRange } from './shared'
import type { Design } from '../types'

const renderAt = (design: Design, path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App design={design} />
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
  window.scrollTo = vi.fn()
})

describe('trip dates', () => {
  it('formats the range and each day, across the new year', () => {
    expect(tripRange()).toBe('29 dic – 1 ene')
    expect(dayDate(1)).toBe('mar 29 dic')
    expect(dayDate(4)).toBe('vie 1 ene')
    expect(spanDays('2026-12-29', '2027-01-02')).toBe(5)
  })
  it('puts the season section right after the plan', () => {
    expect(sectionsFor('Semana Santa').map((s) => s.to).slice(0, 3)).toEqual(['/plan', '/temporada', '/lugares'])
    expect(sectionsFor().some((s) => s.to === '/temporada')).toBe(false)
  })
})

describe.each(['app', 'revista', 'ruta'] as const)('season in design %s', (design) => {
  it('links to the season section from the home page', () => {
    renderAt(design)
    expect(screen.getAllByRole('link', { name: /Navidad y Fin de Año|Ver todo/ }).length).toBeGreaterThan(0)
  })

  it('renders the season page with notices, events and directions', () => {
    renderAt(design, '/temporada')
    expect(screen.getAllByText('Navidad y Fin de Año').length).toBeGreaterThan(0)
    expect(screen.getByText(/cierran muchos museos/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Nochevieja en la plaza' })).toBeInTheDocument()
    expect(screen.getByText('31 de diciembre, medianoche')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Cómo llegar/ }).length).toBe(2)
  })

  it('dates each itinerary day', () => {
    renderAt(design, '/plan')
    expect(screen.getAllByText(/mar 29 dic/).length).toBeGreaterThan(0)
  })
})

describe('app design without season', () => {
  it('has no season route', async () => {
    vi.resetModules()
    vi.doMock('../guide/config', async (importOriginal) => {
      const { guide } = await importOriginal<{ guide: GuideConfig }>()
      return { guide: { ...guide, season: undefined, dates: undefined } }
    })
    const { default: Plain } = await import('../App')
    render(
      <MemoryRouter initialEntries={['/temporada']}>
        <Plain design="app" />
      </MemoryRouter>,
    )
    expect(screen.queryByText('Qué hay especial')).not.toBeInTheDocument()
  })
})
