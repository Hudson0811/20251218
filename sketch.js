// Enhanced p5.js quiz system
// 特色：從 CSV 載入題庫、選項特效、游標特效、結果動畫（鼓勵/稱讚）、鍵盤操作與進度條

let table; // p5.Table
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let quizState = 'LOADING'; // LOADING, QUIZ, FEEDBACK, RESULT, ERROR
let selectedOption = null; // 'A'|'B'|'C' 或 null
let feedbackTimer = 0;

// particles
let cursorTrail = [];
let optionRipples = [];
let confetti = [];

// colors
const COLOR_BG = '#0f1720';
const COLOR_PANEL = '#1f2937';
const COLOR_PRIMARY = '#0ea5a4';
const COLOR_ACCENT = '#f59e0b';
const COLOR_TEXT = '#e6eef6';

function preload() {
  table = loadTable('questions.csv', 'csv', 'header');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  rectMode(CORNER);
  noCursor(); // 用自訂游標
  parseQuestions();

  if (questions.length > 0) quizState = 'QUIZ';
  else quizState = 'ERROR';

  // SCORM 初始化（若 scorm wrapper 存在）
  try {
    if (typeof scorm !== 'undefined') {
      scorm.init();
      if (quizState === 'QUIZ') scorm.incrementAttempt();
    }
  } catch (e) { console.warn('scorm not available', e); }
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}

// 計算版面座標與大小（響應式）
function getLayout(){
  const marginX = max(20, width * 0.07);
  const marginY = max(20, height * 0.06);
  const panelX = marginX;
  const panelY = marginY;
  const panelW = width - marginX * 2;
  const panelH = height - panelY - marginY - 40;

  const optX = panelX + max(20, panelW * 0.05);
  const optW = panelW - max(20, panelW * 0.1);
  const optH = constrain(panelH * 0.12, 56, 96);
  const gap = max(12, optH * 0.25);
  const startY = panelY + 120;
  const progressY = height - marginY - 40;

  return {panelX,panelY,panelW,panelH,optX,optW,optH,gap,startY,progressY};
}

function parseQuestions() {
  if (!table) return;
  let rows = table.getRows();
  for (let r of rows) {
    questions.push({
      question: r.getString('question'),
      options: { A: r.getString('optionA'), B: r.getString('optionB'), C: r.getString('optionC') },
      answer: r.getString('answer')
    });
  }
}

function draw() {
  background(COLOR_BG);

  // 全域特效更新
  updateCursorTrail();
  updateOptionRipples();
  updateConfetti();

  if (quizState === 'LOADING') drawLoading();
  else if (quizState === 'ERROR') drawError();
  else if (quizState === 'QUIZ') drawQuiz();
  else if (quizState === 'FEEDBACK') drawFeedback();
  else if (quizState === 'RESULT') drawResult();

  drawCustomCursor();
}

function drawLoading() {
  fill(COLOR_TEXT);
  textSize(28);
  text('載入題庫中...', width / 2, height / 2);
}

function drawError() {
  fill(255, 100, 100);
  textSize(22);
  text('錯誤：無法載入題庫 (請確認 questions.csv 存在且有 header)', width / 2, height / 2);
}

function drawQuiz() {
  let q = questions[currentQuestionIndex];
  // panel
  push();
  fill(COLOR_PANEL);
  rect(60, 40, width - 120, height - 120, 12);
  pop();

  // header: progress & score
  push();
  fill(COLOR_TEXT);
  textSize(18);
  text(`第 ${currentQuestionIndex + 1} / ${questions.length}`, 140, 70);
  text(`分數: ${score}`, width - 140, 70);
  pop();

  // question
  push();
  fill(COLOR_TEXT);
  textSize(26);
  text(q.question, width / 2, 140);
  pop();

  // options
  const keys = ['A', 'B', 'C'];
  const baseX = 140;
  const w = width - 280;
  const h = 72;
  const gap = 20;
  let startY = 210;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const x = baseX;
    const y = startY + i * (h + gap);

    // hover detection
    const isHover = mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h;

    // base color
    let bg = lerpColor(color('#18303a'), color(COLOR_PRIMARY), 0.05);
    if (selectedOption === key) bg = color(COLOR_ACCENT);
    else if (isHover) bg = lerpColor(color(bg), color(COLOR_PRIMARY), 0.25);

    push();
    noStroke();
    fill(bg);
    // hover scale
    let sx = 1;
    if (isHover) sx = 1.01;
    translate(x + w / 2, y + h / 2);
    scale(sx);
    rect(-w / 2, -h / 2, w, h, 12);
    pop();

    // option text
    push();
    fill(COLOR_TEXT);
    textSize(20);
    textAlign(LEFT, CENTER);
    text(`${key}. ${q.options[key]}`, x + 24, y + h / 2);
    pop();
  }

  // progress bar
  drawProgressBar();
}

function drawFeedback() {
  // 繪製與 QUIZ 相同的畫面基底（可簡化這裡直接呼叫 drawQuiz）
  drawQuiz();

  // 顯示正確/錯誤結果（將正確答案標綠、錯誤標紅）
  let q = questions[currentQuestionIndex];
  const keys = ['A', 'B', 'C'];
  const baseX = 140;
  const w = width - 280;
  const h = 72;
  const gap = 20;
  let startY = 210;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const y = startY + i * (h + gap);
    if (key === q.answer) {
      push(); fill(40, 180, 90, 160); rect(baseX, y, w, h, 12); pop();
    } else if (selectedOption === key && selectedOption !== q.answer) {
      push(); fill(220, 80, 80, 160); rect(baseX, y, w, h, 12); pop();
    }
  }

  // support smaller overlay text
  push();
  fill(COLOR_TEXT);
  textSize(22);
  let msg = (selectedOption === questions[currentQuestionIndex].answer) ? '答對了！' : '答案是這個～';
  text(msg, width / 2, height - 70);
  pop();

  // 若反饋時間到，進入下一題或結果
  feedbackTimer++;
  if (feedbackTimer > 60) { // 約 1 秒
    feedbackTimer = 0;
    // advance index
    currentQuestionIndex++;
    selectedOption = null;
    if (currentQuestionIndex >= questions.length) {
      quizState = 'RESULT';
      // 若高分，產生 confetti
      let pct = (score / questions.length) * 100;
      // 將成績送到 LMS（scorm）
      try {
        if (typeof scorm !== 'undefined') {
          scorm.setScore(score, questions.length);
          if (pct >= 60) scorm.setCompletion('completed');
          else scorm.setCompletion('incomplete');
          scorm.finish();
        }
      } catch (e) { console.warn('scorm save error', e); }
      if (pct >= 80) generateConfetti(120);
    } else {
      quizState = 'QUIZ';
    }
  }
}

function drawResult() {
  // 背景 panel
  push(); fill(COLOR_PANEL); rect(60, 40, width - 120, height - 120, 12); pop();

  let pct = floor((score / questions.length) * 100);
  push(); fill(COLOR_TEXT); textSize(30); text(`總分 ${score} / ${questions.length}  (${pct}%)`, width / 2, 160); pop();

  if (pct >= 80) {
    push(); fill(COLOR_ACCENT); textSize(28); text('太棒了！你很棒！', width / 2, 220); pop();
  } else if (pct >= 50) {
    push(); fill(COLOR_PRIMARY); textSize(26); text('不錯喔，繼續加油！', width / 2, 220); pop();
  } else {
    push(); fill(255, 120, 120); textSize(24); text('別氣餒，多練習就會進步！', width / 2, 220); pop();
  }

  // 再玩一次按鈕
  push();
  let bx = width / 2 - 90, by = height - 150, bw = 180, bh = 56;
  fill(lerpColor(color(COLOR_PRIMARY), color('#08303a'), 0.2));
  rect(bx, by, bw, bh, 12);
  fill(COLOR_TEXT);
  textSize(18);
  text('重新開始', width / 2, by + bh / 2);
  pop();

  // confetti
  drawConfetti();
}

// 進度條
function drawProgressBar() {
  let x = 140, y = height - 80, w = width - 280, h = 12;
  push();
  fill(60);
  rect(x, y, w, h, 6);
  fill(COLOR_ACCENT);
  let frac = (currentQuestionIndex) / questions.length;
  rect(x, y, w * frac, h, 6);
  pop();
}

// --- 特效更新與渲染 ---
function updateCursorTrail() {
  // push current mouse pos
  if (frameCount % 3 === 0) cursorTrail.push({ x: mouseX, y: mouseY, r: 10, a: 200 });
  for (let i = cursorTrail.length - 1; i >= 0; i--) {
    let p = cursorTrail[i];
    noStroke(); fill(255, 255, 255, p.a * 0.25); ellipse(p.x, p.y, p.r);
    p.r += 0.6; p.a -= 6;
    if (p.a <= 0) cursorTrail.splice(i, 1);
  }
}

function updateOptionRipples() {
  for (let i = optionRipples.length - 1; i >= 0; i--) {
    let r = optionRipples[i];
    noFill(); stroke(255, 255, 255, r.a); strokeWeight(2);
    ellipse(r.x, r.y, r.s * 2);
    r.s += 6; r.a -= 8;
    if (r.a <= 0) optionRipples.splice(i, 1);
  }
}

function generateRippleAt(x, y) {
  optionRipples.push({ x, y, s: 8, a: 200 });
}

// confetti
function generateConfetti(n) {
  for (let i = 0; i < n; i++) {
    confetti.push({ x: random(width), y: -10, vx: random(-2, 2), vy: random(1, 5), sz: random(6, 12), c: color(random(255), random(255), random(255)) });
  }
}

function updateConfetti() {
  for (let i = confetti.length - 1; i >= 0; i--) {
    let p = confetti[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.06;
    push(); noStroke(); fill(p.c); rect(p.x, p.y, p.sz, p.sz, 2); pop();
    if (p.y > height + 20) confetti.splice(i, 1);
  }
}

function drawConfetti() { /* confetti are drawn in updateConfetti */ }

function drawCustomCursor() {
  // central circle
  push(); noStroke(); fill(255, 255, 255, 180); ellipse(mouseX, mouseY, 8); pop();
  // small ring
  push(); noFill(); stroke(255, 255, 255, 80); strokeWeight(1); ellipse(mouseX, mouseY, 26); pop();
}

// --- 互動 ---
function mousePressed() {
  if (quizState === 'QUIZ') {
    // detect which option clicked
    const baseX = 140; const w = width - 280; const h = 72; const gap = 20; let startY = 210;
    const keys = ['A', 'B', 'C'];
    for (let i = 0; i < keys.length; i++) {
      let y = startY + i * (h + gap);
      if (mouseX > baseX && mouseX < baseX + w && mouseY > y && mouseY < y + h) {
        selectedOption = keys[i];
        generateRippleAt(mouseX, mouseY);
        // 檢查答案並進入 FEEDBACK
        let q = questions[currentQuestionIndex];
        if (selectedOption === q.answer) score++;
        quizState = 'FEEDBACK'; feedbackTimer = 0;
      }
    }
  } else if (quizState === 'RESULT') {
    // 重新開始按鈕判斷
    let bx = width / 2 - 90, by = height - 150, bw = 180, bh = 56;
    if (mouseX > bx && mouseX < bx + bw && mouseY > by && mouseY < by + bh) {
      resetQuiz();
    }
  }
}

function keyPressed() {
  // 全螢幕切換（按 F）
  if (key === 'f' || key === 'F'){
    let fs = fullscreen();
    fullscreen(!fs);
    return;
  }

  if (quizState === 'QUIZ') {
    if (keyCode === LEFT_ARROW || key === 'A') selectPrev();
    if (keyCode === RIGHT_ARROW || key === 'D') selectNext();
    if (keyCode === ENTER || keyCode === RETURN) confirmSelection();
    // quick select by keys 1/2/3 or A/B/C
    if (key === '1') quickSelect('A');
    if (key === '2') quickSelect('B');
    if (key === '3') quickSelect('C');
    if (key === 'a' || key === 'A') quickSelect('A');
    if (key === 'b' || key === 'B') quickSelect('B');
    if (key === 'c' || key === 'C') quickSelect('C');
  } else if (quizState === 'RESULT' && (keyCode === ENTER || keyCode === RETURN)) {
    resetQuiz();
  }
}

function doubleClicked(){
  // 雙擊切換全螢幕
  let fs = fullscreen();
  fullscreen(!fs);
}

function selectPrev() { const keys = ['A', 'B', 'C']; let idx = selectedOption ? keys.indexOf(selectedOption) : -1; idx = max(0, idx - 1); selectedOption = keys[idx]; }
function selectNext() { const keys = ['A', 'B', 'C']; let idx = selectedOption ? keys.indexOf(selectedOption) : 0; idx = min(keys.length - 1, idx + 1); selectedOption = keys[idx]; }
function confirmSelection() { if (selectedOption) { let q = questions[currentQuestionIndex]; if (selectedOption === q.answer) score++; quizState = 'FEEDBACK'; feedbackTimer = 0; }}
function quickSelect(k) { selectedOption = k; generateRippleAt(mouseX, mouseY); let q = questions[currentQuestionIndex]; if (selectedOption === q.answer) score++; quizState = 'FEEDBACK'; feedbackTimer = 0; }

function resetQuiz() {
  currentQuestionIndex = 0; score = 0; selectedOption = null; cursorTrail = []; optionRipples = []; confetti = []; quizState = 'QUIZ';
  // 若 scorm 存在，記錄一次新的嘗試
  try {
    if (typeof scorm !== 'undefined') scorm.incrementAttempt();
  } catch (e) { }
}
