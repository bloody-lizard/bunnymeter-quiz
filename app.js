/* Bunnymeter ? app */
'use strict';

const flagSvg=(id,body)=>`<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="gs-${id}" x1="12" y1="8" x2="28" y2="32" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fff" stop-opacity=".42"/><stop offset="55%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#3d354b" stop-opacity=".14"/></linearGradient><clipPath id="cp-${id}"><circle cx="20" cy="20" r="14.2"/></clipPath></defs><g clip-path="url(#cp-${id})">${body}<circle cx="20" cy="20" r="14.2" fill="url(#gs-${id})"/></g><circle cx="20" cy="20" r="14.2" stroke="#5c4d73" stroke-width="2.6"/></svg>`;
const ICONS={
  sun:`<svg viewBox="0 0 40 40" fill="none"><defs><radialGradient id="g-sun" cx="17" cy="17" r="11" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fff6cc"/><stop offset="65%" stop-color="#ffd166"/><stop offset="100%" stop-color="#ff9f1c"/></radialGradient></defs><circle cx="20" cy="20" r="8.4" fill="url(#g-sun)" stroke="#5c4d73" stroke-width="2.6"/><circle cx="17.5" cy="17.5" r="2.2" fill="#fff" opacity=".8"/><path d="M20 4.5v3.6M20 31.9v3.6M4.5 20h3.6M31.9 20h3.6M9 9l2.6 2.6M28.4 28.4L31 31M9 31l2.6-2.6M28.4 11.6L31 9" stroke="#5c4d73" stroke-width="2.8" stroke-linecap="round"/></svg>`,
  moon:`<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="g-moon" x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f3eeff"/><stop offset="55%" stop-color="#cbbdff"/><stop offset="100%" stop-color="#9b87f5"/></linearGradient></defs><path d="M31.2 25.6A12.8 12.8 0 0 1 14.4 8.8a12.8 12.8 0 1 0 16.8 16.8Z" fill="url(#g-moon)" stroke="#5c4d73" stroke-width="2.6" stroke-linejoin="round"/><path d="M28.5 7.5v4.2M26.4 9.6h4.2" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/><circle cx="23.5" cy="15" r="1.4" fill="#ff9ebb"/></svg>`,
  ru:flagSvg('ru','<rect x="5" y="5" width="30" height="10.2" fill="#fff"/><rect x="5" y="15" width="30" height="10.2" fill="#4682f0"/><rect x="5" y="25" width="30" height="10.2" fill="#ff6b8b"/>'),
  en:flagSvg('en','<rect x="5" y="5" width="30" height="30" fill="#3563c9"/><path d="M5.5 5.5l29 29M34.5 5.5l-29 29" stroke="#fff" stroke-width="5.6"/><path d="M5.5 5.5l29 29M34.5 5.5l-29 29" stroke="#ff6b8b" stroke-width="2.8"/><path d="M20 5v30M5 20h30" stroke="#fff" stroke-width="8"/><path d="M20 5v30M5 20h30" stroke="#ff6b8b" stroke-width="4.6"/>')
};

const ELEMENTS = {
  body: document.body,
  canvas: document.getElementById('fur-bg'),
  settings: document.getElementById('top-ctl'),
  settingsButton: document.getElementById('b-gear'),
  settingsMenu: document.getElementById('settings-menu'),
  themeButton: document.getElementById('b-theme'),
  languageButton: document.getElementById('b-lang'),
  modeButtons: [...document.querySelectorAll('[data-count]')],
  startScreen: document.getElementById('s-start'),
  quizScreen: document.getElementById('s-quiz'),
  resultScreen: document.getElementById('s-res'),
  badge: document.getElementById('ui-badge'),
  title: document.getElementById('ui-title'),
  subtitle: document.getElementById('ui-sub'),
  startButton: document.getElementById('b-start'),
  questionCount: document.getElementById('q-cnt'),
  questionPercent: document.getElementById('q-pct'),
  progress: document.getElementById('p-fill'),
  progressTrack: document.querySelector('.track'),
  question: document.getElementById('q-txt'),
  options: document.getElementById('opts'),
  previousButton: document.getElementById('b-prev'),
  hint: document.getElementById('ui-hint'),
  resultTag: document.getElementById('r-tag'),
  resultImage: document.getElementById('r-img'),
  resultTitle: document.getElementById('r-tit'),
  resultTraits: document.getElementById('r-tr'),
  resultDescription: document.getElementById('r-dsc'),
  restartButton: document.getElementById('b-rst'),
  copyButton: document.getElementById('b-cpy'),
  screenshotButton: document.getElementById('b-shot')
};

const CRT = '<svg viewBox="0 0 32 32" width="100%" height="100%" fill="none"><path d="M16 7C14 3 10 3 9 5c2 1 4 3 6 4 0-3 1-6 3-7 1 2 0 5-1 7 2-1 5-3 6-4-1-2-5-2-7 2Z" fill="#63d471"/><path d="M11 11c0-2.5 10-2.5 10 0l-3.8 17.5c-.3 1.3-2.1 1.3-2.4 0L11 11Z" fill="#ff8c42"/><path d="M13 14h4m-3 5h4m-3.5 5h2.3" stroke="#e0661e" stroke-width="1.6" stroke-linecap="round"/></svg>';

const STORAGE_KEY = 'bunnymeter.preferences';
const DEFAULT_PREFERENCES = { language: 'ru', darkMode: false, questionCount: 20 };

function readPreferences() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!stored || typeof stored !== 'object') return { ...DEFAULT_PREFERENCES };

    return {
      language: stored.language === 'en' ? 'en' : 'ru',
      darkMode: Boolean(stored.darkMode),
      questionCount: stored.questionCount === 50 ? 50 : 20
    };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

const preferences = readPreferences();
let rebuildFur = () => {};

const state = {
  language: preferences.language,
  darkMode: preferences.darkMode,
  questionCount: preferences.questionCount,
  questions: [],
  questionIndex: 0,
  answers: [],
  result: null,
  isAdvancing: false,
  advanceTimer: null,
  copyTimer: null,
  screenshotTimer: null
};

function savePreferences() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      language: state.language,
      darkMode: state.darkMode,
      questionCount: state.questionCount
    }));
  } catch {
    // Storage can be unavailable in private browsing or restricted contexts.
  }
}

function showScreen(screenName) {
  const screens = {
    start: ELEMENTS.startScreen,
    quiz: ELEMENTS.quizScreen,
    result: ELEMENTS.resultScreen
  };

  Object.entries(screens).forEach(([name, element]) => {
    const isActive = name === screenName;
    element.classList.toggle('act', isActive);
    element.setAttribute('aria-hidden', String(!isActive));
  });
}

function getLanguageIndex() {
  return state.language === 'en' ? 1 : 0;
}

function setSettingsOpen(isOpen) {
  ELEMENTS.settings.classList.toggle('open', isOpen);
  ELEMENTS.settingsButton.setAttribute('aria-expanded', String(isOpen));
  ELEMENTS.settingsMenu.setAttribute('aria-hidden', String(!isOpen));
  ELEMENTS.settingsMenu.inert = !isOpen;
}

function updateModeButtons() {
  ELEMENTS.modeButtons.forEach((button) => {
    const isSelected = Number(button.dataset.count) === state.questionCount;
    button.classList.toggle('sel', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
}

function applyLocale() {
  const locale = UI[state.language];
  const languageIndex = getLanguageIndex();

  document.documentElement.lang = state.language;
  document.title = locale.doc;
  ELEMENTS.badge.textContent = locale.badge;
  ELEMENTS.title.textContent = locale.title;
  ELEMENTS.subtitle.textContent = locale.sub;
  ELEMENTS.hint.textContent = locale.hint;
  ELEMENTS.startButton.textContent = locale.start;
  ELEMENTS.previousButton.textContent = locale.prev;
  ELEMENTS.restartButton.textContent = locale.rst;
  ELEMENTS.copyButton.textContent = locale.cpy;
  ELEMENTS.screenshotButton.textContent = locale.shot;

  [20, 50].forEach((count) => {
    const button = document.getElementById(`ui-m${count}`);
    const [label, detail] = locale[`m${count}`];
    button.replaceChildren(document.createTextNode(label));

    const detailElement = document.createElement('span');
    detailElement.textContent = detail;
    button.append(detailElement);
  });

  ELEMENTS.settingsButton.setAttribute('aria-label', state.language === 'ru' ? 'Настройки' : 'Settings');
  ELEMENTS.themeButton.setAttribute('aria-label', state.language === 'ru' ? 'Сменить тему' : 'Toggle theme');
  ELEMENTS.languageButton.setAttribute('aria-label', state.language === 'ru' ? 'Сменить язык' : 'Change language');
  ELEMENTS.themeButton.innerHTML = state.darkMode ? ICONS.moon : ICONS.sun;
  ELEMENTS.languageButton.innerHTML = ICONS[state.language];

  updateModeButtons();

  if (ELEMENTS.quizScreen.classList.contains('act')) {
    renderQuestion(true);
  }

  if (ELEMENTS.resultScreen.classList.contains('act') && state.result) {
    renderResult(state.result);
  }

  if (ELEMENTS.copyButton.textContent === UI.ru.copied || ELEMENTS.copyButton.textContent === UI.en.copied) {
    ELEMENTS.copyButton.textContent = locale.cpy;
  }
}

function setTheme(isDark) {
  state.darkMode = isDark;
  ELEMENTS.body.classList.toggle('dark', isDark);
  ELEMENTS.themeButton.innerHTML = isDark ? ICONS.moon : ICONS.sun;
  savePreferences();
  rebuildFur(isDark);
}

function shuffle(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function createConfetti(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;

  for (let index = 0; index < 7; index += 1) {
    const particle = document.createElement('div');
    const angle = (Math.PI * 2 * index) / 7 + (Math.random() - 0.5) * 0.6;
    const distance = 65 + Math.random() * 65;
    const rotation = Math.floor(Math.random() * 360);

    particle.className = 'crt';
    particle.innerHTML = CRT;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--ty', `${Math.sin(angle) * distance - 32}px`);
    particle.style.setProperty('--r0', `${rotation}deg`);
    particle.style.setProperty('--r1', `${rotation + (Math.random() > 0.5 ? 160 : -160)}deg`);

    document.body.append(particle);
    window.setTimeout(() => particle.remove(), 1200);
  }
}

function celebrateEvent(event, target) {
  const bounds = target?.getBoundingClientRect();
  const x = Number.isFinite(event?.clientX) && event.clientX !== 0
    ? event.clientX
    : bounds ? bounds.left + bounds.width / 2 : window.innerWidth / 2;
  const y = Number.isFinite(event?.clientY) && event.clientY !== 0
    ? event.clientY
    : bounds ? bounds.top + bounds.height / 2 : window.innerHeight / 2;

  createConfetti(x, y);
}

function renderQuestion(instant = false) {
  const question = state.questions[state.questionIndex];
  if (!question) return;

  const languageIndex = getLanguageIndex();
  const total = state.questions.length;
  const progress = Math.round((state.questionIndex / total) * 100);

  ELEMENTS.questionCount.textContent = UI[state.language].qCnt(state.questionIndex + 1, total);
  ELEMENTS.questionPercent.textContent = `${progress}%`;
  ELEMENTS.progress.style.width = `${progress}%`;
  ELEMENTS.progressTrack.setAttribute('aria-valuenow', String(progress));
  ELEMENTS.question.textContent = question[languageIndex];
  ELEMENTS.question.classList.remove('question-enter');

  if (!instant) {
    void ELEMENTS.question.offsetWidth;
    ELEMENTS.question.classList.add('question-enter');
  }

  const fragment = document.createDocumentFragment();

  question[2].forEach((option, optionIndex) => {
    const button = document.createElement('button');
    const number = document.createElement('span');
    const label = document.createElement('span');
    const isSelected = state.answers[state.questionIndex] === optionIndex;

    button.type = 'button';
    button.className = `opt${isSelected ? ' pk' : ''}`;
    button.disabled = state.isAdvancing;
    button.setAttribute('aria-pressed', String(isSelected));
    number.className = 'num';
    number.textContent = String(optionIndex + 1);
    label.textContent = option[languageIndex];

    button.append(number, label);
    button.addEventListener('click', (event) => selectAnswer(optionIndex, event));
    fragment.append(button);
  });

  ELEMENTS.options.replaceChildren(fragment);
  ELEMENTS.previousButton.disabled = state.questionIndex === 0 || state.isAdvancing;
}

function selectAnswer(optionIndex, event) {
  if (state.isAdvancing) return;

  const question = state.questions[state.questionIndex];
  if (!question || !question[2][optionIndex]) return;

  state.answers[state.questionIndex] = optionIndex;
  state.isAdvancing = true;
  celebrateEvent(event, event.currentTarget);

  ELEMENTS.options.querySelectorAll('.opt').forEach((button, index) => {
    const selected = index === optionIndex;
    button.classList.toggle('pk', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.disabled = true;
  });
  ELEMENTS.previousButton.disabled = true;

  state.advanceTimer = window.setTimeout(() => {
    state.isAdvancing = false;
    state.questionIndex += 1;

    if (state.questionIndex >= state.questions.length) {
      finishQuiz();
      return;
    }

    renderQuestion();
  }, 220);
}

function calculateResult() {
  const totals = [0, 0, 0, 0, 0];

  state.answers.forEach((answerIndex, questionIndex) => {
    const options = state.questions[questionIndex]?.[2];
    const values = options?.[answerIndex]?.[2];
    if (!options?.length || !values) return;

    // Compare each answer with the neutral average for its own question.
    const averages = totals.map((_, traitIndex) => (
      options.reduce((sum, option) => sum + option[2][traitIndex], 0) / options.length
    ));

    values.forEach((value, traitIndex) => {
      totals[traitIndex] += value - averages[traitIndex];
    });
  });

  const maximum = Math.max(...totals.map(Math.abs), 1);
  const normalized = totals.map((value) => (value / maximum) * 3);

  return RABBITS.reduce((best, rabbit) => {
    let dotProduct = 0;
    let normalizedLength = 0;
    let rabbitLength = 0;

    for (let index = 0; index < normalized.length; index += 1) {
      dotProduct += normalized[index] * rabbit[4][index];
      normalizedLength += normalized[index] ** 2;
      rabbitLength += rabbit[4][index] ** 2;
    }

    const similarity = dotProduct / (Math.sqrt(normalizedLength * rabbitLength) || 1);
    return similarity > best.similarity
      ? { similarity, rabbit }
      : best;
  }, { similarity: -Infinity, rabbit: RABBITS[0] }).rabbit;
}

function renderResult(rabbit) {
  const languageIndex = getLanguageIndex();
  const wikiUrl = rabbit[10] && (rabbit[10][1] || rabbit[10][languageIndex]);

  ELEMENTS.resultTag.textContent = rabbit[2 + languageIndex];
  ELEMENTS.resultImage.alt = rabbit[languageIndex];
  ELEMENTS.resultImage.src = U(rabbit[9]);

  if (wikiUrl) {
    const link = document.createElement('a');
    link.className = 'rtitle-link';
    link.href = wikiUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = rabbit[languageIndex];
    ELEMENTS.resultTitle.replaceChildren(link);
  } else {
    ELEMENTS.resultTitle.textContent = rabbit[languageIndex];
  }

  ELEMENTS.resultDescription.textContent = rabbit[7 + languageIndex];

  const traits = rabbit[5 + languageIndex].map((trait) => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = trait;
    return chip;
  });

  ELEMENTS.resultTraits.replaceChildren(...traits);
}

function finishQuiz() {
  state.result = calculateResult();
  ELEMENTS.progress.style.width = '100%';
  ELEMENTS.progressTrack.setAttribute('aria-valuenow', '100');
  ELEMENTS.questionPercent.textContent = '100%';
  renderResult(state.result);
  showScreen('result');
  celebrateEvent(null, ELEMENTS.resultScreen);
}

function startQuiz(event) {
  window.clearTimeout(state.advanceTimer);
  state.questions = shuffle(QUESTIONS).slice(0, state.questionCount);
  state.questionIndex = 0;
  state.answers = [];
  state.result = null;
  state.isAdvancing = false;

  renderQuestion(true);
  showScreen('quiz');
  celebrateEvent(event, ELEMENTS.startButton);
}

function goToPreviousQuestion() {
  if (state.isAdvancing || state.questionIndex === 0) return;

  state.questionIndex -= 1;
  renderQuestion(true);
}

function restartQuiz(event) {
  window.clearTimeout(state.advanceTimer);
  state.isAdvancing = false;
  state.result = null;
  if (isSecretHash()) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  showScreen('start');
  celebrateEvent(event, ELEMENTS.restartButton);
}

async function copyResult(event) {
  if (!state.result) return;

  const locale = UI[state.language];
  const text = locale.share(
    ELEMENTS.resultTitle.textContent,
    ELEMENTS.resultTag.textContent
  );

  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = text;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      document.body.append(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand('copy');
      temporaryInput.remove();
      if (!copied) throw new Error('Clipboard access is unavailable.');
    }

    ELEMENTS.copyButton.textContent = locale.copied;
    celebrateEvent(event, ELEMENTS.copyButton);
    window.clearTimeout(state.copyTimer);
    state.copyTimer = window.setTimeout(() => {
      ELEMENTS.copyButton.textContent = UI[state.language].cpy;
    }, 1600);
  } catch (error) {
    console.error('Unable to copy the result:', error);
    ELEMENTS.copyButton.textContent = locale.cpy;
  }
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function drawWrappedText(context, text, centerX, startY, maxWidth, lineHeight) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';

  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });

  if (line) lines.push(line);
  lines.forEach((content, index) => {
    context.fillText(content, centerX, startY + index * lineHeight);
  });
}

function drawTraitChips(context, traits, centerX, startY, isDark) {
  const gap = 8;
  const chipHeight = 30;
  const maxWidth = 540;
  const chips = traits.map((trait) => ({
    text: trait,
    width: Math.min(context.measureText(trait).width + 26, maxWidth)
  }));
  const rows = [];
  let row = [];
  let rowWidth = 0;

  chips.forEach((chip) => {
    const nextWidth = row.length ? rowWidth + gap + chip.width : chip.width;
    if (row.length && nextWidth > maxWidth) {
      rows.push(row);
      row = [chip];
      rowWidth = chip.width;
    } else {
      row.push(chip);
      rowWidth = nextWidth;
    }
  });
  if (row.length) rows.push(row);

  rows.forEach((traitRow, rowIndex) => {
    const totalWidth = traitRow.reduce((sum, chip) => sum + chip.width, 0) + gap * (traitRow.length - 1);
    let x = centerX - totalWidth / 2;
    const y = startY + rowIndex * (chipHeight + 8);

    traitRow.forEach((chip) => {
      roundRect(context, x, y, chip.width, chipHeight, 11);
      context.fillStyle = isDark ? 'rgba(48,40,68,.92)' : 'rgba(255,255,255,.94)';
      context.fill();
      context.lineWidth = 1.5;
      context.strokeStyle = isDark ? '#493c69' : '#ece6fa';
      context.stroke();
      context.fillStyle = isDark ? '#f3eefc' : '#3d354b';
      context.fillText(chip.text, x + chip.width / 2, y + chipHeight / 2, chip.width - 14);
      x += chip.width + gap;
    });
  });

  return rows.length * (chipHeight + 8);
}

async function createScreenshot() {
  if (!state.result) return;

  const button = ELEMENTS.screenshotButton;
  const locale = UI[state.language];
  const languageIndex = getLanguageIndex();
  const rabbit = state.result;
  const isDark = state.darkMode;
  const width = 720;
  const height = 760;
  const pixelRatio = 2;
  const canvas = document.createElement('canvas');

  button.disabled = true;
  button.textContent = locale.shotting;
  setSettingsOpen(false);
  document.body.classList.add('capturing');

  try {
    if (document.fonts?.ready) await document.fonts.ready;
    if (ELEMENTS.resultImage.decode) {
      await ELEMENTS.resultImage.decode().catch(() => undefined);
    }

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is not supported.');

    context.scale(pixelRatio, pixelRatio);
    const background = context.createRadialGradient(width * 0.5, height * 0.35, 40, width * 0.5, height * 0.5, width * 0.85);
    const backgroundColors = isDark
      ? ['#251e35', '#1a1526', '#120e1c']
      : ['#f7edf5', '#e9dce9', '#dcd0e3'];
    backgroundColors.forEach((color, index) => background.addColorStop(index * 0.5, color));
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    const furCanvas = ELEMENTS.canvas;
    if (furCanvas.width && furCanvas.height) {
      const scale = Math.max(width / furCanvas.clientWidth, height / furCanvas.clientHeight);
      const sourceWidth = furCanvas.clientWidth * scale;
      const sourceHeight = furCanvas.clientHeight * scale;
      context.drawImage(furCanvas, (width - sourceWidth) / 2, (height - sourceHeight) / 2, sourceWidth, sourceHeight);
    }

    const card = { x: 60, y: 44, width: 600, height: 672 };
    context.save();
    context.shadowColor = isDark ? 'rgba(8,5,16,.65)' : 'rgba(82,64,112,.22)';
    context.shadowBlur = 50;
    context.shadowOffsetY = 18;
    const cardGradient = context.createRadialGradient(width / 2, height * 0.45, 60, width / 2, height * 0.45, 350);
    const cardColors = isDark
      ? ['rgba(34,28,48,.96)', 'rgba(30,24,44,.86)', 'rgba(26,20,38,.55)']
      : ['rgba(255,255,255,.97)', 'rgba(255,252,255,.88)', 'rgba(255,250,255,.55)'];
    [0, 0.78, 1].forEach((offset, index) => cardGradient.addColorStop(offset, cardColors[index]));
    roundRect(context, card.x, card.y, card.width, card.height, 46);
    context.fillStyle = cardGradient;
    context.fill();
    context.restore();

    context.textAlign = 'center';
    context.textBaseline = 'middle';

    const tag = rabbit[2 + languageIndex];
    context.font = '800 14px Nunito, sans-serif';
    const tagWidth = Math.min(context.measureText(tag).width + 34, 520);
    roundRect(context, width / 2 - tagWidth / 2, card.y + 34, tagWidth, 32, 16);
    context.fillStyle = isDark ? 'rgba(169,150,255,.2)' : 'rgba(155,135,245,.16)';
    context.fill();
    context.fillStyle = isDark ? '#a996ff' : '#9b87f5';
    context.fillText(tag, width / 2, card.y + 50, tagWidth - 16);

    const imageSize = 260;
    const imageX = width / 2 - imageSize / 2;
    const imageY = card.y + 84;
    context.save();
    context.shadowColor = 'rgba(155,135,245,.32)';
    context.shadowBlur = 28;
    context.shadowOffsetY = 12;
    roundRect(context, imageX, imageY, imageSize, imageSize, 26);
    context.fillStyle = isDark ? '#302844' : '#f8f6ff';
    context.fill();
    context.restore();

    const resultImage = ELEMENTS.resultImage;
    if (resultImage.complete && resultImage.naturalWidth) {
      context.save();
      roundRect(context, imageX, imageY, imageSize, imageSize, 26);
      context.clip();
      const scale = Math.max(imageSize / resultImage.naturalWidth, imageSize / resultImage.naturalHeight);
      const drawWidth = resultImage.naturalWidth * scale;
      const drawHeight = resultImage.naturalHeight * scale;
      context.drawImage(resultImage, imageX + (imageSize - drawWidth) / 2, imageY + (imageSize - drawHeight) / 2, drawWidth, drawHeight);
      context.restore();
    }

    roundRect(context, imageX, imageY, imageSize, imageSize, 26);
    context.lineWidth = 4;
    context.strokeStyle = 'rgba(255,255,255,.78)';
    context.stroke();

    context.fillStyle = isDark ? '#f3eefc' : '#3d354b';
    context.font = '900 30px Nunito, sans-serif';
    context.fillText(rabbit[languageIndex], width / 2, imageY + imageSize + 38, 560);

    context.font = '800 13.5px Nunito, sans-serif';
    const chipsHeight = drawTraitChips(context, rabbit[5 + languageIndex], width / 2, imageY + imageSize + 70, isDark);
    context.fillStyle = isDark ? '#b3a8c9' : '#7a708c';
    context.font = '600 15.5px Nunito, sans-serif';
    drawWrappedText(context, rabbit[7 + languageIndex], width / 2, imageY + imageSize + 70 + chipsHeight + 24, 510, 24);

    const downloadLink = document.createElement('a');
    const slug = rabbit[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'rabbit-result';
    downloadLink.download = `bunnymeter-${slug}.png`;
    downloadLink.href = canvas.toDataURL('image/png');
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    button.textContent = locale.shotted;
    celebrateEvent(null, button);
  } catch (error) {
    console.error('Unable to create the result screenshot:', error);
    button.textContent = locale.shot;
  } finally {
    document.body.classList.remove('capturing');
    button.disabled = false;
    window.clearTimeout(state.screenshotTimer);
    state.screenshotTimer = window.setTimeout(() => {
      button.textContent = UI[state.language].shot;
    }, 1600);
  }
}

const SECRET_RABBIT = [
  "Кролемида",
  "Bnuramid",
  "Древний пирамидо-кролик",
  "Ancient Pyramid Bunny",
  [0, 0, 0, 0, 5],
  ["Загадочный", "Геометрический", "Вечный", "Шуточный"],
  ["Mysterious", "Geometric", "Eternal", "Jokey"],
  "Ты - редчайший пирамидо-кролик. Ты не прыгаешь по полям, ты спокойно возвышаешься над суетой. Твои идеальные грани хранят древнее спокойствие, а длинные уши улавливают космические сигналы гармонии и уюта.",
  "You are the ultra-rare pyramid bunny. You don't hop through fields - you calmly rise above the fuss. Your flawless edges hold ancient serenity, while your tall ears tune in to cosmic waves of harmony and coziness.",
  "images/img_bnuramid.webp",
  ["", ""]
];

function isSecretHash() {
  return window.location.hash.replace('#', '').trim().toLowerCase() === 'bnuramid';
}

function showSecretResult() {
  window.clearTimeout(state.advanceTimer);
  state.isAdvancing = false;
  state.result = SECRET_RABBIT;
  renderResult(SECRET_RABBIT);
  showScreen('result');
}

function bindEvents() {
  ELEMENTS.settingsButton.addEventListener('click', (event) => {
    event.stopPropagation();
    setSettingsOpen(!ELEMENTS.settings.classList.contains('open'));
  });

  ELEMENTS.settingsMenu.addEventListener('click', (event) => event.stopPropagation());
  document.addEventListener('click', (event) => {
    if (!ELEMENTS.settings.contains(event.target)) setSettingsOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setSettingsOpen(false);
  });

  ELEMENTS.themeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    setTheme(!state.darkMode);
    celebrateEvent(event, ELEMENTS.themeButton);
  });

  ELEMENTS.languageButton.addEventListener('click', (event) => {
    event.stopPropagation();
    state.language = state.language === 'ru' ? 'en' : 'ru';
    savePreferences();
    applyLocale();
    celebrateEvent(event, ELEMENTS.languageButton);
  });

  ELEMENTS.modeButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      state.questionCount = Number(button.dataset.count);
      updateModeButtons();
      savePreferences();
      celebrateEvent(event, button);
    });
  });

  ELEMENTS.startButton.addEventListener('click', startQuiz);
  ELEMENTS.previousButton.addEventListener('click', goToPreviousQuestion);
  ELEMENTS.restartButton.addEventListener('click', restartQuiz);
  ELEMENTS.copyButton.addEventListener('click', copyResult);
  ELEMENTS.screenshotButton.addEventListener('click', createScreenshot);
}

function initialize() {
  ELEMENTS.body.classList.toggle('dark', state.darkMode);
  showScreen('start');
  initializeBackground();
  bindEvents();
  applyLocale();
  setSettingsOpen(false);

  if (isSecretHash()) {
    showSecretResult();
  }

  window.addEventListener('hashchange', () => {
    if (isSecretHash()) {
      showSecretResult();
    }
  });
}

initialize();
