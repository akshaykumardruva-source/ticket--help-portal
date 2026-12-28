// Rules checked against web sources on 28 Dec 2026. Verify before real use.
function checkOptions({ hours, fare, status, tatkal, who }) {
  if (!Number.isFinite(hours) || !(fare > 0)) return { error: 'Enter the departure time and a fare above zero.' };
  if (hours <= 0) return { error: 'That departure time has passed. Check TDR (refund claim) rules on the official site.' };
  if (status !== 'c') return { error: 'RAC and waiting list rules aren’t covered. Check the official site.' };

  let nameChange = 'none';
  if (who === 'other') nameChange = 'not-allowed';
  else if (who === 'grp') nameChange = 'ask';
  else if (who === 'fam' || who === 'gov') nameChange = hours < 24 ? 'too-late' : tatkal ? 'ask' : 'possible';

  let deduction; // rupees; null means a flat charge per passenger
  if (tatkal || hours < 8) deduction = fare;
  else if (hours < 24) deduction = Math.round(fare * 0.5);
  else if (hours <= 72) deduction = Math.round(fare * 0.25);
  else deduction = null;

  return { nameChange, deduction };
}
// Upcoming deadlines as [label, Date]
function deadlines(dep, { tatkal, who }, now = Date.now()) {
  const list = [];
  if (who === 'fam' || who === 'gov') list.push(['Name change request closes', 24]);
  if (!tatkal) list.push(['25% deduction starts', 72], ['50% deduction starts', 24], ['Refund closes', 8]);
  return list.map(([label, h]) => [label, new Date(dep - h * 36e5)]).filter(([, at]) => at > now);
}
if (typeof module !== 'undefined') module.exports = { checkOptions, deadlines };
