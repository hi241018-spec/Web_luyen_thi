/**
 * app.js - Logic chính của ứng dụng Luyện Thi Toán Lớp 1
 */

// ===== CONSTANTS =====
const STORAGE_KEY = 'luyen_thi_history';
const SECONDS_PER_QUESTION = 45; // 45 giây / câu

// ===== STATE =====
let state = {
  questions: [],
  currentIndex: 0,
  score: 0,
  answers: [],       // { question, selected, correct, isCorrect }
  startTime: null,
  timerInterval: null,
  timeLeft: 0,
  totalTime: 0,
  mode: 20,          // 20 | 50 | 100
  answered: false,
};

// ===== UTILS =====
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function scoreClass(percent) {
  if (percent >= 80) return 'high';
  if (percent >= 50) return 'mid';
  return 'low';
}

function scoreEmoji(percent) {
  if (percent === 100) return '🏆';
  if (percent >= 80) return '🌟';
  if (percent >= 60) return '😊';
  if (percent >= 40) return '😐';
  return '😢';
}

function scoreMessage(percent) {
  if (percent === 100) return 'Xuất sắc! Hoàn hảo tuyệt vời! 🎉';
  if (percent >= 80) return 'Giỏi lắm! Cố gắng lên nào! 🌟';
  if (percent >= 60) return 'Khá tốt! Tiếp tục luyện tập nhé! 💪';
  if (percent >= 40) return 'Cần cố gắng thêm nha! 📚';
  return 'Hãy ôn tập thêm bạn nhé! 🔥';
}

// ===== LOCAL STORAGE =====
function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveHistory(entry) {
  const history = loadHistory();
  history.unshift(entry); // Mới nhất lên đầu
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

// ===== PAGE DETECTION =====
function getCurrentPage() {
  const path = window.location.pathname;
  if (path.includes('quiz.html')) return 'quiz';
  if (path.includes('history.html')) return 'history';
  if (path.includes('result.html')) return 'result';
  return 'index';
}

// ===== INDEX PAGE =====
function initIndexPage() {
  let selectedMode = 20;

  const modeCards = document.querySelectorAll('.mode-card');
  const startBtn = document.getElementById('startBtn');

  modeCards.forEach(card => {
    card.addEventListener('click', () => {
      modeCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedMode = parseInt(card.dataset.count);
    });
  });

  // Chọn mặc định 20 câu
  if (modeCards[0]) modeCards[0].classList.add('selected');

  startBtn.addEventListener('click', () => {
    sessionStorage.setItem('quiz_mode', selectedMode);
    window.location.href = 'quiz.html';
  });
}

// ===== QUIZ PAGE =====
function initQuizPage() {
  const mode = parseInt(sessionStorage.getItem('quiz_mode')) || 20;
  state.mode = mode;
  state.questions = getRandomQuestions(mode);
  state.currentIndex = 0;
  state.score = 0;
  state.answers = [];
  state.startTime = Date.now();
  state.answered = false;

  // Tổng thời gian = số câu × giây/câu
  state.totalTime = mode * SECONDS_PER_QUESTION;
  state.timeLeft = state.totalTime;

  renderQuestion();
  startTimer();

  document.getElementById('quitBtn').addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn thoát bài thi không?')) {
      clearInterval(state.timerInterval);
      window.location.href = 'index.html';
    }
  });
}

function startTimer() {
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const timerEl = document.getElementById('timer');
  if (!timerEl) return;
  timerEl.textContent = formatTime(state.timeLeft);

  const timerWrap = document.getElementById('timerWrap');
  if (state.timeLeft <= 60) {
    timerWrap.classList.add('warning');
  } else {
    timerWrap.classList.remove('warning');
  }
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;
  const progress = ((state.currentIndex) / total) * 100;

  // Update header
  document.getElementById('questionCounter').textContent =
    `Câu ${state.currentIndex + 1} / ${total}`;
  document.getElementById('progressBar').style.width = progress + '%';

  // Question
  document.getElementById('questionNumber').textContent =
    `Câu hỏi ${state.currentIndex + 1}`;
  document.getElementById('questionText').textContent = q.text;
  document.getElementById('questionCategory').textContent = q.category;

  // Options
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = '';
  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(opt, btn));
    optionsContainer.appendChild(btn);
  });

  // Hide feedback
  const feedback = document.getElementById('feedback');
  feedback.className = 'feedback';
  feedback.textContent = '';

  // Hide next button
  document.getElementById('nextBtn').style.display = 'none';

  state.answered = false;
}

function selectAnswer(selected, btnEl) {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.currentIndex];
  const isCorrect = String(selected) === String(q.answer);

  if (isCorrect) state.score++;

  // Record answer
  state.answers.push({
    question: q.text,
    category: q.category,
    selected: selected,
    correct: q.answer,
    isCorrect: isCorrect,
  });

  // Style buttons
  const allBtns = document.querySelectorAll('.option-btn');
  allBtns.forEach(btn => {
    btn.disabled = true;
    if (String(btn.textContent) === String(q.answer)) {
      btn.classList.add('correct');
    }
  });
  if (!isCorrect) {
    btnEl.classList.add('wrong');
  }

  // Show feedback
  const feedback = document.getElementById('feedback');
  if (isCorrect) {
    feedback.className = 'feedback correct show';
    feedback.innerHTML = '✅ Chính xác! Bạn giỏi lắm!';
  } else {
    feedback.className = 'feedback wrong show';
    feedback.innerHTML = `❌ Sai rồi! Đáp án đúng là: <strong>${q.answer}</strong>`;
  }

  // Show next button
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.style.display = 'inline-flex';

  const isLast = state.currentIndex === state.questions.length - 1;
  nextBtn.textContent = isLast ? '🏁 Kết thúc' : 'Câu tiếp theo →';
  nextBtn.onclick = isLast ? finishQuiz : nextQuestion;
}

function nextQuestion() {
  state.currentIndex++;
  renderQuestion();
}

function finishQuiz() {
  clearInterval(state.timerInterval);

  const endTime = Date.now();
  const timeTaken = Math.round((endTime - state.startTime) / 1000);
  const percent = Math.round((state.score / state.questions.length) * 100);

  const result = {
    id: Date.now(),
    date: new Date().toISOString(),
    mode: state.mode,
    score: state.score,
    total: state.questions.length,
    percent: percent,
    timeTaken: timeTaken,
    answers: state.answers,
  };

  // Save to history
  saveHistory(result);
  // Save result for result page
  sessionStorage.setItem('quiz_result', JSON.stringify(result));

  window.location.href = 'result.html';
}

// ===== RESULT PAGE =====
function initResultPage() {
  const result = JSON.parse(sessionStorage.getItem('quiz_result'));
  if (!result) {
    window.location.href = 'index.html';
    return;
  }

  const percent = result.percent;

  document.getElementById('resultEmoji').textContent = scoreEmoji(percent);
  document.getElementById('resultScore').innerHTML =
    `${result.score}<span>/${result.total}</span>`;
  document.getElementById('resultMessage').textContent = scoreMessage(percent);
  document.getElementById('resultPercent').textContent = percent + '%';
  document.getElementById('statCorrect').textContent = result.score;
  document.getElementById('statWrong').textContent = result.total - result.score;
  document.getElementById('statTime').textContent = formatTime(result.timeTaken);

  // Confetti for high score
  if (percent >= 80) {
    launchConfetti();
  }

  // Render review
  renderReview(result.answers);

  // Buttons
  document.getElementById('playAgainBtn').addEventListener('click', () => {
    window.location.href = 'index.html';
  });
  document.getElementById('historyBtn').addEventListener('click', () => {
    window.location.href = 'history.html';
  });
}

function renderReview(answers) {
  const list = document.getElementById('reviewList');
  list.innerHTML = '';

  answers.forEach((ans, i) => {
    const item = document.createElement('div');
    item.className = `review-item ${ans.isCorrect ? 'correct' : 'wrong'}`;

    let answerInfo = '';
    if (!ans.isCorrect) {
      answerInfo = `<div class="review-answer">
        Bạn chọn: <span class="your-answer">${ans.selected}</span> &nbsp;|&nbsp;
        Đáp án đúng: <span class="correct-answer">${ans.correct}</span>
      </div>`;
    } else {
      answerInfo = `<div class="review-answer">
        Đáp án: <span class="correct-answer">${ans.correct}</span> ✓
      </div>`;
    }

    item.innerHTML = `
      <div class="review-icon">${ans.isCorrect ? '✅' : '❌'}</div>
      <div class="review-content">
        <div class="review-question">Câu ${i + 1}: ${ans.question}</div>
        ${answerInfo}
        <span class="tag">${ans.category}</span>
      </div>
    `;
    list.appendChild(item);
  });
}

// ===== HISTORY PAGE =====
function initHistoryPage() {
  renderHistory();

  document.getElementById('clearBtn').addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn xóa toàn bộ lịch sử không?')) {
      clearHistory();
      renderHistory();
    }
  });

  // Modal close
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('historyModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('historyModal')) closeModal();
  });
}

function renderHistory() {
  const history = loadHistory();
  const container = document.getElementById('historyContainer');
  const clearBtn = document.getElementById('clearBtn');

  if (history.length === 0) {
    container.innerHTML = `
      <div class="history-empty">
        <span class="empty-icon">📋</span>
        <p style="font-size:18px; font-weight:700; margin-bottom:8px;">Chưa có lịch sử nào</p>
        <p>Hãy bắt đầu luyện tập ngay!</p>
      </div>
    `;
    clearBtn.style.display = 'none';
    return;
  }

  clearBtn.style.display = 'inline-block';
  container.innerHTML = '';

  history.forEach((entry) => {
    const percent = entry.percent;
    const item = document.createElement('div');
    item.className = 'history-item';
    item.addEventListener('click', () => showHistoryDetail(entry));

    item.innerHTML = `
      <div class="history-info">
        <div class="history-date">🕐 ${formatDateTime(entry.date)}</div>
        <div class="history-summary">
          📝 ${entry.total} câu &nbsp;·&nbsp; 
          ✅ ${entry.score} đúng &nbsp;·&nbsp; 
          ❌ ${entry.total - entry.score} sai
        </div>
        <div class="history-meta">⏱ Thời gian: ${formatTime(entry.timeTaken)}</div>
      </div>
      <div class="history-score-badge ${scoreClass(percent)}">
        ${percent}%
      </div>
    `;
    container.appendChild(item);
  });
}

function showHistoryDetail(entry) {
  const modal = document.getElementById('historyModal');
  const modalBody = document.getElementById('modalBody');

  const percent = entry.percent;
  modalBody.innerHTML = `
    <h2 style="margin-bottom:8px; font-size:20px;">Chi tiết bài thi</h2>
    <p style="color:#636e72; margin-bottom:20px;">📅 ${formatDateTime(entry.date)}</p>

    <div class="stats-grid" style="margin-bottom:20px;">
      <div class="stat-box success-box">
        <span class="stat-number">${entry.score}</span>
        <div class="stat-label">Câu đúng</div>
      </div>
      <div class="stat-box danger-box">
        <span class="stat-number">${entry.total - entry.score}</span>
        <div class="stat-label">Câu sai</div>
      </div>
      <div class="stat-box info-box">
        <span class="stat-number">${formatTime(entry.timeTaken)}</span>
        <div class="stat-label">Thời gian</div>
      </div>
    </div>

    <h3 style="margin-bottom:12px; font-size:16px;">📖 Chi tiết từng câu:</h3>
    <div class="review-list" id="modalReviewList"></div>
  `;

  modal.classList.add('open');
  renderReviewInContainer(entry.answers, document.getElementById('modalReviewList'));
}

function renderReviewInContainer(answers, container) {
  answers.forEach((ans, i) => {
    const item = document.createElement('div');
    item.className = `review-item ${ans.isCorrect ? 'correct' : 'wrong'}`;

    let answerInfo = '';
    if (!ans.isCorrect) {
      answerInfo = `<div class="review-answer">
        Bạn chọn: <span class="your-answer">${ans.selected}</span> &nbsp;|&nbsp;
        Đáp án đúng: <span class="correct-answer">${ans.correct}</span>
      </div>`;
    } else {
      answerInfo = `<div class="review-answer">
        Đáp án: <span class="correct-answer">${ans.correct}</span> ✓
      </div>`;
    }

    item.innerHTML = `
      <div class="review-icon">${ans.isCorrect ? '✅' : '❌'}</div>
      <div class="review-content">
        <div class="review-question">Câu ${i + 1}: ${ans.question}</div>
        ${answerInfo}
        <span class="tag">${ans.category}</span>
      </div>
    `;
    container.appendChild(item);
  });
}

function closeModal() {
  document.getElementById('historyModal').classList.remove('open');
}

// ===== CONFETTI =====
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  canvas.style.display = 'block';

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#FF6B35', '#4ECDC4', '#FFE66D', '#6BCB77', '#FF6B6B', '#a29bfe'];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 12 + 4,
      h: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      speed: Math.random() * 4 + 2,
      rotSpeed: Math.random() * 5 - 2.5,
    });
  }

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();

      p.y += p.speed;
      p.rotation += p.rotSpeed;

      if (p.y > canvas.height) {
        p.y = -p.h;
        p.x = Math.random() * canvas.width;
      }
    });

    frame++;
    if (frame < 200) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = 'none';
    }
  }
  draw();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  const page = getCurrentPage();
  if (page === 'index') initIndexPage();
  else if (page === 'quiz') initQuizPage();
  else if (page === 'result') initResultPage();
  else if (page === 'history') initHistoryPage();
});
