import { guide } from '../guide/config'
import PlaceImage from '../components/PlaceImage'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { eventImage, eventSpot, mapsUrl, tripRange } from '../designs/shared'

// What is special about the trip dates: heads-ups first, then the events.
export default function Season() {
  const season = guide.season
  if (!season) return null
  const range = tripRange()
  return (
    <div>
      <p className="page-intro">{season.intro}</p>
      {range && (
        <p className="season-dates">
          <Icon name="calendar" size={17} /> Vuestras fechas: {range}
        </p>
      )}

      <section aria-labelledby="season-notices">
        <h2 id="season-notices" className="section-title">A tener en cuenta</h2>
        {season.notices.map((n) => (
          <article key={n.title} className="card">
            <div className="card__body">
              <h3>{n.title}</h3>
              <p>{n.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="season-events">
        <h2 id="season-events" className="section-title">Qué hay especial</h2>
        {season.events.map((e, i) => {
          const image = eventImage(e)
          const spot = eventSpot(e)
          return (
            <Reveal key={e.id} delay={i * 40}>
              <article className="card" id={e.id}>
                {image && <PlaceImage place={{ name: e.name, image }} />}
                <div className="card__body">
                  <span className="tag">{e.kind}</span>
                  <h3>{e.name}</h3>
                  <p className="season-when">
                    <Icon name="calendar" size={15} /> {e.when}
                  </p>
                  <p>{e.description}</p>
                  {e.tip && (
                    <div className="tip">
                      <Icon name="bulb" size={17} /> <span>{e.tip}</span>
                    </div>
                  )}
                  {spot && (
                    <a className="btn-link" href={mapsUrl(spot.lat, spot.lng)} target="_blank" rel="noopener noreferrer">
                      <Icon name="compass" size={18} /> {spot.name ? `Cómo llegar · ${spot.name}` : 'Cómo llegar'}
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          )
        })}
      </section>
    </div>
  )
}
