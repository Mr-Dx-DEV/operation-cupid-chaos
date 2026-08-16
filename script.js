// ---------- Screen navigation ----------
function showScreen(n) {
  document.querySelectorAll('.card').forEach((card) => {
    card.classList.toggle('active', card.dataset.screen === String(n));
  });
}

// ---------- Floating background decorations ----------
(function spawnFloaters() {
  const container = document.getElementById('floaters');
  const symbols = ['🌸', '♥', '🐾', '💌'];
  const count = 16;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = 1 + Math.random() * 1.2 + 'rem';
    const duration = 10 + Math.random() * 14;
    el.style.animationDuration = duration + 's';
    el.style.animationDelay = -Math.random() * duration + 's';
    container.appendChild(el);
  }
})();

// ---------- Screen 1: dodging "no" button ----------
const noBtn = document.getElementById('noBtn');
const yesBtn1 = document.getElementById('yesBtn1');
const dodgeCard = noBtn.closest('.card');
let dodgeCount = 0;

function dodgeNoButton() {
  dodgeCount++;
  const cardRect = dodgeCard.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const margin = 16;

  const maxX = Math.max(0, cardRect.width - btnRect.width - margin * 2);
  const maxY = Math.max(0, cardRect.height - btnRect.height - margin * 2);

  const x = margin + Math.random() * maxX;
  const y = margin + Math.random() * maxY;

  noBtn.style.position = 'absolute';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';

  // shrink slightly and grow the YES button, capped for sanity
  const scale = Math.max(0.55, 1 - dodgeCount * 0.05);
  noBtn.style.transform = `scale(${scale})`;
  yesBtn1.style.transform = `scale(${Math.min(1.35, 1 + dodgeCount * 0.03)})`;
}

noBtn.addEventListener('mouseenter', dodgeNoButton);
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  dodgeNoButton();
});
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  dodgeNoButton();
});

yesBtn1.addEventListener('click', () => showScreen(2));

// ---------- Screen 2 ----------
document.getElementById('okBtn').addEventListener('click', () => showScreen(3));

// ---------- Screen 3: date/time ----------
const dateInput = document.getElementById('dateInput');
const timeInput = document.getElementById('timeInput');
const setDateBtn = document.getElementById('setDateBtn');

function checkDateReady() {
  setDateBtn.disabled = !(dateInput.value && timeInput.value);
}
dateInput.addEventListener('change', checkDateReady);
timeInput.addEventListener('change', checkDateReady);

let chosenDate = '';
let chosenTime = '';
setDateBtn.addEventListener('click', () => {
  chosenDate = dateInput.value;
  chosenTime = timeInput.value;
  showScreen(4);
});

// ---------- Screen 4: food vibe ----------
const foodTiles = document.querySelectorAll('.food-tile');
const foodNextBtn = document.getElementById('foodNextBtn');
let chosenFood = '';

foodTiles.forEach((tile) => {
  tile.addEventListener('click', () => {
    foodTiles.forEach((t) => t.classList.remove('selected'));
    tile.classList.add('selected');
    chosenFood = tile.dataset.food;
    foodNextBtn.disabled = false;
  });
});

foodNextBtn.addEventListener('click', () => {
  const headline = document.getElementById('acceptHeadline');
  const timePart = chosenTime ? `by ${chosenTime}` : 'soon';
  headline.textContent = `glad you didn't say no. be ready ${timePart}, I'm coming to get you 🚗`;
  showScreen(5);
});

// ---------- Screen 5: accept ----------
document.getElementById('acceptBtn').addEventListener('click', () => showScreen(6));

// ---------- Screen 6: joke fee ----------
document.getElementById('payBtn').addEventListener('click', () => showScreen(7));
document.getElementById('goBackBtn').addEventListener('click', () => showScreen(5));

// ---------- Screen 7: gotcha ----------
document.getElementById('gotchaBtn').addEventListener('click', () => {
  buildSummary();
  showScreen(8);
});

// ---------- Screen 8: summary ----------
function formatDate(iso) {
  if (!iso) return 'soon';
  const [y, m, d] = iso.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
}

function buildSummary() {
  const box = document.getElementById('summaryBox');
  box.innerHTML = `
    📅 <b>${formatDate(chosenDate)}</b><br>
    ⏰ <b>${chosenTime || 'TBD'}</b><br>
    🍽️ <b>${chosenFood || 'a surprise'}</b>
  `;
}
