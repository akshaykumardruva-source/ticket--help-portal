const $ = (id) => document.getElementById(id);

$('go').onclick = () => {
  const dep = new Date(`${$('date').value}T${$('time').value}`);
  const tatkal = $('tatkal').value === 'y';
  const who = $('who').value;
  const out = $('out');
  out.textContent = '';
  const add = (text, tag = 'p') => {
    const el = document.createElement(tag);
    el.textContent = text;
    out.append(el);
    return el;
  };

  const r = checkOptions({ hours: (dep - Date.now()) / 36e5, fare: +$('fare').value, status: $('status').value, tatkal, who });
  if (r.error) return add(r.error);

  const trip = [$('train').value, [$('from').value, $('to').value].filter(Boolean).join(' to ').toUpperCase(), $('cls').value, $('date').value].filter(Boolean).join(', ');
  add(trip, 'h3');

  const messages = {
    'not-allowed': 'You can’t transfer this ticket to them. Don’t sell or hand it over.',
    ask: 'Ask the reservation office whether this ticket qualifies for a name change.',
    'too-late': 'The 24-hour name change deadline has passed.',
    possible: 'You may be able to request a name change, once only. Submit by ' + new Date(dep - 864e5).toLocaleString('en-IN') + '.'
  };
  if (messages[r.nameChange]) add(messages[r.nameChange]);

  if (r.nameChange === 'possible') {
    const letter = add('', 'textarea');
    letter.rows = 8;
    letter.setAttribute('aria-label', 'Request letter');
    const relation = who === 'fam' ? 'my family member (relation: ______)' : 'a government servant travelling on duty (authority letter attached)';
    letter.value = `To the Chief Reservation Supervisor,\n\nPlease change the passenger name on my ticket (PNR: ______, ${trip}) to ${$('name').value || '______'}, who is ${relation}.\n\nI attach the ticket printout, photo ID and supporting proof.\n\nName and signature:\nDate:`;
  }

  add(r.deduction === null ? 'If you cancel now: only a flat charge per passenger, set by class.' : `If you cancel now: about ₹${r.deduction} deducted.`);
  add('Confirm on the official channel before acting.');

  const due = deadlines(dep.getTime(), { tatkal, who });
  if (!due.length) return;
  add('Coming deadlines', 'h3');
  due.forEach(([label, at]) => add(`${label}: ${at.toLocaleString('en-IN')}`));
  add('Add reminders to calendar', 'button').onclick = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([toCalendar(due, trip)], { type: 'text/calendar' }));
    link.download = 'ticket-reminders.ics';
    link.click();
  };
};

function toCalendar(due, trip) {
  const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const clean = (t) => t.replace(/[\\;,]/g, '\\$&');
  const events = due.map(([label, at], i) => ['BEGIN:VEVENT', `UID:${at.getTime()}-${i}@ticket-help`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(at)}`,
    `SUMMARY:${clean(label + ' (' + trip + ')')}`, 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Ticket deadline', 'END:VALARM', 'END:VEVENT'].join('\r\n'));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ticket-help-portal//EN', ...events, 'END:VCALENDAR'].join('\r\n');
}
