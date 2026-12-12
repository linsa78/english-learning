// ===== DATA =====
const words = [
  { en: "chase", ru: "гнаться, преследовать" },
  { en: "hunt", ru: "охотиться" },
  { en: "eat", ru: "есть" },
  { en: "surplus", ru: "излишек" },
  { en: "goods", ru: "товары" },
  { en: "shortage", ru: "нехватка, дефицит" },
  { en: "customs", ru: "обычаи" },
  { en: "tribes", ru: "племена" },
  { en: "pygmies", ru: "пигмеи" },
  { en: "parties", ru: "группы, отряды" },
  { en: "patterns", ru: "узоры, закономерности" },
  { en: "crops", ru: "урожай, культуры" },
  { en: "animals", ru: "животные" },
  { en: "foods", ru: "продукты питания" },
  { en: "disadvantages", ru: "недостатки" },
  { en: "benefits", ru: "преимущества" },
  { en: "drawbacks", ru: "недостатки" },
  { en: "floods", ru: "наводнения" },
  { en: "droughts", ru: "засухи" },
  { en: "hurricanes", ru: "ураганы" },
  { en: "agricultural", ru: "сельскохозяйственный" },
  { en: "heavy", ru: "тяжёлый" },
  { en: "technology", ru: "технология" },
  { en: "physical", ru: "физический" },
  { en: "mental", ru: "умственный" },
  { en: "fun", ru: "веселье" },
  { en: "advertise", ru: "рекламировать" },
  { en: "afford", ru: "позволить себе" },
  { en: "competition", ru: "конкуренция, соревнование" },
  { en: "controlled", ru: "контролируемый" },
  { en: "costs", ru: "затраты, расходы" },
  { en: "incentive", ru: "стимул" },
  { en: "limit", ru: "ограничивать; предел" },
  { en: "prepared", ru: "подготовленный" },
  { en: "profit", ru: "прибыль" },
  { en: "raise", ru: "повышать, поднимать" },
  { en: "reduce", ru: "сокращать, уменьшать" },
  { en: "role", ru: "роль" },
  { en: "street market", ru: "уличный рынок" },
  { en: "theoretical", ru: "теоретический" }
];

const tenses = [
  {
    group: "Simple",
    icon: "⚡",
    items: [
      {
        name: "Present Simple",
        ru: "Настоящее простое",
        use: "Регулярные действия, факты",
        form: "V1 (he/she/it + -s); don't/doesn't + V1; Do/Does…?",
        markers: "always, usually, often, every day, never"
      },
      {
        name: "Past Simple",
        ru: "Прошедшее простое",
        use: "Завершённое действие в прошлом",
        form: "V2 / -ed; didn't + V1; Did…?",
        markers: "yesterday, ago, last week, in 2010"
      },
      {
        name: "Future Simple",
        ru: "Будущее простое",
        use: "Спонтанные решения, предсказания",
        form: "will + V1; won't + V1; Will…?",
        markers: "tomorrow, soon, next week, I think"
      }
    ]
  },
  {
    group: "Continuous",
    icon: "🔄",
    items: [
      {
        name: "Present Continuous",
        ru: "Настоящее длительное",
        use: "Действие прямо сейчас, ближайшие планы",
        form: "am/is/are + V-ing",
        markers: "now, at the moment, currently, today"
      },
      {
        name: "Past Continuous",
        ru: "Прошедшее длительное",
        use: "Процесс в конкретный момент в прошлом",
        form: "was/were + V-ing",
        markers: "at 5 pm yesterday, while, when"
      },
      {
        name: "Future Continuous",
        ru: "Будущее длительное",
        use: "Процесс в конкретный момент в будущем",
        form: "will be + V-ing",
        markers: "at this time tomorrow, at 5 pm tomorrow"
      }
    ]
  },
  {
    group: "Perfect",
    icon: "✅",
    items: [
      {
        name: "Present Perfect",
        ru: "Настоящее совершённое",
        use: "Результат, опыт, связь с настоящим",
        form: "have/has + V3",
        markers: "already, yet, just, ever, never, since, for, recently"
      },
      {
        name: "Past Perfect",
        ru: "Прошедшее совершённое",
        use: "Действие, которое было раньше другого в прошлом",
        form: "had + V3",
        markers: "before, after, by the time, already"
      },
      {
        name: "Future Perfect",
        ru: "Будущее совершённое",
        use: "Действие завершится к моменту в будущем",
        form: "will have + V3",
        markers: "by tomorrow, by 2030, by the time"
      }
    ]
  },
  {
    group: "Perfect Continuous",
    icon: "⏳",
    items: [
      {
        name: "Present Perfect Continuous",
        ru: "Настоящее совершённое длительное",
        use: "Действие длится до сих пор (подчёркивается длительность)",
        form: "have/has been + V-ing",
        markers: "for, since, all day, how long, lately"
      },
      {
        name: "Past Perfect Continuous",
        ru: "Прошедшее совершённое длительное",
        use: "Длилось до определённого момента в прошлом",
        form: "had been + V-ing",
        markers: "for, since, before"
      },
      {
        name: "Future Perfect Continuous",
        ru: "Будущее совершённое длительное",
        use: "Будет длиться уже какое-то время к моменту в будущем",
        form: "will have been + V-ing",
        markers: "by… for, by the time"
      }
    ]
  }
];

// ===== STATE =====
let currentWords = [...words];
let currentIndex = 0;
let isFlipped = false;
let listMode = false;

// Quiz state
let quizType = null;
let quizQueue = [];
let quizIndex = 0;
let quizCorrect = 0;
let quizAnswered = false;

// ===== TABS =====
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// ===== WORDS =====
function renderCard() {
  const container = document.getElementById('cardsView');
  if (currentWords.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted)">Нет слов</p>';
    return;
  }
  const w = currentWords[currentIndex];
  container.innerHTML = `
    <div class="flashcard ${isFlipped ? 'flipped' : ''}" id="flashcard">
      <div class="flashcard-face flashcard-front">
        <div class="word">${w.en}</div>
        <div class="hint">нажми, чтобы перевернуть</div>
      </div>
      <div class="flashcard-face flashcard-back">
        <div class="translation">${w.ru}</div>
        <div class="hint">нажми, чтобы перевернуть</div>
      </div>
    </div>
  `;
  document.getElementById('flashcard').addEventListener('click', () => {
    isFlipped = !isFlipped;
    document.getElementById('flashcard').classList.toggle('flipped');
  });
  updateCounter();
}

function renderList() {
  const container = document.getElementById('listView');
  container.innerHTML = currentWords.map(w => `
    <div class="list-item">
      <span class="en">${w.en}</span>
      <span class="ru">${w.ru}</span>
    </div>
  `).join('');
}

function updateCounter() {
  document.getElementById('wordCounter').textContent = `${currentIndex + 1} / ${currentWords.length}`;
  document.getElementById('prevCard').disabled = currentIndex === 0;
  document.getElementById('nextCard').disabled = currentIndex === currentWords.length - 1;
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

document.getElementById('shuffleWords').addEventListener('click', () => {
  currentWords = [...words].sort(() => Math.random() - 0.5);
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
    document.querySelector('.card-nav').classList.toggle('hidden', listMode);
    if (listMode) renderList();
    else renderCard();
  });
});

// Keyboard navigation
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
    <div class="tense-group ${gi === 0 ? 'open' : ''}" data-group="${gi}">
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
              <div class="info-row">
                <span class="info-label">Когда</span>
                <span class="info-value">${t.use}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Формула</span>
                <span class="info-value formula">${t.form}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Маркеры</span>
                <span class="info-value">${t.markers}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.tense-group-header').forEach(header => {
    header.addEventListener('click', () => {
      header.parentElement.classList.toggle('open');
    });
  });
}

// ===== QUIZ =====
function startQuiz(type) {
  quizType = type;
  quizCorrect = 0;
  quizIndex = 0;
  quizAnswered = false;

  if (type === 'tenses') {
    // Generate tense questions: show markers or use, ask for name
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
    quizQueue = [...words]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(15, words.length))
      .map(w => ({
        question: w.en,
        answer: w.ru,
        options: shuffleOptions(w.ru, words.map(x => x.ru))
      }));
  } else {
    quizQueue = [...words]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(15, words.length))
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
  opts.innerHTML = q.options.map(opt =>
    `<button class="option-btn" data-answer="${opt.replace(/"/g, '&quot;')}">${opt}</button>`
  ).join('');

  const progress = ((quizIndex) / quizQueue.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';
  document.getElementById('quizScore').textContent = `${quizCorrect} / ${quizIndex}`;

  document.getElementById('nextQuestion').classList.add('hidden');

  opts.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const isCorrect = btn.dataset.answer === q.answer;
      if (isCorrect) quizCorrect++;

      opts.querySelectorAll('.option-btn').forEach(b => {
        b.disabled = true;
        if (b.dataset.answer === q.answer) b.classList.add('correct');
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
renderCard();
renderTenses();
