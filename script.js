let numberA3;
let numberB3;
let correctAnswer3;
let correctCount3 = 0;
let wrongCount3 = 0;
let alreadyAnswered3 = false;
let recentProblems = [];

let numberATable;
let numberBTable;
let correctAnswerTable;
let correctCountTable = 0;
let wrongCountTable = 0;
let alreadyAnsweredTable = false;

function enterApp() {
  document.getElementById("home").classList.remove("active");
  document.getElementById("mainApp").classList.add("active");
}

function showTab(tabName) {
  const panels = document.querySelectorAll(".panel");
  const tabs = document.querySelectorAll(".tab");

  panels.forEach(panel => panel.classList.remove("active"));
  tabs.forEach(tab => tab.classList.remove("active"));

  document.getElementById(tabName).classList.add("active");

  if (tabName === "practice3") {
    tabs[0].classList.add("active");
    } else if (tabName === "tables") {
    tabs[1].classList.add("active");
  } else {
    tabs[2].classList.add("active");
    document.getElementById("answerTable").focus();
  }
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function colorDigits(number) {
  const digits = String(number).split("");
  const classes = ["color-green", "color-pink", "color-red", "color-blue"];
  return digits.map((digit, index) => {
    const className = classes[Math.max(0, classes.length - digits.length + index)];
    return `<span class="${className}">${digit}</span>`;
  }).join("");
}

function digitSpan(digit, className) {
  return `<span class="${className}">${digit}</span>`;
}

function resultColumns(number) {
  const digits = String(number).padStart(4, " ");
  const classes = ["color-green", "color-pink", "color-red", "color-blue"];

  return digits.split("").map((digit, index) => {
    if (digit === " ") {
      return `<span class="empty-digit"></span>`;
    }

    return `<span class="${classes[index]}">${digit}</span>`;
  }).join("");
}

function updateScore() {
  const correct = correctCount3 + correctCountTable;
  const wrong = wrongCount3 + wrongCountTable;
  document.getElementById("scoreCorrect").textContent = correct;
  document.getElementById("scoreWrong").textContent = wrong;
  document.getElementById("scoreTotal").textContent = correct + wrong;
}

function showCat(elementId, isCorrect) {
  const cat = document.getElementById(elementId);

  if (isCorrect) {
    cat.textContent = "ฅ^•ﻌ•^ฅ";
    cat.className = "result-cat black";
  } else {
    cat.textContent = "ฅ(≖︿≖✿)ฅ";
    cat.className = "result-cat orange";
  }
}

function resetCat(elementId) {
  const cat = document.getElementById(elementId);
  cat.textContent = "";
  cat.className = "result-cat hidden";
}

function newExercise3() {
  numberA3 = randomNumber(100, 999);
  numberB3 = randomNumber(2, 9);
  correctAnswer3 = numberA3 * numberB3;
  alreadyAnswered3 = false;

  document.getElementById("topNumber3").innerHTML = colorDigits(numberA3);
  document.getElementById("bottomNumber3").textContent = numberB3;

  document.getElementById("carryHundreds").value = "";
  document.getElementById("carryTens").value = "";
  document.getElementById("carryOnes").value = "";

  clearAnswerBoxes();

  resetCat("resultCat3");

  document.getElementById("workCheck3").className = "work-check hidden";
  document.getElementById("workCheck3").innerHTML = "";

  const feedbackBox = document.getElementById("feedbackBox3");
  feedbackBox.className = "feedback-box hidden";
  document.getElementById("feedback3").textContent = "";

  const card = document.getElementById("checkCard3");
  card.className = "card check-card";
  document.getElementById("checkTitle3").textContent = "✅ Check Verification";
  document.getElementById("checkSubtitle3").textContent = "Answer the question and press Check Answer.";
}

function getCarryInfo() {
  const ones = numberA3 % 10;
  const tens = Math.floor((numberA3 % 100) / 10);

  const carryFromOnes = Math.floor((ones * numberB3) / 10);
  const carryFromTens = Math.floor(((tens * numberB3) + carryFromOnes) / 10);

  const userCarryTens = Number(document.getElementById("carryTens").value || 0);
  const userCarryHundreds = Number(document.getElementById("carryHundreds").value || 0);

  const carriesCorrect =
    userCarryTens === carryFromOnes &&
    userCarryHundreds === carryFromTens;

  return {
    carryFromOnes,
    carryFromTens,
    userCarryTens,
    userCarryHundreds,
    carriesCorrect
  };
}

function showWorkCheck3(isCorrect, carryInfo) {
  const box = document.getElementById("workCheck3");

  const hundreds = Math.floor(numberA3 / 100);
  const tens = Math.floor((numberA3 % 100) / 10);
  const ones = numberA3 % 10;

  box.innerHTML = `
    <div class="vertical-math fixed-math">
      <div class="math-grid carry-grid">
        <span></span>
        <span>${carryInfo.carryFromTens > 0 ? carryInfo.carryFromTens : ""}</span>
        <span>${carryInfo.carryFromOnes > 0 ? carryInfo.carryFromOnes : ""}</span>
        <span></span>
      </div>

      <div class="math-grid number-grid">
        <span></span>
        ${digitSpan(hundreds, "color-green")}
        ${digitSpan(tens, "color-pink")}
        ${digitSpan(ones, "color-red")}
      </div>

      <div class="math-grid multiplier-grid">
        <span class="times-symbol">×</span>
        <span></span>
        <span></span>
        ${digitSpan(numberB3, "color-blue")}
      </div>

      <div class="math-line"></div>

      <div class="math-grid answer-grid">
        ${resultColumns(correctAnswer3)}
      </div>
    </div>

    <div class="equation-line">
      ${colorDigits(numberA3)} × ${colorDigits(numberB3)} = ${colorDigits(correctAnswer3)} ${isCorrect ? "✔" : "✖"}
    </div>

    <div class="carry-check ${carryInfo.carriesCorrect ? "ok" : "bad"}">
      Carries: ${carryInfo.carriesCorrect ? "Correct!" : "Check the small boxes above the number."}
      <br />
      Correct carries: ${carryInfo.carryFromTens || 0} and ${carryInfo.carryFromOnes || 0}
    </div>
  `;

  box.className = "work-check";
}

function addRecentProblem(answer, isCorrect) {
  recentProblems.unshift({
    text: `${numberA3} × ${numberB3} = ${answer}`,
    isCorrect
  });

  recentProblems = recentProblems.slice(0, 5);

  const list = document.getElementById("recentList");
  list.innerHTML = "";

  recentProblems.forEach(item => {
    const row = document.createElement("div");
    row.className = "recent-item " + (item.isCorrect ? "ok" : "bad");
    row.innerHTML = `<span>${item.text}</span><span>${item.isCorrect ? "✓" : "✕"}</span>`;
    list.appendChild(row);
  });
}

function getAnswerBoxValue() {
  const digits = [
    document.getElementById("answerDigit1").value,
    document.getElementById("answerDigit2").value,
    document.getElementById("answerDigit3").value,
    document.getElementById("answerDigit4").value
  ].join("");

  return digits;
}

function clearAnswerBoxes() {
  ["answerDigit1", "answerDigit2", "answerDigit3", "answerDigit4"].forEach(id => {
    document.getElementById(id).value = "";
  });
}

function checkAnswer3() {
  const answerText = getAnswerBoxValue();
  const userAnswer = Number(answerText);

  if (answerText === "" || alreadyAnswered3) return;

  alreadyAnswered3 = true;
  const isCorrect = userAnswer === correctAnswer3;

  if (isCorrect) {
    correctCount3++;
  } else {
    wrongCount3++;
  }

  const card = document.getElementById("checkCard3");
  const feedbackBox = document.getElementById("feedbackBox3");
  const feedback = document.getElementById("feedback3");

  card.className = "card check-card" + (isCorrect ? "" : " bad");
  document.getElementById("checkTitle3").textContent = isCorrect ? "✅ Check Verification" : "❌ Check Verification";
  document.getElementById("checkSubtitle3").textContent = "Let's check if the answer is correct!";

  feedbackBox.className = "feedback-box" + (isCorrect ? "" : " bad");
  feedback.textContent = isCorrect
    ? "Great job! Your answer is correct! 🎉"
    : "Oops! That's not correct. The correct answer is " + correctAnswer3 + ".";

  const carryInfo = getCarryInfo();
  showCat("resultCat3", isCorrect);
  showWorkCheck3(isCorrect, carryInfo);
  addRecentProblem(userAnswer, isCorrect);
  updateScore();
}

function newExerciseTable() {
  numberATable = randomNumber(1, 12);
  numberBTable = randomNumber(1, 12);
  correctAnswerTable = numberATable * numberBTable;
  alreadyAnsweredTable = false;

  document.getElementById("exerciseTable").textContent =
    numberATable + " × " + numberBTable;

  document.getElementById("answerTable").value = "";
  document.getElementById("feedbackBoxTable").className = "feedback-box hidden";
  document.getElementById("feedbackTable").textContent = "";

  resetCat("resultCatTable");
}

function checkAnswerTable() {
  const input = document.getElementById("answerTable");
  const userAnswer = Number(input.value);

  if (input.value === "" || alreadyAnsweredTable) return;

  alreadyAnsweredTable = true;
  const isCorrect = userAnswer === correctAnswerTable;

  if (isCorrect) {
    correctCountTable++;
  } else {
    wrongCountTable++;
  }

  const box = document.getElementById("feedbackBoxTable");
  box.className = "feedback-box" + (isCorrect ? "" : " bad");

  document.getElementById("feedbackTable").textContent = isCorrect
    ? "Correct! Great job! 🎉"
    : "Incorrect. The answer was " + correctAnswerTable + ".";

  showCat("resultCatTable", isCorrect);
  updateScore();
}

function createTables() {
  const grid = document.getElementById("tablesGrid");

  for (let i = 1; i <= 12; i++) {
    const card = document.createElement("div");
    card.className = "table-card";

    const title = document.createElement("h2");
    title.textContent = i + " Times Table";
    card.appendChild(title);

    for (let j = 1; j <= 12; j++) {
      const row = document.createElement("div");
      row.textContent = i + " × " + j + " = " + (i * j);
      card.appendChild(row);
    }

    grid.appendChild(card);
  }
}

["answerDigit1", "answerDigit2", "answerDigit3", "answerDigit4"].forEach((id, index, boxes) => {
  const box = document.getElementById(id);

  box.addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9]/g, "");

    if (this.value.length > 1) {
      this.value = this.value.slice(-1);
    }

    if (this.value !== "" && index < boxes.length - 1) {
      document.getElementById(boxes[index + 1]).focus();
    }
  });

  box.addEventListener("keydown", function(event) {
    if (event.key === "Backspace" && this.value === "" && index > 0) {
      document.getElementById(boxes[index - 1]).focus();
    }

    if (event.key === "Enter") {
      checkAnswer3();
    }
  });
});

document.getElementById("carryHundreds").addEventListener("input", function() {
  this.value = this.value.replace(/[^0-9]/g, "");
  if (this.value.length > 1) this.value = this.value.slice(0, 1);
});

document.getElementById("carryTens").addEventListener("input", function() {
  this.value = this.value.replace(/[^0-9]/g, "");
  if (this.value.length > 1) this.value = this.value.slice(0, 1);
});

document.getElementById("answerTable").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    checkAnswerTable();
  }
});

createTables();
newExercise3();
newExerciseTable();
updateScore();


let divisionDividend;
let divisionDivisor;
let divisionQuotient;
let divisionAnswered = false;
let recentDivisions = [];

function clearDivisionInputs() {
  document.querySelectorAll("#divisionPractice .division-input").forEach(input => {
    if (!input.disabled) input.value = "";
  });
}

function getDivisionAnswer() {
  return Number(["q1", "q2", "q3"].map(id => document.getElementById(id).value || "0").join(""));
}

function newDivision() {
  divisionDivisor = randomNumber(2, 9);
  divisionQuotient = randomNumber(100, 999);
  divisionDividend = divisionDivisor * divisionQuotient;
  divisionAnswered = false;

  document.getElementById("divisionDivisor").textContent = divisionDivisor;
  document.getElementById("divisionDividend").textContent = divisionDividend;
  document.getElementById("divisionEquation").textContent = divisionDividend + " ÷ " + divisionDivisor;

  clearDivisionInputs();
  resetCat("divisionResultCat");

  document.getElementById("divisionWorkCheck").className = "work-check hidden";
  document.getElementById("divisionWorkCheck").innerHTML = "";

  document.getElementById("divisionFeedbackBox").className = "feedback-box hidden";
  document.getElementById("divisionFeedback").textContent = "";

  document.getElementById("divisionCheckCard").className = "card check-card";
  document.getElementById("divisionCheckTitle").textContent = "✅ Division Verification";
  document.getElementById("divisionCheckSubtitle").textContent = "Solve the division and press Check Answer.";
}

function addRecentDivision(userAnswer, isCorrect) {
  recentDivisions.unshift({
    text: divisionDividend + " ÷ " + divisionDivisor + " = " + userAnswer,
    isCorrect
  });

  recentDivisions = recentDivisions.slice(0, 5);

  const list = document.getElementById("divisionRecentList");
  list.innerHTML = "";

  recentDivisions.forEach(item => {
    const row = document.createElement("div");
    row.className = "recent-item " + (item.isCorrect ? "ok" : "bad");
    row.innerHTML = `<span>${item.text}</span><span>${item.isCorrect ? "✓" : "✕"}</span>`;
    list.appendChild(row);
  });
}

function showDivisionCheck(isCorrect, userAnswer) {
  const product = divisionQuotient * divisionDivisor;
  const box = document.getElementById("divisionWorkCheck");

  box.innerHTML = `
    <div class="division-check-card">
      <div class="division-check-line">${divisionDividend} ÷ ${divisionDivisor} = ${divisionQuotient}</div>
      <div class="division-check-line">${divisionQuotient} × ${divisionDivisor} = ${product}</div>
      <div class="division-check-line">${product} = ${divisionDividend} ${isCorrect ? "✔" : "✖"}</div>
    </div>

    <div class="carry-check ${isCorrect ? "ok" : "bad"}">
      Your answer: ${userAnswer}
      <br />
      Correct answer: ${divisionQuotient}
    </div>
  `;

  box.className = "work-check";
}

function checkDivision() {
  if (divisionAnswered) return;

  const userAnswer = getDivisionAnswer();
  const hasAnswer = ["q1", "q2", "q3"].some(id => document.getElementById(id).value !== "");

  if (!hasAnswer) return;

  divisionAnswered = true;

  const isCorrect = userAnswer === divisionQuotient;

  const card = document.getElementById("divisionCheckCard");
  const feedbackBox = document.getElementById("divisionFeedbackBox");
  const feedback = document.getElementById("divisionFeedback");

  card.className = "card check-card" + (isCorrect ? "" : " bad");
  document.getElementById("divisionCheckTitle").textContent = isCorrect ? "✅ Division Verification" : "❌ Division Verification";
  document.getElementById("divisionCheckSubtitle").textContent = "Let's check the division!";

  feedbackBox.className = "feedback-box" + (isCorrect ? "" : " bad");
  feedback.textContent = isCorrect
    ? "Great job! Your division is correct! 🎉"
    : "Oops! The correct answer is " + divisionQuotient + ".";

  showCat("divisionResultCat", isCorrect);
  showDivisionCheck(isCorrect, userAnswer);
  addRecentDivision(userAnswer, isCorrect);
}

document.querySelectorAll("#divisionPractice .division-input").forEach((input) => {
  input.addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9]/g, "");

    if (this.value.length > 1) {
      this.value = this.value.slice(-1);
    }
  });

  input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      checkDivision();
    }
  });
});

newDivision();
