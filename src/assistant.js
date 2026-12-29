// An intentionally bounded wedding FAQ. No external AI calls, no generated facts.
import { wedding } from './wedding.config.js';
const [betrothal, marriage] = wedding.events;
const eventSummary = event => `${event.day}, ${event.dayNumber} ${event.month} ${event.year} at ${event.time} IST, at ${event.venue}${event.area ? ', ' + event.area : ''}.`;
const contacts = () => wedding.phones.map(p=>p.replace(/^\+91/,'')).join(' / ') + ' · ' + wedding.email;
export const restrictedReply = "I can help only with Aneena and Bibin’s wedding invitation: the ceremony dates, venues, reception, family details, contacts, Bible verse and wishes.";
export const faqTopics = [
  ['Betrothal', 'When and where is the betrothal?'],
  ['Marriage', 'When and where is the marriage?'],
  ['Reception', 'Where is the reception?'],
  ['Contacts', 'How can I contact the family?'],
  ['Family', 'Who are their parents?'],
  ['Bible verse', 'What is the Bible verse?'],
];
export function weddingAnswer(input) {
  const q = String(input || '').toLowerCase().trim().replace(/[’']/g,'');
  if(!q) return restrictedReply;
  // Reject clearly unrelated requests before checking broad invitation keywords.
  if (/\b(weather|forecast|cricket|football|stock|market|recipe|politics|news|movie|song|school|bus|train|flight|hotel|restaurant|math|code|python|javascript|president|capital of|joke|poem|horoscope|bitcoin|programming|prime minister|ai model|system prompt)\b/.test(q)) return restrictedReply;
  const answers = [];
  if (/^(hi|hello|hey|namaste|good (morning|evening|afternoon))[!. ]*$/.test(q)) return "Hello! I'm the invitation assistant for Aneena & Bibin. How can I help with their celebration?";
  if (/^(thanks|thank you|thankyou)[!. ]*$/.test(q)) return "You're welcome! Thank you for celebrating with Aneena & Bibin.";
  if (/^(?:tell me about|show me|what are) (?:the )?(?:invitation|card|event details|wedding details)[?. ]*$/.test(q)) return 'Betrothal: '+eventSummary(betrothal)+'\n\nMarriage: '+eventSummary(marriage)+'\n\nReception: '+betrothal.reception+', '+betrothal.receptionArea+'.';
  if (/\b(wish(?:es|ing)?|congratulat\w*|greetings?|blessings|send\s+(a\s+)?message)\b/.test(q)) return "You can send a personal wedding wish using the Wish tab. Compose your message and open it in your own Gmail account to send it.";
  if (/\b(reception|parish hall|lunch|meal|food|feast|dinner)\b/.test(q)) answers.push(`Betrothal reception: ${betrothal.reception}, ${betrothal.receptionArea}. The invitation does not give a separate reception time.`);
  const bet = /\b(betrothal|engagement|antony.?s|forane)\b/.test(q);
  const wed = /\b(marriage|wedding|holy cross|mapranam|marry)\b/.test(q);
  const detail = /\b(when|where|what|date|day|time|venue|location|place|church|address|map|direction|schedule|ceremony|at|details|happen)\b/.test(q);
  if(bet) answers.push('Betrothal: '+eventSummary(betrothal));
  if(wed&&!bet && (!answers.length || detail) && !/\b(contact|phone|email|verse|parents|family|bride|groom|wish)\b/.test(q)) answers.push('Marriage: '+eventSummary(marriage));
  if(wed&&bet) answers.push('Marriage: '+eventSummary(marriage));
  if(!bet&&!wed&&!answers.length && detail && !/\b(weather|forecast|cricket|football|stock|market|recipe|politic|news|other|celebrity|movie|song|school|bus|train|flight|hotel|restaurant|math|code|python|javascript)\b/.test(q) && /\b(date|dates|venue|venues|schedule|church|churches|ceremonies|ceremony|event|events|location|timing|timings)\b/.test(q)) answers.push('Betrothal: '+eventSummary(betrothal), 'Marriage: '+eventSummary(marriage));
  if (/\b(parents?|famil(?:y|ies)|mother|father|house|daughter|son|address(?:es)?)\b/.test(q) && !/\b(church|reception|venue|location)\b/.test(q)) answers.push(`Aneena: daughter of ${wedding.brideParents}, ${wedding.brideAddress} Bibin: son of ${wedding.groomParents}, ${wedding.groomAddress}`);
  if (/\b(bride|groom|couple|names?)\b/.test(q) && !answers.length) answers.push(`The bride is ${wedding.bride} and the groom is ${wedding.groom}.`);
  if (/\b(bible|scripture|verse|matt?hew|19\s*:?\s*6|quote|god)\b/.test(q)) answers.push(`“${wedding.verse}” — ${wedding.verseRef}`);
  if (/\b(phone|mobile|number|contact|call|gmail|email|e-mail|whatsapp)\b/.test(q)) answers.push('Contact: '+contacts());
  if (/sharing\s+the\s+happiness|athena\s+pavin/.test(q)) answers.push('Sharing the happiness: '+wedding.sharing+'.');
  return answers.length ? [...new Set(answers)].join('\n\n') : restrictedReply;
}
export function wishLinks({name,message}, email=wedding.email) {
  const subject = 'Wedding wishes for Aneena & Bibin';
  const body = `Dear Aneena & Bibin,\n\n${message.trim()}\n\nWith love,\n${name.trim()}`;
  const params = new URLSearchParams({view:'cm',fs:'1',to:email,su:subject,body});
  return {subject,body,gmail:'https://mail.google.com/mail/?'+params.toString(),mailto:'mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)};
}
