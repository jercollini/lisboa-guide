import type { ItineraryDay } from '../types'

// Planned for 29 Dec 2026 – 2 Jan 2027: castle and Belém before the 31st
// (closed on the 31st and New Year's Day); the 2nd is the drive home.
export const itinerary: ItineraryDay[] = [
  {
    day: 1,
    title: 'Baixa, Alfama y el castillo',
    summary: 'El corazón de Lisboa, de la plaza junto al río a lo alto de la colina, y las luces de Navidad al anochecer.',
    stops: [
      { time: 'Mañana', text: 'Empezad en la Praça do Comércio, con el gran árbol de Navidad, y subid por la Rua Augusta, la calle peatonal de la Baixa.', placeId: 'praca-comercio' },
      { time: 'Mañana', text: 'Vistas desde la pasarela del Elevador de Santa Justa.', placeId: 'santa-justa' },
      { time: 'Mediodía', text: 'Pasad por la Catedral y comed en una tasca de Alfama.', placeId: 'se' },
      { time: 'Tarde', text: 'Murallas y jardines del Castillo de San Jorge. Hoy es buen día: el 31 y el 1 está cerrado o abre poco.', placeId: 'castelo' },
      { time: 'Noche', text: 'Atardecer en el mirador de Santa Luzia, bajada por las calles iluminadas y cena con fado en Alfama.', placeId: 'santa-luzia' },
    ],
  },
  {
    day: 2,
    title: 'Belém y el río',
    summary: 'Los monumentos de los descubrimientos, hoy que abren: el 31 y el 1 de enero cierran.',
    stops: [
      { time: 'Mañana', text: 'Tranvía 15 hasta Belém y visita al Monasterio de los Jerónimos.', placeId: 'jeronimos' },
      { time: 'Mediodía', text: 'Pastéis de nata en Pastéis de Belém, a un paso del monasterio.' },
      { time: 'Tarde', text: 'Paseo por la orilla: Monumento a los Descubrimientos y Torre de Belém.', placeId: 'torre-belem' },
      { time: 'Tarde', text: 'De vuelta, parada en LX Factory para tiendas y un café.', placeId: 'lx-factory' },
      { time: 'Noche', text: 'Paseo por las luces del Chiado, castañas asadas y cena en el Bairro Alto.', placeId: 'bairro-alto' },
    ],
  },
  {
    day: 3,
    title: 'Nochevieja junto al Tajo',
    summary: 'Una mañana tranquila en el Parque das Nações, descanso y la gran fiesta de fin de año.',
    stops: [
      { time: 'Mañana', text: 'Metro (línea roja) hasta Oriente y visita al Oceanario, con entrada comprada. Después, paseo por el paseo fluvial del Parque das Nações.', placeId: 'oceanario' },
      { time: 'Mediodía', text: 'Comida sin prisa y compra de bolo-rei y de las doce pasas para la medianoche.' },
      { time: 'Tarde', text: 'Descansad en el alojamiento: la noche es larga.' },
      { time: 'Noche', text: 'Cena temprana y, después, fiesta de Nochevieja en la Praça do Comércio con fuegos artificiales sobre el río a medianoche.', placeId: 'praca-comercio' },
    ],
  },
  {
    day: 4,
    title: 'Año Nuevo tranquilo',
    summary: 'Festivo: casi todo cerrado, así que toca miradores, paseo y mercado navideño.',
    stops: [
      { time: 'Mañana', text: 'Levantaos sin prisa y subid al mirador de la Senhora do Monte, el más alto del centro, con la ciudad aún dormida.', placeId: 'senhora-monte' },
      { time: 'Mediodía', text: 'Bajad paseando por Graça y Alfama, o haced parte del recorrido en el tranvía 28 (en festivo pasa con menos frecuencia). Confirmad antes dónde coméis: muchos restaurantes cierran hoy.', placeId: 'alfama' },
      { time: 'Tarde', text: 'Wonderland Lisboa en el Parque Eduardo VII: noria, pista de hielo y castañas (en años anteriores abrió el 1 solo por la tarde).' },
      { time: 'Noche', text: 'Cena tranquila en la Baixa y último paseo por las luces de la Rua Augusta.' },
    ],
  },
  {
    day: 5,
    title: 'Último desayuno y vuelta',
    summary: 'Día de salida: algo rico, un paseo corto y a la carretera.',
    stops: [
      { time: 'Mañana', text: 'Desayuno de despedida con bolo-rei o pastel de nata en la Confeitaria Nacional (Praça da Figueira) y último paseo por la Baixa hasta la Praça do Comércio.', placeId: 'praca-comercio' },
      { time: 'Mañana', text: 'Recoged y salid pronto hacia casa.' },
    ],
  },
]
