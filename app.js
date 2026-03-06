import { questions, resultsData } from './questions.js';

let currentStep = 0;
const answers = new Array(questions.length).fill(null);

const els = {
  intro: document.getElementById('screen-intro'),
  question: document.getElementById('screen-question'),
  result: document.getElementById('screen-result'),
  btnStart: document.getElementById('btn-start'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnSubmit: document.getElementById('btn-submit'),
  btnRestart: document.getElementById('btn-restart'),
  qText: document.getElementById('q-text'),
  optionsContainer: document.getElementById('options-container'),
  progressText: document.getElementById('progress-text'),
  progressBar: document.getElementById('progressBar'), // wait, id is progress-bar
  pBar: document.getElementById('progress-bar'),
  qContent: document.getElementById('question-content'),
  scoreVal: document.getElementById('score-val'),
  resultTitle: document.getElementById('result-title'),
  resultDesc: document.getElementById('result-desc')
};

function init() {
  els.btnStart.addEventListener('click', startTest);
  els.btnNext.addEventListener('click', nextQuestion);
  els.btnPrev.addEventListener('click', prevQuestion);
  els.btnSubmit.addEventListener('click', showResult);
  els.btnRestart.addEventListener('click', resetTest);
}

function startTest() {
  els.intro.classList.add('hidden');
  els.question.classList.remove('hidden');
  currentStep = 0;
  answers.fill(null);
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentStep];
  
  els.qContent.classList.remove('fade-enter-active');
  void els.qContent.offsetWidth; 
  els.qContent.classList.add('fade-enter-active');

  els.progressText.innerText = `进度: ${currentStep + 1} / ${questions.length}`;
  els.pBar.style.width = `${((currentStep) / questions.length) * 100}%`;

  els.qText.innerText = `${currentStep + 1}. ${q.text}`;
  
  els.optionsContainer.innerHTML = '';
  q.options.forEach((opt, index) => {
    const btn = document.createElement('div');
    btn.className = 'option-card cursor-pointer border border-[#e5e0d8] rounded-xl p-4 sm:p-5 text-[#4a4036] hover:border-[#8b7355] text-base sm:text-lg leading-relaxed';
    btn.innerText = opt.text;
    
    if (answers[currentStep] === index) {
      btn.classList.add('option-selected');
    }

    btn.addEventListener('click', () => {
      answers[currentStep] = index;
      Array.from(els.optionsContainer.children).forEach(c => c.classList.remove('option-selected'));
      btn.classList.add('option-selected');
      updateButtons();
    });
    
    els.optionsContainer.appendChild(btn);
  });

  updateButtons();
}

function updateButtons() {
  if (currentStep === 0) {
    els.btnPrev.classList.add('hidden');
  } else {
    els.btnPrev.classList.remove('hidden');
  }

  const hasAnswered = answers[currentStep] !== null;

  if (currentStep === questions.length - 1) {
    els.btnNext.classList.add('hidden');
    els.btnSubmit.classList.remove('hidden');
    if (hasAnswered) {
      els.btnSubmit.classList.remove('opacity-50', 'cursor-not-allowed');
      els.btnSubmit.removeAttribute('disabled');
    } else {
      els.btnSubmit.classList.add('opacity-50', 'cursor-not-allowed');
      els.btnSubmit.setAttribute('disabled', 'true');
    }
  } else {
    els.btnSubmit.classList.add('hidden');
    els.btnNext.classList.remove('hidden');
    if (hasAnswered) {
      els.btnNext.classList.remove('opacity-50', 'cursor-not-allowed');
      els.btnNext.removeAttribute('disabled');
    } else {
      els.btnNext.classList.add('opacity-50', 'cursor-not-allowed');
      els.btnNext.setAttribute('disabled', 'true');
    }
  }
}

function nextQuestion() {
  if (currentStep < questions.length - 1) {
    currentStep++;
    renderQuestion();
  }
}

function prevQuestion() {
  if (currentStep > 0) {
    currentStep--;
    renderQuestion();
  }
}

function showResult() {
  let totalScore = 0;
  answers.forEach((ansIndex, qIndex) => {
    if (ansIndex !== null) {
      totalScore += questions[qIndex].options[ansIndex].score;
    }
  });

  let res = resultsData.find(r => totalScore >= r.min && totalScore <= r.max);
  if (!res) res = resultsData[0]; // fallback

  els.question.classList.add('hidden');
  els.result.classList.remove('hidden');
  els.result.classList.add('fade-enter-active');

  els.scoreVal.innerText = totalScore;
  els.resultTitle.innerText = `你的状态：${res.title}`;
  els.resultDesc.innerHTML = `<p>${res.desc}</p>`;
}

function resetTest() {
  els.result.classList.add('hidden');
  els.intro.classList.remove('hidden');
  currentStep = 0;
  answers.fill(null);
}

document.addEventListener('DOMContentLoaded', init);
