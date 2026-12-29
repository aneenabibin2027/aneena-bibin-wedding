import { Icon } from './Icon.jsx';

// Both ceremonies use the same blush/ivory/gold palette, but distinct silhouettes.
export default function EventDate({event}) {
  const betrothal=event.id==='betrothal';
  return <div className={`event-date-showcase ${betrothal?'promise-date':'chapel-date'}`}>
    <div className="date-motif" aria-hidden="true">
      {betrothal?
        <><span className="promise-ring"/><span className="promise-ring inner-ring"/><span className="solitaire"><Icon name="engagement-ring" size={37}/></span></>:
        <><span className="chapel-arch"/><span className="chapel-arch inner-arch"/><span className="union-rings"><Icon name="wedding-rings" size={39}/></span></>}
      <span className="date-twinkle one"><Icon name="sparkle" size={15}/></span>
      <span className="date-twinkle two"><Icon name="sparkle" size={11}/></span>
      <span className="date-twinkle three"><Icon name="sparkle" size={10}/></span>
      <span className="date-heart left-heart">♥</span><span className="date-heart right-heart">♥</span>
    </div>
    <div className="event-date-copy">
      <span className="date-weekday">{event.day}</span>
      <strong className="date-number">{event.dayNumber}</strong>
      <span className="date-month">{event.month} {event.year}</span>
    </div>
  </div>;
}
