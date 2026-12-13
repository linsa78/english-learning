// ===== DATA =====
const words = [
  { en: "chase", pron: "чейс", ru: "гнаться, преследовать" },
  { en: "hunt", pron: "хант", ru: "охотиться" },
  { en: "eat", pron: "ит", ru: "есть" },
  { en: "surplus", pron: "сёрплас", ru: "излишек" },
  { en: "goods", pron: "гудз", ru: "товары" },
  { en: "shortage", pron: "шортидж", ru: "нехватка, дефицит" },
  { en: "customs", pron: "кастомз", ru: "обычаи" },
  { en: "tribes", pron: "трайбз", ru: "племена" },
  { en: "pygmies", pron: "пигмиз", ru: "пигмеи" },
  { en: "parties", pron: "партиз", ru: "группы, отряды" },
  { en: "patterns", pron: "пэттернз", ru: "узоры, закономерности" },
  { en: "crops", pron: "кропс", ru: "урожай, культуры" },
  { en: "animals", pron: "энималз", ru: "животные" },
  { en: "foods", pron: "фудз", ru: "продукты питания" },
  { en: "disadvantages", pron: "дисадвантиджиз", ru: "недостатки" },
  { en: "benefits", pron: "бенефитс", ru: "преимущества" },
  { en: "drawbacks", pron: "дроубэкс", ru: "недостатки" },
  { en: "floods", pron: "фладз", ru: "наводнения" },
  { en: "droughts", pron: "драутс", ru: "засухи" },
  { en: "hurricanes", pron: "харикейнз", ru: "ураганы" },
  { en: "agricultural", pron: "агрикалчурал", ru: "сельскохозяйственный" },
  { en: "heavy", pron: "хэви", ru: "тяжёлый" },
  { en: "technology", pron: "текнолоджи", ru: "технология" },
  { en: "physical", pron: "физикал", ru: "физический" },
  { en: "mental", pron: "ментал", ru: "умственный" },
  { en: "fun", pron: "фан", ru: "веселье" },
  { en: "advertise", pron: "эдвертайз", ru: "рекламировать" },
  { en: "afford", pron: "эфорд", ru: "позволить себе" },
  { en: "competition", pron: "компетишн", ru: "конкуренция, соревнование" },
  { en: "controlled", pron: "контролд", ru: "контролируемый" },
  { en: "costs", pron: "костс", ru: "затраты, расходы" },
  { en: "incentive", pron: "инсентив", ru: "стимул" },
  { en: "limit", pron: "лимит", ru: "ограничивать; предел" },
  { en: "prepared", pron: "припэард", ru: "подготовленный" },
  { en: "profit", pron: "профит", ru: "прибыль" },
  { en: "raise", pron: "рейз", ru: "повышать, поднимать" },
  { en: "reduce", pron: "ридьюс", ru: "сокращать, уменьшать" },
  { en: "role", pron: "роул", ru: "роль" },
  { en: "street market", pron: "стрит маркет", ru: "уличный рынок" },
  { en: "theoretical", pron: "сиоретикал", ru: "теоретический" }
];

const tenses = [
  {
    group: "Simple",
    icon: "⚡",
    items: [
      { name: "Present Simple", ru: "Настоящее простое", use: "Регулярные действия, факты", form: "V1 (he/she/it + -s); don't/doesn't + V1; Do/Does…?", markers: "always, usually, often, every day, never" },
      { name: "Past Simple", ru: "Прошедшее простое", use: "Завершённое действие в прошлом", form: "V2 / -ed; didn't + V1; Did…?", markers: "yesterday, ago, last week, in 2010" },
      { name: "Future Simple", ru: "Будущее простое", use: "Спонтанные решения, предсказания", form: "will + V1; won't + V1; Will…?", markers: "tomorrow, soon, next week, I think" }
    ]
  },
  {
    group: "Continuous",
    icon: "🔄",
    items: [
      { name: "Present Continuous", ru: "Настоящее длительное", use: "Действие прямо сейчас, ближайшие планы", form: "am/is/are + V-ing", markers: "now, at the moment, currently, today" },
      { name: "Past Continuous", ru: "Прошедшее длительное", use: "Процесс в конкретный момент в прошлом", form: "was/were + V-ing", markers: "at 5 pm yesterday, while, when" },
      { name: "Future Continuous", ru: "Будущее длительное", use: "Процесс в конкретный момент в будущем", form: "will be + V-ing", markers: "at this time tomorrow, at 5 pm tomorrow" }
    ]
  },
  {
    group: "Perfect",
    icon: "✅",
    items: [
      { name: "Present Perfect", ru: "Настоящее совершённое", use: "Результат, опыт, связь с настоящим", form: "have/has + V3", markers: "already, yet, just, ever, never, since, for, recently" },
      { name: "Past Perfect", ru: "Прошедшее совершённое", use: "Действие, которое было раньше другого в прошлом", form: "had + V3", markers: "before, after, by the time, already" },
      { name: "Future Perfect", ru: "Будущее совершённое", use: "Действие завершится к моменту в будущем", form: "will have + V3", markers: "by tomorrow, by 2030, by the time" }
    ]
  },
  {
    group: "Perfect Continuous",
    icon: "⏳",
    items: [
      { name: "Present Perfect Continuous", ru: "Настоящее совершённое длительное", use: "Действие длится до сих пор (подчёркивается длительность)", form: "have/has been + V-ing", markers: "for, since, all day, how long, lately" },
      { name: "Past Perfect Continuous", ru: "Прошедшее совершённое длительное", use: "Длилось до определённого момента в прошлом", form: "had been + V-ing", markers: "for, since, before" },
      { name: "Future Perfect Continuous", ru: "Будущее совершённое длительное", use: "Будет длиться уже какое-то время к моменту в будущем", form: "will have been + V-ing", markers: "by… for, by the time" }
    ]
  }
];

// ===== PROGRESS (localStorage) =====
const STORAGE_KEY = 'english-learning-learned';

function loadLearned() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveLearned() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...learnedSet]));
}

let learnedSet = loadLearned();

function isLearned(en) {
  return learnedSet.has(en);
}

function toggleLearned(en) {
  if (learnedSet.has(en)) learnedSet.delete(en);
  else learnedSet.add(en);
  saveLearned();
  updateProgressUI();
}

// ===== STATE =====
let filter = 'all'; // all | todo | learned
let currentWords = [];
let currentIndex = 0;
let isFlipped = false;
let listMode = false;
let cardDir = 'en-ru';

let quizQueue = [];
let quizIndex = 0;
let quizCorrect = 0;
let quizAnswered = false;

function getFilteredWords() {
  if (filter === 'learned') return words.filter(w => isLearned(w.en));
  if (filter === 'todo') return words.filter(w => !isLearned(w.en));
  return [...words];
}

function rebuildWordList(keepWord) {
  const prev = currentWords[currentIndex];
  currentWords = getFilteredWords();
  if (keepWord && prev) {
    const idx = currentWords.findIndex(w => w.en === prev.en);
    currentIndex = idx >= 0 ? idx : 0;
  } else {
    currentIndex = 0;
  }
  if (currentIndex >= currentWords.length) currentIndex = Math.max(0, currentWords.length - 1);
  isFlipped = false;
}

function updateProgressUI() {
  const learned = learnedSet.size;
  const total = words.length;
  const todo = total - learned;
  document.getElementById('progressInfo').innerHTML =
    `Выучено: <strong>${learned}</strong> из ${total}`;
  document.getElementById('countAll').textContent = total;
  document.getElementById('countTodo').textContent = todo;
  document.getElementById('countLearned').textContent = learned;
  updateMarkButton();
}

function updateMarkButton() {
  const btn = document.getElementById('markLearned');
  if (!btn) return;
  if (currentWords.length === 0) {
    btn.style.display = 'none';
    return;
  }
  btn.style.display = '';
  const w = currentWords[currentIndex];
  if (isLearned(w.en)) {
    btn.classList.add('learned');
    btn.textContent = '✓ Выучено';
  } else {
    btn.classList.remove('learned');
    btn.textContent = '✓ Выучила';
  }
}

// ===== TABS =====
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// ===== FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filter = btn.dataset.filter;
    rebuildWordList(false);
    if (listMode) renderList();
    else renderCard();
  });
});

// ===== WORDS =====
function renderCard() {
  const container = document.getElementById('cardsView');
  if (currentWords.length === 0) {
    const msg = filter === 'learned'
      ? 'Пока нет выученных слов. Отмечай слова кнопкой «Выучила».'
      : filter === 'todo'
        ? 'Все слова выучены! 🎉'
        : 'Нет слов';
    container.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:40px 20px">${msg}</p>`;
    document.getElementById('wordCounter').textContent = '0 / 0';
    document.getElementById('prevCard').disabled = true;
    document.getElementById('nextCard').disabled = true;
    updateMarkButton();
    return;
  }

  const w = currentWords[currentIndex];
  let frontContent, backContent;

  if (cardDir === 'en-ru') {
    frontContent = `
      <div class="word">${w.en}</div>
      <div class="pron">[${w.pron}]</div>
    `;
    backContent = `
      <div class="translation">${w.ru}</div>
      <div class="pron-back">${w.en} — [${w.pron}]</div>
    `;
  } else {
    frontContent = `<div class="word ru-front">${w.ru}</div>`;
    backContent = `
      <div class="translation en-back">${w.en}</div>
      <div class="pron">[${w.pron}]</div>
    `;
  }

  container.innerHTML = `
    <div class="flashcard ${isFlipped ? 'flipped' : ''}" id="flashcard">
      <div class="flashcard-face flashcard-front">
        ${frontContent}
        <div class="hint">нажми, чтобы перевернуть</div>
      </div>
      <div class="flashcard-face flashcard-back">
        ${backContent}
        <div class="hint">нажми, чтобы перевернуть</div>
      </div>
    </div>
  `;

  const card = document.getElementById('flashcard');
  if (card) {
    card.addEventListener('click', () => {
      isFlipped = !isFlipped;
      card.classList.toggle('flipped');
    });
  }
  updateCounter();
  updateMarkButton();
}

function renderList() {
  const container = document.getElementById('listView');
  if (currentWords.length === 0) {
    const msg = filter === 'learned'
      ? 'Пока нет выученных слов.'
      : filter === 'todo'
        ? 'Все слова выучены! 🎉'
        : 'Нет слов';
    container.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:20px">${msg}</p>`;
    return;
  }

  container.innerHTML = currentWords.map(w => {
    const learned = isLearned(w.en);
    return `
      <div class="list-item ${learned ? 'learned-item' : ''}" data-en="${w.en}">
        <div class="list-left">
          <span class="en">${w.en}</span>
          <span class="pron-list">[${w.pron}]</span>
        </div>
        <span class="ru">${w.ru}</span>
        <button type="button" class="learn-toggle ${learned ? 'learned' : ''}" data-en="${w.en}">
          ${learned ? '✓ Выучено' : 'Выучила'}
        </button>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.learn-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLearned(btn.dataset.en);
      // if filtering, list may change
      rebuildWordList(true);
      renderList();
    });
  });
}

function updateCounter() {
  document.getElementById('wordCounter').textContent =
    currentWords.length ? `${currentIndex + 1} / ${currentWords.length}` : '0 / 0';
  document.getElementById('prevCard').disabled = currentIndex === 0 || currentWords.length === 0;
  document.getElementById('nextCard').disabled =
    currentIndex >= currentWords.length - 1 || currentWords.length === 0;
}

function setDirection(dir) {
  cardDir = dir;
  isFlipped = false;
  document.querySelectorAll('.dir-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.dir === dir);
  });
  renderCard();
}

document.getElementById('prevCard').addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    isFlipped = false;
    renderCard();
  }
});

document.getElementById('nextCard').addEventListener('click', () => {
  if (currentIndex < currentWords.length - 1) {
    currentIndex++;
    isFlipped = false;
    renderCard();
  }
});

document.getElementById('markLearned').addEventListener('click', (e) => {
  e.stopPropagation();
  if (!currentWords.length) return;
  const en = currentWords[currentIndex].en;
  toggleLearned(en);

  // If in filtered view, refresh list; stay on same word if still visible
  const stillHere = () => {
    if (filter === 'all') return true;
    if (filter === 'learned') return isLearned(en);
    if (filter === 'todo') return !isLearned(en);
    return true;
  };

  if (!stillHere()) {
    rebuildWordList(false);
  }
  if (listMode) renderList();
  else renderCard();
});

document.getElementById('shuffleWords').addEventListener('click', () => {
  currentWords = getFilteredWords().sort(() => Math.random() - 0.5);
  currentIndex = 0;
  isFlipped = false;
  renderCard();
  if (listMode) renderList();
});

document.getElementById('flipAll').addEventListener('click', () => {
  isFlipped = !isFlipped;
  const card = document.getElementById('flashcard');
  if (card) card.classList.toggle('flipped', isFlipped);
});

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    listMode = btn.dataset.mode === 'list';
    document.getElementById('cardsView').classList.toggle('hidden', listMode);
    document.getElementById('listView').classList.toggle('hidden', !listMode);
    document.getElementById('cardNav').classList.toggle('hidden', listMode);
    document.getElementById('directionSwitch').classList.toggle('hidden', listMode);
    if (listMode) renderList();
    else renderCard();
  });
});

const dirEnRu = document.getElementById('dirEnRu');
const dirRuEn = document.getElementById('dirRuEn');
if (dirEnRu) dirEnRu.addEventListener('click', () => setDirection('en-ru'));
if (dirRuEn) dirRuEn.addEventListener('click', () => setDirection('ru-en'));

document.addEventListener('keydown', (e) => {
  if (!document.getElementById('words').classList.contains('active') || listMode) return;
  if (e.key === 'ArrowLeft') document.getElementById('prevCard').click();
  if (e.key === 'ArrowRight') document.getElementById('nextCard').click();
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    isFlipped = !isFlipped;
    const card = document.getElementById('flashcard');
    if (card) card.classList.toggle('flipped');
  }
});

// ===== TENSES =====
function renderTenses() {
  const container = document.querySelector('.tense-groups');
  container.innerHTML = tenses.map((group, gi) => `
    <div class="tense-group ${gi === 0 ? 'open' : ''}">
      <div class="tense-group-header">
        <span class="icon">${group.icon}</span>
        <span>${group.group}</span>
        <span class="chevron">▼</span>
      </div>
      <div class="tense-list">
        ${group.items.map(t => `
          <div class="tense-card">
            <h3>${t.name}</h3>
            <div class="ru-name">${t.ru}</div>
            <div class="tense-info">
              <div class="info-row"><span class="info-label">Когда</span><span class="info-value">${t.use}</span></div>
              <div class="info-row"><span class="info-label">Формула</span><span class="info-value formula">${t.form}</span></div>
              <div class="info-row"><span class="info-label">Маркеры</span><span class="info-value">${t.markers}</span></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.tense-group-header').forEach(header => {
    header.addEventListener('click', () => header.parentElement.classList.toggle('open'));
  });
}

// ===== QUIZ =====
function startQuiz(type) {
  quizCorrect = 0;
  quizIndex = 0;
  quizAnswered = false;

  // Prefer words to learn for vocab quizzes
  const pool = words.filter(w => !isLearned(w.en));
  const source = pool.length >= 4 ? pool : words;

  if (type === 'tenses') {
    const allTenses = tenses.flatMap(g => g.items);
    quizQueue = allTenses
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(10, allTenses.length))
      .map(t => ({
        question: t.markers,
        answer: t.name,
        options: shuffleOptions(t.name, allTenses.map(x => x.name))
      }));
  } else if (type === 'en-ru') {
    quizQueue = [...source]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(15, source.length))
      .map(w => ({
        question: w.en,
        answer: w.ru,
        options: shuffleOptions(w.ru, words.map(x => x.ru))
      }));
  } else {
    quizQueue = [...source]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(15, source.length))
      .map(w => ({
        question: w.ru,
        answer: w.en,
        options: shuffleOptions(w.en, words.map(x => x.en))
      }));
  }

  document.getElementById('quizSetup').classList.add('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizArea').classList.remove('hidden');
  document.getElementById('nextQuestion').classList.add('hidden');
  document.getElementById('restartQuiz').classList.add('hidden');
  showQuestion();
}

function shuffleOptions(correct, all) {
  const others = all.filter(x => x !== correct).sort(() => Math.random() - 0.5).slice(0, 3);
  return [correct, ...others].sort(() => Math.random() - 0.5);
}

function showQuestion() {
  if (quizIndex >= quizQueue.length) {
    showResult();
    return;
  }
  quizAnswered = false;
  const q = quizQueue[quizIndex];
  document.getElementById('quizQuestion').textContent = q.question;
  const opts = document.getElementById('quizOptions');
  opts.innerHTML = q.options.map((opt, i) =>
    `<button class="option-btn" data-idx="${i}">${opt}</button>`
  ).join('');

  document.getElementById('progressFill').style.width = (quizIndex / quizQueue.length) * 100 + '%';
  document.getElementById('quizScore').textContent = `${quizCorrect} / ${quizIndex}`;
  document.getElementById('nextQuestion').classList.add('hidden');

  opts.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const chosen = q.options[Number(btn.dataset.idx)];
      const isCorrect = chosen === q.answer;
      if (isCorrect) quizCorrect++;

      opts.querySelectorAll('.option-btn').forEach((b, i) => {
        b.disabled = true;
        if (q.options[i] === q.answer) b.classList.add('correct');
        else if (b === btn && !isCorrect) b.classList.add('wrong');
      });

      document.getElementById('quizScore').textContent = `${quizCorrect} / ${quizIndex + 1}`;
      document.getElementById('nextQuestion').classList.remove('hidden');
    });
  });
}

function showResult() {
  document.getElementById('quizArea').classList.add('hidden');
  document.getElementById('quizResult').classList.remove('hidden');
  const total = quizQueue.length;
  const pct = Math.round((quizCorrect / total) * 100);
  document.getElementById('resultScore').textContent = `${quizCorrect} из ${total} (${pct}%)`;
}

document.querySelectorAll('.quiz-type-btn').forEach(btn => {
  btn.addEventListener('click', () => startQuiz(btn.dataset.type));
});

document.getElementById('nextQuestion').addEventListener('click', () => {
  quizIndex++;
  showQuestion();
});

document.getElementById('backToSetup').addEventListener('click', () => {
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizSetup').classList.remove('hidden');
});

// ===== INIT =====
rebuildWordList(false);
updateProgressUI();
renderCard();
renderTenses();
