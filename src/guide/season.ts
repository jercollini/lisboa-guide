import type { Season } from '../types'

// Trip: 29 Dec 2026 – 2 Jan 2027. Closures and dates checked in Nov–Dec 2026
// against official sources and recent editions; see the notes in each item.
export const season: Season = {
  name: 'Navidad y Fin de Año',
  intro:
    'Viajáis entre Navidad y Reyes: la ciudad está iluminada, hay mercado navideño y la Nochevieja se celebra junto al río. A cambio, el 31 por la tarde y el 1 de enero cierran muchos monumentos. Aquí tenéis lo que cambia en vuestras fechas.',
  notices: [
    {
      title: '1 de enero: día festivo',
      body: 'Cierran el Monasterio de los Jerónimos, la Torre de Belém y el Castillo de San Jorge, y muchas tiendas y restaurantes. El plan de ese día es de paseo al aire libre; si queréis comer en un sitio concreto, reservad o confirmad antes que abre.',
    },
    {
      title: '31 de diciembre: monumentos solo por la mañana o cerrados',
      body: 'Los monumentos nacionales (Jerónimos, Torre de Belém) cerraron el 31 en la última edición y el Castillo de San Jorge cierra o abre solo hasta las 13:00. Por eso el castillo va el día 29 y Belém el día 30.',
    },
    {
      title: 'Metro en Nochevieja',
      body: 'La estación Terreiro do Paço suele cerrar por la tarde del 31 por la fiesta. El horario del metro esa noche cambia cada año (hasta la 1:00 o algo más): miradlo en metrolisboa.pt unos días antes. Bajad a la plaza andando desde Baixa-Chiado o Rossio.',
    },
    {
      title: 'Entradas con hora',
      body: 'El Oceanario vende entradas por franja horaria y en estas fechas se agotan. Compradlas en su web oficial en cuanto tengáis el plan cerrado.',
    },
    {
      title: 'Tiempo y luz',
      body: 'Es invierno: días suaves pero con lluvia frecuente y anochece hacia las cinco y media. Llevad paraguas pequeño y calzado que agarre: los adoquines de Lisboa resbalan mucho mojados.',
    },
  ],
  events: [
    {
      id: 'nochevieja',
      name: 'Nochevieja en el Terreiro do Paço',
      when: '31 de diciembre, desde la noche hasta la madrugada',
      kind: 'Fiesta',
      description:
        'La gran fiesta gratuita de la ciudad: conciertos en la Praça do Comércio, cuenta atrás y fuegos artificiales sobre el Tajo a medianoche. El cartel de este año lo anuncia el Ayuntamiento en diciembre.',
      tip: 'Llegad pronto: hay controles de seguridad en los accesos. Id ligeros, sin mochilas grandes, y acordad un punto de encuentro por si os separáis.',
      placeId: 'praca-comercio',
    },
    {
      id: 'luces',
      name: 'Luces de Navidad y el gran árbol',
      when: 'Hasta Reyes (en 2025, hasta el 6 de enero)',
      kind: 'Tradición',
      description:
        'La Baixa, el Chiado y la Avenida da Liberdade se llenan de luces, y en la Praça do Comércio se monta un gran árbol de Navidad de unos 30 metros.',
      tip: 'El mejor paseo es al anochecer: de la Praça do Comércio por la Rua Augusta hasta el Rossio y el Chiado.',
      placeId: 'praca-comercio',
    },
    {
      id: 'wonderland',
      name: 'Wonderland Lisboa',
      when: 'Del 27 de noviembre al 3 de enero',
      kind: 'Mercado navideño',
      description:
        'El mercado de Navidad de la ciudad, en el Parque Eduardo VII: casetas, noria, pista de hielo y castañas asadas. La entrada al recinto es gratuita; algunas atracciones se pagan aparte.',
      tip: 'En años anteriores abrió el 1 de enero solo por la tarde; confirmad el horario en su web. Metro: Marquês de Pombal o Parque.',
      lat: 38.7286,
      lng: -9.1527,
      image:
        'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Lisboa_April_2014-1.jpg/960px-Lisboa_April_2014-1.jpg',
    },
    {
      id: 'bolo-rei',
      name: 'Bolo-rei',
      when: 'De Navidad a Reyes',
      kind: 'Dulce típico',
      description:
        'El roscón portugués: masa de brioche con frutas escarchadas y frutos secos. La Confeitaria Nacional, abierta desde 1829 en la Praça da Figueira, presume de haber vendido el primero del país.',
      tip: 'Se compra por porciones en cualquier pastelería. En la Confeitaria Nacional hay cola en estas fechas: id a primera hora.',
      lat: 38.7136,
      lng: -9.1383,
      image:
        'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Bolo_Rei_-_Natal.JPG/960px-Bolo_Rei_-_Natal.JPG',
    },
    {
      id: 'castanhas',
      name: 'Castanhas assadas',
      when: 'Todo el invierno',
      kind: 'Para picar',
      description:
        'Los puestos de castañas asadas, con su humo blanco, están por toda la Baixa y el Rossio. Se venden en un cucurucho de papel.',
      tip: 'Pedid «uma dúzia» (una docena). Perfectas para el paseo de las luces.',
      image:
        'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Chestnuts_roasted.jpg/960px-Chestnuts_roasted.jpg',
    },
    {
      id: 'passas',
      name: 'Las doce pasas',
      when: '31 de diciembre, a medianoche',
      kind: 'Costumbre',
      description:
        'En Portugal no se toman uvas: se comen doce pasas, una por cada campanada, pidiendo un deseo con cada una.',
      tip: 'Llevad vuestra bolsita de pasas a la plaza; también podéis brindar con un espumoso portugués.',
    },
  ],
}
