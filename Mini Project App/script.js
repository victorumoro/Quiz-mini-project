//delaring my variables to select the elements from the DOM
const startBtnEl = document.getElementById('start-btn');
const buttonEl = document.querySelectorAll('.btn');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options-box');
const nextbtnEl = document.querySelector('.next-btn');
const scoredisplayEl = document.getElementById('score-display');

//creating an array of objects to store my questions, options and correct answer index
const questions = [
  {
	question: 'Which language runs in a web browser?',
    option: ['Java', 'C', 'JavaScript'],
    correct: 2
  },
  {
    question: 'What does CSS stand for?',
    option: ['Cascading Style Sheets', 'Creative Style System', 'Computer Styled Sections'],
    correct: 0
  },
  {
    question: 'Which HTML tag is used to create a hyperlink?',
    option: ['<link>', '<a>', '<href>'],
    correct: 1
  },
  {
    question: 'Which company developed Java?',
    option: ['Microsoft', 'Sun Microsystems', 'Google'],
    correct: 1
  },
  {
    question: 'What does JSON stand for?',
    option: ['JavaScript Object Notation', 'Java Source Open Network',],
    correct: 0
  },
  {
    question: 'Which symbol is used for comments in JavaScript?',
    option: ['//', '<!-- -->', '/* */'],
    correct: 0
  },
  {
    question: 'Which HTML attribute is used to define inline styles?',
    option: [ 'style', 'font', 'styles'],
    correct: 1
  },
  {
    question: 'Which method is used to select an element by ID in JavaScript?',
    option: ['getElementById()', 'querySelector()', 'getElementsByClassName()'],
    correct: 0
  },
  {
    question: 'Which protocol is used to transfer web pages?',
    option: ['FTP', 'SMTP', 'HTTP',],
    correct: 2
  },
  {
    question: 'Which HTML tag is used to display images?',
    option: ['<img>', '<image>', '<src>',],
    correct: 0
  },
  {
    question: 'Which CSS property controls text size?',
    option: ['font-style', 'text-size', 'font-size',],
    correct: 2
  },
  {
    question: 'Which JavaScript keyword declares a constant?',
    option: ['let', 'var', 'const', ],
    correct: 2
  },
  {
    question: 'Which HTML tag is used for the largest heading?',
    option: ['<h6>', '<h1>', '<head>',],
    correct: 1
  },
  {
    question: 'Which operator is used to compare both value and type in JavaScript?',
    option: ['==', '===', '!=='],
    correct: 1
  },
  {
    question: 'Which CSS property changes the background color?',
    option: ['color', 'background-color', 'background'],
    correct: 1
  }
];

//declaring my variables to keep track of the current question index and the live score
let currentIndex = 0;
let liveScores = 0;

//function to start the quiz and display the first question and options
function startQuiz(){
questionEl.textContent = questions[currentIndex].question;
//using the forEach to loop through the current index of  question array
function selectAnswer(index){
if(index === questions[currentIndex].correct){
liveScores++;
scoredisplayEl.textContent = `You Score: ${liveScores}`;}
}

questions[currentIndex].option.forEach(function(optText, index){
buttonEl[index].onclick = ()=> selectAnswer(index);
if(buttonEl[index]){
buttonEl[index].style.background = '';
buttonEl [index].textContent = optText;

buttonEl[index].addEventListener('click',function(btn){  
//disable the rest of the answer button options after clicking
buttonEl.forEach(function(btn){
btn.disabled = true;
});
if(index === questions[currentIndex].correct){
return buttonEl[index].style.background = 'green';
}else{return buttonEl[index].style.background = 'red';}
 });
 }
 });
}


//start button event listener to next the quiz
nextbtnEl.addEventListener('click', function(){
 //increase the next button onclick
  currentIndex++;
  
//undisable rest of the options after clicking 
  buttonEl.forEach(function(btn){
   btn.disabled = false;
   });
  
  //using the forEach to loop through the current index of  question array
  questionEl.textContent = questions[currentIndex].question;
  questions[currentIndex].option.forEach(function(optText, index){
  if(buttonEl[index]){
  buttonEl[index].textContent = optText;
  buttonEl[index].style.background = '';
  }
   buttonEl[index].style.backgrouns = 'green';
   buttonEl[index].style.background = '';
  });
  
  });
  
  
//change next button background color after clicking start button
startBtnEl.addEventListener('click',function(){
  nextbtnEl.style.background = 'yellow';
  nextbtnEl.style.color = 'black';
});
