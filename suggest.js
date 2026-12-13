// Member 3: food alternatives, activity ideas, navigation
const SWAPS = {
  'Cooked rice': 'Brown rice or a jowar bhakri adds more fibre.',
  'Bread': 'Brown bread adds more fibre.',
  'Samosa': 'Roasted chana is a crunchy option with more protein.',
  'Vada pav': 'Sprouts salad with a chapati is another filling option.',
  'Biscuits': 'A fruit or a few almonds can be a change.',
  'Soft drink': 'Buttermilk or water are options with less sugar.'
};
const ACTIVITIES = {
  active: [['Brisk walk', '20 to 30 minutes'], ['Cycling', '20 minutes'], ['Take the stairs', 'Through the day']],
  strength: [['Squats', '2 sets of 10'], ['Wall push-ups', '2 sets of 10'], ['Plank', '2 rounds of 20 seconds']],
  relax: [['Yoga', '15 minutes'], ['Stretching', '10 minutes'], ['Easy evening stroll', '15 minutes']]
};
const card = (title, text) => `<div class="card"><b>${title}</b><p>${text}</p></div>`;

function renderSuggestions() {
  const t = totals(), tips = [];
  if (log.length) {
    if (t.fibre < 15) tips.push(card('Add some fibre', 'Try guava, sprouts, rajma or a green salad.'));
    if (t.protein < 30) tips.push(card('Include protein', 'Try dal, curd, paneer, eggs or soya.'));
    [...new Set(log.map(e => FOODS[e.id].name))]
      .filter(n => SWAPS[n]).forEach(n => tips.push(card(`Instead of ${n.toLowerCase()}`, SWAPS[n])));
  }
  $('swapList').innerHTML = tips.join('') ||
    card(log.length ? 'Looking balanced' : 'Nothing to suggest yet',
         log.length ? 'No swaps to suggest right now.' : 'Log a food to see ideas.');
  $('insight').textContent = !log.length ? 'Log a meal to see your estimated nutrition.'
    : t.fibre < 15 ? 'Fibre is on the lower side so far. A fruit or salad could help.'
    : t.protein < 30 ? 'A protein food in your next meal could be a good addition.'
    : 'You have a good mix of fibre and protein so far.';
  $('ideas').innerHTML = ACTIVITIES[$('goal').value].map(a => card(...a)).join('');
}

function render() {
  renderDashboard();
  renderSuggestions();
}

function show(tab) {
  document.querySelectorAll('section').forEach(s => s.hidden = s.id !== tab);
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
}

document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => show(b.dataset.tab));
$('goal').onchange = renderSuggestions;
show('dashboard');
render();
