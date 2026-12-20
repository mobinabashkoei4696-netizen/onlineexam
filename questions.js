<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>آزمون هوشمند پایه ششم</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Tahoma, sans-serif; background: #eef2f7; color: #222; line-height: 1.8; }
  .screen { display: none; min-height: 100vh; padding: 16px; }
  .screen.active { display: flex; flex-direction: column; align-items: center; }
  .card { background: #fff; border-radius: 16px; padding: 24px; max-width: 860px; width: 100%; box-shadow: 0 8px 30px rgba(0,0,0,.08); margin-top: 16px; }
  h1 { color: #1a3a6b; text-align: center; margin-bottom: 16px; font-size: 22px; }
  h2 { color: #1a3a6b; margin: 18px 0 10px; font-size: 18px; }
  input[type="text"] { width: 100%; padding: 12px; border-radius: 10px; border: 1px solid #ccc; font-family: inherit; font-size: 15px; margin-bottom: 14px; }
  .btn { background: #1a3a6b; color: #fff; border: none; padding: 12px 20px; border-radius: 10px; cursor: pointer; font-family: inherit; font-size: 15px; }
  .btn.secondary { background: #e5e9f0; color: #222; }
  .btn.danger { background: #c0392b; }
  .header { width: 100%; max-width: 860px; display: flex; justify-content: space-between; align-items: center; background: #fff; padding: 12px 18px; border-radius: 12px; margin-bottom: 14px; box-shadow: 0 4px 14px rgba(0,0,0,.06); }
  .timer { font-weight: bold; color: #1a3a6b; font-size: 18px; background: #f0f4fa; padding: 6px 14px; border-radius: 10px; }
  .timer.low { color: #c0392b; background: #fdecea; }
  .question-box { background: #fff; border-radius: 12px; padding: 22px; margin-bottom: 14px; width: 100%; max-width: 860px; box-shadow: 0 4px 14px rgba(0,0,0,.06); }
  .options { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
  .option { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border: 2px solid #e5e9f0; border-radius: 10px; cursor: pointer; transition: .2s; font-size: 15px; }
  .option:hover { border-color: #1a3a6b; background: #eef3fb; }
  .option.selected { border-color: #1a3a6b; background: #dde7f7; }
  .option .num { width: 28px; height: 28px; border-radius: 50%; background: #fff; border: 2px solid #ccc; display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0; }
  .option.selected .num { background: #1a3a6b; color: #fff; border-color: #1a3a6b; }
  .footer { width: 100%; max-width: 860px; display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
  .footer .btn { flex: 1; min-width: 100px; }
  .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; background: #1a3a6b; color: #fff; font-size: 12px; margin-bottom: 10px; }
  .result-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; font-size: 15px; }
  .score-big { font-size: 38px; color: #1a3a6b; text-align: center; font-weight: bold; margin: 10px 0; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; }
  th, td { border: 1px solid #ddd; padding: 8px; text-align: center; font-size: 13px; }
  th { background: #f0f4fa; color: #1a3a6b; }
  .answer-key { margin-top: 20px; max-height: 500px; overflow-y: auto; }
  .key-cell { display: inline-block; width: 22px; height: 22px; line-height: 22px; border-radius: 6px; background: #1a3a6b; color: #fff; text-align: center; font-size: 13px; }
  .analysis-item { border: 1px solid #eee; border-radius: 10px; padding: 12px; margin-top: 10px; font-size: 14px; background: #fafbfd; }
  .correct { color: #27ae60; font-weight: bold; }
  .wrong { color: #c0392b; font-weight: bold; }
  .empty { color: #7f8c8d; }
</style>
</head>
<body>

<div id="start-screen" class="screen active">
  <div class="card">
    <h1>آزمون هوشمند پایه ششم</h1>
    <p style="text-align:center; margin-bottom:16px;">برای شروع، نام و نام خانوادگی خود را وارد کنید:</p>
    <input type="text" id="student-name" placeholder="نام و نام خانوادگی...">
    <button class="btn" onclick="startExam()" style="width:100%;padding:14px">ورود به آزمون</button>
  </div>
</div>

<div id="exam-screen" class="screen">
  <div class="header">
    <span id="student-display" style="font-size:13px"></span>
    <span class="timer" id="timer-display">۷۵:۰۰</span>
  </div>
  <div class="question-box">
    <div class="badge" id="section-badge"></div>
    <div id="question-number" style="color:#666;font-size:13px;margin-bottom:8px"></div>
    <h2 id="question-text" style="font-size:16px;white-space:pre-line"></h2>
    <div class="options" id="options-container"></div>
  </div>
  <div class="footer">
    <button class="btn secondary" onclick="prevQuestion()">قبلی</button>
    <button class="btn secondary" onclick="nextQuestion()">بعدی</button>
    <button class="btn danger" onclick="finishExam()">پایان آزمون</button>
  </div>
</div>

<div id="result-screen" class="screen">
  <div class="card">
    <h1>کارنامه هوشمند آزمون</h1>
    <div id="result-summary"></div>
    <h2>بخش اول: کلید پاسخ‌ها</h2>
    <div class="answer-key" id="answer-key"></div>
    <h2>بخش دوم: کلید گزینه‌ها</h2>
    <div class="answer-key" id="answer-key-2"></div>
    <h2>بخش سوم: پاسخنامه تشریحی</h2>
    <div id="analysis-container"></div>
    <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;">
      <button class="btn" onclick="downloadWord()" style="flex:1">دانلود Word</button>
      <button class="btn secondary" onclick="restart()" style="flex:1">آزمون مجدد</button>
    </div>
  </div>
</div>

<script src="questions.js"></script>
<script>
let currentIndex = 0;
let answers = {};
let timerInterval = null;
let timeLeft = 75 * 60;
let studentName = "";
let inSecondSection = false;

function startExam() {
  const nameInput = document.getElementById('student-name').value.trim();
  if (!nameInput) { alert('لطفاً نام خود را وارد کنید.'); return; }
  studentName = nameInput;
  document.getElementById('student-display').textContent = "دانش‌آموز: " + studentName;
  showScreen('exam-screen');
  currentIndex = 0;
  answers = {};
  inSecondSection = false;
  timeLeft = 75 * 60;
  startTimer();
  renderQuestion();
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function startTimer() {
  clearInterval(timerInterval);
  updateTimer();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      if (!inSecondSection) {
        inSecondSection = true;
        timeLeft = 25 * 60;
        currentIndex = 50;
        alert('زمان دفترچه اول (۷۵ دقیقه) تمام شد! اکنون دفترچه دوم (۲۵ دقیقه) آغاز می‌شود.');
        renderQuestion();
      } else {
        clearInterval(timerInterval);
        finishExam();
      }
    }
  }, 1000);
}

function updateTimer() {
  const m = Math.floor(timeLeft / 60), s = timeLeft % 60;
  document.getElementById('timer-display').textContent =
    `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  document.getElementById('timer-display').classList.toggle('low', timeLeft <= 300);
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  document.getElementById('question-number').textContent = `سؤال ${currentIndex + 1} از ۱۰۰`;
  if (!q) {
    document.getElementById('question-text').textContent = 'سؤال ' + (currentIndex+1) + ' — هنوز وارد نشده است.';
    document.getElementById('options-container').innerHTML = '';
    return;
  }
  document.getElementById('section-badge').textContent = q.section || '';
  document.getElementById('question-text').textContent = q.text || '';
  const optContainer = document.getElementById('options-container');
  optContainer.innerHTML = '';
  (q.options || []).forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option' + (answers[q.id] === i+1 ? ' selected' : '');
    div.innerHTML = `<span class="num">${i+1}</span><span>${opt}</span>`;
    div.onclick = () => selectOption(q.id, i+1);
    optContainer.appendChild(div);
  });
}

function selectOption(id, opt) { answers[id] = opt; renderQuestion(); }
function prevQuestion() { if (currentIndex > 0) { currentIndex--; renderQuestion(); } }
function nextQuestion() { if (currentIndex < 99) { currentIndex++; renderQuestion(); } }

function finishExam() {
  clearInterval(timerInterval);
  showScreen('result-screen');
  computeAndShowResult();
}

function computeAndShowResult() {
  let correct=0, wrong=0, empty=0;
  for (let i=0; i<100; i++) {
    const user = answers[i+1];
    if (user === undefined) { empty++; continue; }
    if (user === ANSWER_KEY[i]) correct++;
    else wrong++;
  }
  const penalizedWrong = wrong / 3;
  const rawScore = correct - penalizedWrong;
  const percent = (correct / 100) * 100;
  const z = (percent - 50) / 15;
  const taraz = 5000 + z * 1000;

  document.getElementById('result-summary').innerHTML = `
    <p><strong>نام دانش‌آموز:</strong> ${studentName}</p>
    <div class="score-big">${percent.toFixed(1)}٪</div>
    <div class="result-row"><span>پاسخ صحیح</span><strong>${correct}</strong></div>
    <div class="result-row"><span>پاسخ غلط</span><strong>${wrong}</strong></div>
    <div class="result-row"><span>بی‌پاسخ</span><strong>${empty}</strong></div>
    <div class="result-row"><span>نمره خام با نمره منفی</span><strong>${rawScore.toFixed(2)}</strong></div>
    <div class="result-row"><span>تراز تخمینی</span><strong>${taraz.toFixed(0)}</strong></div>
  `;

  let html = '<table><tr><th>سؤال</th><th>پاسخ</th><th>سؤال</th><th>پاسخ</th><th>سؤال</th><th>پاسخ</th></tr>';
  for (let i=0; i<100; i+=3) {
    html += '<tr>';
    for (let j=0; j<3; j++) {
      const idx = i+j;
      if (idx < 100) {
        html += `<td>${idx+1}</td><td><span class="key-cell">${ANSWER_KEY[idx]}</span></td>`;
      } else { html += '<td></td><td></td>'; }
    }
    html += '</tr>';
  }
  html += '</table>';
  document.getElementById('answer-key').innerHTML = html;
  document.getElementById('answer-key-2').innerHTML = html;

  let analysisHtml = '';
  for (let i=0; i<100; i++) {
    const userAns = answers[i+1];
    const correctAns = ANSWER_KEY[i];
    let status, statusClass;
    if (userAns === undefined) { status = 'بی‌پاسخ'; statusClass = 'empty'; }
    else if (userAns === correctAns) { status = 'صحیح'; statusClass = 'correct'; }
    else { status = 'غلط'; statusClass = 'wrong'; }
    const analysis = ANALYSES[i] || 'تحلیل این سؤال هنوز وارد نشده است.';
    analysisHtml += `
      <div class="analysis-item">
        <strong>سؤال ${i+1}:</strong> ${analysis}<br>
        پاسخ صحیح: <span class="correct">گزینه ${correctAns}</span> |
        پاسخ شما: <span class="${statusClass}">${userAns === undefined ? '—' : 'گزینه ' + userAns}</span> |
        وضعیت: <span class="${statusClass}">${status}</span>
      </div>`;
  }
  document.getElementById('analysis-container').innerHTML = analysisHtml;
}

function downloadWord() {
  const content = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'></head>
    <body dir='rtl' style="font-family:Tahoma">
      <h2>کارنامه آزمون ${studentName}</h2>
      ${document.getElementById('result-summary').innerHTML}
      <h3>بخش اول: کلید پاسخ‌ها</h3>
      ${document.getElementById('answer-key').innerHTML}
      <h3>بخش سوم: پاسخنامه تشریحی</h3>
      ${
