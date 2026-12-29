const DAY = 86400000;
const OFFSET = 330 * 60000;
const asDate = value => new Date(value);
function addMonthsIST(date, n) {
  const local = new Date(+date + OFFSET);
  const y = local.getUTCFullYear(), m = local.getUTCMonth(), d = local.getUTCDate();
  const target = new Date(Date.UTC(y, m + n, 1, local.getUTCHours(), local.getUTCMinutes(), local.getUTCSeconds(), local.getUTCMilliseconds()));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(d, last));
  return new Date(+target - OFFSET);
}
export function countdown(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { Days: Math.floor(s / 86400), Hours: Math.floor(s / 3600) % 24, Minutes: Math.floor(s / 60) % 60, Seconds: s % 60 };
}
export function elapsed(start, now) {
  start = asDate(start); now = asDate(now);
  if (+now < +start) return { Years: 0, Months: 0, ...countdown(0) };
  const a = new Date(+start + OFFSET), b = new Date(+now + OFFSET);
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  while (+addMonthsIST(start, months) > +now && months > 0) months--;
  return { Years: Math.floor(months / 12), Months: months % 12, ...countdown(+now - +addMonthsIST(start, months)) };
}
export function eventPhase(now, events) {
  const next = events.find(event => +new Date(event.date) > +now);
  if (next) return { event: next, married: false, values: countdown(+new Date(next.date) - +now) };
  const event = events[events.length - 1];
  return { event, married: true, values: elapsed(event.date, now) };
}
export function mapsLink(query, exactUrl) {
  return exactUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
}
const utc = value => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const escapeICS = value => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
export function calendarText(event, couple, now = Date.now()) {
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Aneena and Bibin//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
    'UID:' + event.id + '-2027-aneena-bibin@wedding-invitation.local','DTSTAMP:' + utc(now),'DTSTART:' + utc(event.date),'DTEND:' + utc(event.end),
    'SUMMARY:' + escapeICS(couple + ' — ' + event.title),'LOCATION:' + escapeICS([event.venue,event.area].filter(Boolean).join(', ')),
    'DESCRIPTION:' + escapeICS('Join us in celebrating! ' + (event.reception ? 'Reception: ' + event.reception + ', ' + event.receptionArea : '')),
    'BEGIN:VALARM','TRIGGER:-PT1H','ACTION:DISPLAY','DESCRIPTION:Wedding invitation reminder','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}

// Public date cards are independent of the two-stage event clock.
export function visibleEvents(events, showMarriageDetails = false) {
  return showMarriageDetails ? events : events.filter(event => event.id === 'betrothal');
}
export function cinematicPhase(now, events) {
  const phase = eventPhase(now, events);
  if (phase.married) return {...phase, title: 'Our forever has begun'};
  const { Years, Months, ...rest } = elapsed(now, phase.event.date);
  return {...phase, title: phase.event.id === 'betrothal' ? 'Until our betrothal' : 'Until our wedding',
    values: { Months: Years * 12 + Months, ...rest }};
}
