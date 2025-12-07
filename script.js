console.log('script.js is initializing...')

const question = document.querySelector(".question");
const optionA = document.querySelector(".option1");
const optionB = document.querySelector(".option2");
const optionC = document.querySelector(".option3");
const optionD = document.querySelector(".option4");
const optionall = document.querySelectorAll(".optionall");
const number = document.querySelector(".number");
const timer = document.querySelector(".timer");
const currentscore = document.querySelector(".currentscore");
const highscoreboard = document.querySelector(".highscore");
const resethighscore = document.querySelector(".resethighscore svg");
const quizreset = document.querySelector(".quizreset svg");
const ball = document.querySelector(".ball");
const boundarycontainer = document.querySelector(".boundarycontainer");
const questioncontainer = document.querySelector(".questioncontainer");
const quizname = document.querySelector(".tapiq");
const darkmodetoggle = document.querySelector(".darkmodetoggle p");
const slider = document.querySelector(".sliderbox");
const next = document.querySelector(".next button");
const achievedscore = document.querySelector(".achievedscore");
const storedhighscore = document.querySelector(".storedhighscore");
const dimbox = document.querySelector(".dimbox");
const endingcontainer = document.querySelector(".endingcontainer");
const playagain = document.querySelector('.playagain button');
const highscoreprev = document.querySelector(".highscoreprev");
const startingcontainer = document.querySelector('.startingcontainer');
const start = document.querySelector(".start button");
const quizendh1 = document.querySelector(".quizendh1 h1");
const quiznamestart = document.querySelector(".quiznamestart h1");
let currentquestionIndex = 0;
let currentquestionserialnumber = 1;
let timerinterval; 3
let scores = 0;
let highscore = localStorage.getItem('highscore') || 0;
let savedmode = localStorage.getItem('mode');
if (savedmode === 'dark') {
  applydarkmode()
}
highscoreboard.innerHTML = `High Score : ${highscore}`;
highscoreprev.innerHTML = `HighScore : ${highscore}`;
const questionanswerset = [
  {
    question: `What does document.getElementById("id") return?`,
    options: ["A: A NodeList", "B: An array", "C: A single element", "D: A CSS selector"],
    answer: "C: A single element"
  },
  {
    question: "Which method selects the first matching element?",
    options: ["A: querySelectorAll()", "B: getElementsByClassName()", "C: querySelector()", "D: getElementsByTagName()"],
    answer: "C: querySelector()"
  },
  {
    question: "How do you change text inside an element?",
    options: ["A: element.changeText()", `B: element.innerHTML = ""`, "C: document.write()", "D: element.modify()"],
    answer: `B: element.innerHTML = ""`
  },
  {
    question: "What does querySelectorAll() return?",
    options: ["A: Array", "B: NodeList", "C: HTMLCollection", "D: Object"],
    answer: "B: NodeList"
  },
  {
    question: "How do you create a new DOM element?",
    options: ["A: document.newElement()", `B:document.createElement("div")`, `C: document.create("div")`, "D: new div()"],
    answer: `B:document.createElement("div")`
  },
  {
    question: "How do you add a class to an element?",
    options: [`A: element.classList.add("class")`, `B: element.add("class")`, `C: element.style.add("class")`, `D: element.pushClass("class")`],
    answer: `A: element.classList.add("class")`
  },
  {
    question: "How do you append a child element?",
    options: ["A: parent.insert(child)", "B: parent.addElement(child)", "C: parent.appendChild(child)", "D: parent.join(child)"],
    answer: "C: parent.appendChild(child)"
  },
  {
    question: "How do you remove a clicked element from the DOM?",
    options: ["A: element.delete()", "B: element.removeChild()", "C: DOM.removeElement()", "D: element.remove()"],
    answer: "D: element.remove()"
  },
  {
    question: "What does event bubbling do?",
    options: ["A: Event moves from parent → child", "B: Stops event listeners", "C: Event moves from child → parent", "D: Duplicates events"],
    answer: "C: Event moves from child → parent"
  },
  {
    question: `What does localStorage.setItem("score", 10) do?`,
    options: ["A: Saves data temporarily", "B: Saves data until tab closes", "C: Saves data until tab closes", "D: Saves data only when online"],
    answer: "B: Saves data until tab closes"
  }
]

function countdown() {
  clearInterval(timerinterval);
  let countdowns = 30
  timerinterval = setInterval(() => {
    timer.innerHTML = `Timer: ${countdowns}s`;
    countdowns--;

    if (countdowns < 0) {
      clearInterval(timerinterval);
      timer.innerHTML = `Times up !`
      timer.style.color = 'red'
      optionall.forEach(opt => {
        if (opt.textContent === questionanswerset[currentquestionIndex].answer) {
          opt.classList.add('correct');
        } else {
          opt.classList.add('wrong');
        }
        opt.style.pointerEvents = "none";
      });
    }
  }, 1000)
}

function applydarkmode() {
  ball.classList.add('darkmode');
  ball.classList.remove('defaultmode')
  localStorage.setItem('mode', 'dark')
  document.body.style.backgroundColor = '#121212';
  boundarycontainer.classList.add('bcdarkmode');
  questioncontainer.classList.add("qcdarkmode");
  timer.classList.add("whitedarkmode");
  number.classList.add("whitedarkmode");
  question.classList.add("whitedarkmode");
  resethighscore.classList.add('svgdarkmode');
  quizreset.classList.add('svgdarkmode');
  quizname.classList.add('h1darkmode');
  highscoreboard.classList.add("whitedarkmode");
  currentscore.classList.add("whitedarkmode");
  darkmodetoggle.classList.add("whitedarkmode");
  slider.classList.add('slidedarkmode');
  ball.classList.add("bgcodarkmode");
  next.classList.add("buttondarkmode");
  optionA.classList.add('optiondarkmode');
  optionB.classList.add('optiondarkmode');
  optionC.classList.add('optiondarkmode');
  optionD.classList.add('optiondarkmode');
  endingcontainer.classList.add('enddarkmode');
  quizendh1.classList.add("darkmodeh1");
  achievedscore.classList.add('endarkmode');
  storedhighscore.classList.add("endarkmode");
  playagain.classList.add('darkmodeendbutton');
  highscoreprev.classList.add('dmhs');
  startingcontainer.classList.add("darkmodestartcon");
  start.classList.add('darkmodestart');
  quiznamestart.classList.add('darkmodeh1start');
}

function questionloader() {
  const questionset = questionanswerset[currentquestionIndex];

  question.innerHTML = questionset.question;
  optionall.forEach((choice, index) => {
    choice.innerHTML = questionset.options[index]
  });
}

start.addEventListener('click', () => {
  startingcontainer.classList.add('disappear');
  dimbox.classList.add('disappear');
  optionall.forEach(option => {
    option.addEventListener('click', () => {
      console.log('optionclicked', option.textContent)
      optionall.forEach(opt => {
        if (opt.textContent === questionanswerset[currentquestionIndex].answer) {
          opt.classList.add('correct');
        } else {
          opt.classList.add('wrong');
        }
        opt.style.pointerEvents = "none";
      });
      if (option.textContent === questionanswerset[currentquestionIndex].answer) {
        scores += 10;
        currentscore.innerHTML = `Score : ${scores}`;
        clearInterval(timerinterval);
      } else {
        clearInterval(timerinterval);
      }
      if (scores > highscore) {
        highscore = scores;
        localStorage.setItem('highscore', highscore)
        highscoreboard.innerHTML = `High Score : ${highscore}`
      }
    })
    number.innerHTML = currentquestionserialnumber;
    countdown()
  });

  questionloader();
})

next.addEventListener('click', () => {
  currentquestionIndex++;
  currentquestionserialnumber++;
  if (currentquestionIndex < questionanswerset.length) {
    questionloader()
    countdown()
    optionall.forEach(option => {
      number.innerHTML = currentquestionserialnumber;
      option.classList.remove("correct", "wrong");
      option.style.pointerEvents = 'auto';
    })
  } else {
    console.log("quiz completed");
    next.style.cursor = 'not-allowed';
    achievedscore.innerHTML = `Score : ${scores}`;
    storedhighscore.innerHTML = `HighScore : ${highscore}`;
    endingcontainer.classList.add('appear');
    dimbox.classList.remove("disappear");
  }
})


resethighscore.addEventListener('click', () => {
  localStorage.removeItem('highscore');
  highscore.innerHTML = `High Score : 0`;
  location.reload();
});

quizreset.addEventListener('click', () => {
  location.reload();
});


ball.addEventListener('click', () => {
  if (ball.classList.contains('darkmode')) {
    ball.classList.remove('darkmode');
    ball.classList.add('defaultmode');
    localStorage.setItem('mode', 'light')
    document.body.style.backgroundColor = 'rgb(67, 112, 87)';
    boundarycontainer.classList.remove('bcdarkmode');
    questioncontainer.classList.remove("qcdarkmode");
    timer.classList.remove("whitedarkmode");
    number.classList.remove("whitedarkmode");
    question.classList.remove("whitedarkmode");
    resethighscore.classList.remove('svgdarkmode')
    quizreset.classList.remove('svgdarkmode')
    quizname.classList.remove('h1darkmode')
    highscoreboard.classList.remove("whitedarkmode");
    currentscore.classList.remove("whitedarkmode");
    darkmodetoggle.classList.remove("whitedarkmode");
    slider.classList.remove('slidedarkmode')
    ball.classList.remove("bgcodarkmode");
    next.classList.remove("buttondarkmode");
    optionA.classList.remove('optiondarkmode')
    optionB.classList.remove('optiondarkmode')
    optionC.classList.remove('optiondarkmode')
    optionD.classList.remove('optiondarkmode')
    highscoreprev.classList.remove('dmhs');
    startingcontainer.classList.remove("darkmodestartcon");
    start.classList.remove('darkmodestart');
    quiznamestart.classList.remove('darkmodeh1start');
    /* Ending darkmode fix*/
    endingcontainer.classList.remove('enddarkmode');
    quizendh1.classList.remove('darkmodeh1');
    achievedscore.classList.remove('endarkmode');
    storedhighscore.classList.remove('endarkmode');
    playagain.classList.remove('darkmodeendbutton');
  } else {
    applydarkmode();
    localStorage.setItem('mode', 'dark');
  }
});

playagain.addEventListener("click", () => {
  location.reload();
  endingcontainer.classList.remove('appear');
  startingcontainer.classList.add('appear');
});
