// Member 1: search, portion entry and the saved daily log
const $ = id => document.getElementById(id);
const now = new Date();
const KEY = `nutrimigo-${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
let log = [];
try {
  log = (JSON.parse(localStorage.getItem(KEY)) || []).filter(e => FOODS[e.id]);
} catch {}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(log)); } catch {}
  render();
}

function preview() {
  const f = FOODS[$('food').value], q = Number($('qty').value);
  $('preview').textContent = f
    ? `1 serving = ${f.serving}. Your portion: about ${Math.round(f.calories * q)} kcal, ${(f.protein * q).toFixed(1)} g protein.`
    : 'No food matches your search.';
}

function listFoods() {
  const term = $('search').value.trim().toLowerCase();
  $('food').innerHTML = FOODS.filter(f => f.name.toLowerCase().includes(term))
    .map(f => `<option value="${f.id}">${f.name} (${f.serving})</option>`).join('');
  preview();
}

$('search').oninput = listFoods;
$('food').onchange = $('qty').oninput = preview;
$('form').onsubmit = e => {
  e.preventDefault();
  if (!$('food').value) return;
  log.push({ id: Number($('food').value), qty: Number($('qty').value), meal: $('meal').value });
  save();
};
$('log').onclick = e => {
  if (e.target.dataset.i === undefined) return;
  log.splice(Number(e.target.dataset.i), 1);
  save();
};
listFoods();
