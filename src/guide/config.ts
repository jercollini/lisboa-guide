import type { GuideConfig } from '../types'
import { season } from './season'

export const guide: GuideConfig = {
  design: 'revista',
  brand: 'Viajes J.R. Collini',
  city: 'Lisboa',
  country: 'Portugal',
  days: 5,
  repo: 'lisboa-guide',
  tagline: 'Colinas, tranvías y pastéis de nata. Vuestra guía a mano.',
  heroImage:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Lisbon_%2836831596786%29_%28cropped%29.jpg/1280px-Lisbon_%2836831596786%29_%28cropped%29.jpg',
  coords: { lat: 38.7223, lng: -9.1393 },
  timezone: 'Europe/Lisbon',
  mapZoom: 13,
  dates: { from: '2026-12-29', to: '2027-01-02' },
  season,
  language: 'portugués',
  intro: {
    itinerary:
      'Pensado para vuestras fechas: el centro con las luces de Navidad, Belém antes de los cierres de fin de año, Nochevieja junto al río, un 1 de enero tranquilo y el día 2 solo un desayuno antes de volver. Si llueve, cambiad el orden, pero respetad los días de cierre.',
    places:
      'Lo imprescindible de Lisboa. Toca «Cómo llegar» para abrir la ruta en el mapa.',
    food:
      'Los sabores de Lisboa que no os podéis ir sin probar: bacalao, marisco, bifanas y, por supuesto, pastéis de nata. Si un local es famoso por un plato, lo indicamos.',
    transport:
      'Lisboa tiene muchas cuestas. Combinad paseos con metro, tranvía y los elevadores para no agotaros.',
    phrases:
      'Frases básicas en portugués con una pronunciación aproximada (leedla como si fuera español). Casi todo el mundo entiende el español si habláis despacio.',
    emergency: 'Teléfonos importantes. Toca «Llamar» para marcar directamente.',
  },
}
