// Member 2: calculations, dashboard and analysis
// goal = general reference for an adult, for display only
const NUTRIENTS = [
  { key: 'calories', label: 'Calories', unit: 'kcal', goal: 2000, color: '#0f3d2e' },
  { key: 'protein', label: 'Protein', unit: 'g', goal: 55, color: '#d9482b' },
  { key: 'carbs', label: 'Carbs', unit: 'g', goal: 275, color: '#f2b134' },
  { key: 'fat', label: 'Fat', unit: 'g', goal: 65, color: '#8a5a9e' },
  { key: 'fibre', label: 'Fibre', unit: 'g', goal: 30, color: '#5a9e4b' }
];

function totals(entries = log) {
  const sum = { calories: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
  entries.forEach(({ id, qty }) => {
    for (const k in sum) sum[k] += FOODS[id][k] * qty;
  });
  return sum;
}

function renderDashboard() {
  const t = totals();
  $('kcal').textContent = Math.round(t.calories);

  // thali ring: share of energy from protein, carbs and fat
  const p = t.protein * 4, c = t.carbs * 4, f = t.fat * 9, all = p + c + f;
  const a = all ? p / all * 100 : 0, b = all ? a + c / all * 100 : 0;
  $('thali').style.background = all
    ? `conic-gradient(#d9482b 0 ${a}%, #f2b134 0 ${b}%, #8a5a9e 0)` : '';

  $('cards').innerHTML = NUTRIENTS.slice(1).map(n =>
    `<div class="card" style="--c:${n.color}">${n.label}<strong>${t[n.key].toFixed(1)} g</strong></div>`).join('');

  $('summary').innerHTML = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'].map(meal => {
    const items = log.filter(e => e.meal === meal);
    return `<div class="card"><b>${meal}</b><strong>${Math.round(totals(items).calories)} kcal</strong>
      ${items.map(e => FOODS[e.id].name).join(', ') || 'Nothing logged yet'}</div>`;
  }).join('');

  $('log').innerHTML = log.map((e, i) =>
    `<li><span><b>${FOODS[e.id].name}</b> × ${e.qty}<br>${e.meal}, about ${Math.round(FOODS[e.id].calories * e.qty)} kcal</span>
    <button data-i="${i}">Remove</button></li>`).join('') || '<li>Your log is empty. Add your first food above.</li>';

  $('bars').innerHTML = NUTRIENTS.map(n =>
    `<div style="--c:${n.color}"><b>${n.label}</b>: ${Math.round(t[n.key])} of about ${n.goal} ${n.unit}
    <div class="bar"><i style="width:${Math.min(100, t[n.key] / n.goal * 100)}%"></i></div></div>`).join('')
    + '<small>Reference amounts are general adult figures, not personal targets.</small>';

  $('table').innerHTML = '<tr><th>Food</th><th>Servings</th><th>Tags</th></tr>' + log.map(e =>
    `<tr><td>${FOODS[e.id].name}</td><td>${e.qty}</td>
    <td>${FOODS[e.id].tags.map(x => `<span class="tag">${x}</span>`).join('')}</td></tr>`).join('');
}
