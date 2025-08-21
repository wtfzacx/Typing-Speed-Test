
const TEXT_BANK = [
  "the quick brown fox jumps over the lazy dog.",
  "typing fast requires practice and consistency.",
  "coding is fun when you solve real problems.",
  "never stop learning new programming skills.",
  "accuracy is more important than pure speed.",
  "javascript brings life to websites and apps.",
  "html builds the structure of every webpage.",
  "css adds style, color, and layout to content.",
  "practice daily to improve your typing speed.",
  "errors happen, but correcting them is key.",
  "small progress every day leads to success.",
  "reading code helps you understand logic better.",
  "debugging teaches you patience and attention.",
  "typing games are fun and educational tools.",
  "the internet connects people all over the world.",
  "focus on rhythm rather than rushing your words.",
  "healthy posture improves typing performance.",
  "technology evolves faster than we expect.",
  "consistency beats intensity over the long run.",
  "a programmer's best skill is problem solving.",
  "typing challenges your brain and coordination.",
  "the keyboard is your main tool for coding.",
  "learning algorithms improves logical thinking.",
  "speed without accuracy is meaningless in typing.",
  "every mistake is a step toward improvement.",
  "discipline is the bridge between goals and results.",
  "practice typing with both hands properly placed.",
  "shortcuts save time for professional typists.",
  "good habits lead to better productivity.",
  "knowledge grows when shared with others.",
  "artificial intelligence changes daily life.",
  "typing is a modern essential skill for everyone.",
  "hard work pays off in coding and in typing.",
  "patience and persistence lead to mastery.",
  "every programmer starts with a simple hello world.",
  "small bugs sometimes cause big problems.",
  "typing faster helps complete tasks quickly.",
  "the best way to learn is by doing projects.",
  "stay calm under pressure and type steadily.",
  "coding challenges help sharpen your skills.",
  "a great coder is also a great learner.",
  "practice typing paragraphs, not only words.",
  "errors can teach you better than success.",
  "speed typing competitions are exciting events.",
  "your brain adapts when you type consistently.",
  "technology shapes the future of humanity.",
  "discipline and focus are keys to excellence.",
  "learning is a lifelong journey for everyone.",
  "start small, but think big in programming.",
  "confidence comes after constant practice."
];


const wordsEl = document.getElementById("words");
const caretEl = document.getElementById("caret");
const inputEl = document.getElementById("ghostInput");

const wpmEl = document.getElementById("wpm");
const accEl = document.getElementById("accuracy");
const errEl = document.getElementById("errors");
const timeEl = document.getElementById("time");

const btnNew = document.getElementById("newText");
const btnRestart = document.getElementById("restart");
const btnStart = document.getElementById("time30"); 


let target = "";
let idx = 0;
let errors = 0;
let startTime = null;
let timer = null;
let time = 30; 
let isRunning = false;


const pickText = () => TEXT_BANK[Math.floor(Math.random() * TEXT_BANK.length)];

function renderText(text) {
  wordsEl.innerHTML = "";
  [...text].forEach(ch => {
    const span = document.createElement("span");
    span.textContent = ch;
    span.className = "char";
    wordsEl.appendChild(span);
  });
  caretEl.style.left = "0px";
  caretEl.style.top = "10px";
}

function loadNewText() {
  target = pickText();
  idx = 0;
  renderText(target);
}


function startTimer() {
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    if (time > 0) {
      time--;
      timeEl.textContent = time;
    } else {
      clearInterval(timer);
      isRunning = false;
      inputEl.blur();
    }
  }, 1000);
}


function updateStats() {
  const elapsed = (Date.now() - startTime) / 1000 / 60; 
  const wordsTyped = idx / 5;
  const wpm = elapsed > 0 ? Math.round(wordsTyped / elapsed) : 0;
  const accuracy = idx > 0 ? Math.round(((idx - errors) / idx) * 100) : 100;

  wpmEl.textContent = wpm;
  accEl.textContent = accuracy + "%";
  errEl.textContent = errors;
}


inputEl.addEventListener("keydown", e => {
  if (!isRunning) {
    isRunning = true;
    startTime = Date.now();
    startTimer();
  }

  const chars = wordsEl.querySelectorAll(".char");

  if (e.key.length === 1) {
    
    if (e.key === target[idx]) {
      chars[idx].classList.add("correct");
      idx++;

     
      if (idx < chars.length) {
        const rect = chars[idx].getBoundingClientRect();
        const parentRect = wordsEl.getBoundingClientRect();
        caretEl.style.left = rect.left - parentRect.left + "px";
        caretEl.style.top = rect.top - parentRect.top + "px";
      }

      updateStats();

      
      if (idx === target.length) {
        time += 20;
        timeEl.textContent = time;

        setTimeout(() => {
          loadNewText();
          idx = 0;
          errors = 0;
          updateStats();
          inputEl.focus();
        }, 500);
      }
    } else {
      
      errors++;
      updateStats();
    }
  }

  
  if (e.key === "Backspace" && idx > 0) {
    idx--;
    chars[idx].classList.remove("correct");
    updateStats();

    const rect = chars[idx].getBoundingClientRect();
    const parentRect = wordsEl.getBoundingClientRect();
    caretEl.style.left = rect.left - parentRect.left + "px";
    caretEl.style.top = rect.top - parentRect.top + "px";
  }

  e.preventDefault(); 
});


btnNew.addEventListener("click", () => {
  loadNewText();
  idx = 0;
  errors = 0;
  updateStats();
  inputEl.focus();
});

btnRestart.addEventListener("click", () => {
  time = 30;
  timeEl.textContent = time;
  errors = 0;
  idx = 0;
  isRunning = false;
  if (timer) clearInterval(timer);
  wpmEl.textContent = "0";
  accEl.textContent = "100%";
  errEl.textContent = "0";
  loadNewText();
  inputEl.focus();
});


btnStart.textContent = "Start";
btnStart.addEventListener("click", () => {
  time = 30;
  timeEl.textContent = time;
  errors = 0;
  idx = 0;
  isRunning = false;
  if (timer) clearInterval(timer);
  loadNewText();
  updateStats();
  inputEl.focus();
});


loadNewText();
inputEl.focus(); 




