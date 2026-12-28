const $ = (id) => document.getElementById(id);

$('go').onclick = () => {
  const dep = new Date($('dep').value);
  const who = $('who').value;
  const out = $('out');
  out.textContent = '';
  const add = (text, tag = 'p') => {
    const el = document.createElement(tag);
    el.textContent = text;
    out.append(el);
    return el;
  };

  const r = checkOptions({ hours: (dep - Date.now()) / 36e5, fare: +$('fare').value, type: $('type').value, who });
  if (r.error) return add(r.error);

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
    letter.value = `To the Chief Reservation Supervisor,\n\nPlease change the passenger name on my ticket (PNR: ______) to ${$('name').value || '______'}, who is ${relation}.\n\nI attach the ticket printout, photo ID and supporting proof.\n\nName and signature:\nDate:`;
  }

  add(r.deduction === null ? 'If you cancel now: only a flat charge per passenger, set by class.' : `If you cancel now: about ₹${r.deduction} deducted.`);
  add('Confirm on the official channel before acting.');
};
