'use strict';
console.log('I can do hard things!');

const secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
const displayNumber = function (number) {
  document.querySelector('.number').textContent = number;
};

const changeBackgroundColor = function (color) {
  document.querySelector('body').style.backgroundColor = color;
};

const changeStyling = function (style) {
  document.querySelector('.number').style.width = style;
};

const changeTheScore = function (score) {
  document.querySelector('.score').textContent = score;
};

document.querySelector('.check').addEventListener('click', () => {
  const guess = +document.querySelector('.guess').value;
  //When theres no input!
  if (!guess) {
    displayMessage('Input a Number please');
    //When the player wins!
  } else if (guess === secretNumber) {
    displayMessage('Correct Number');
    displayNumber(secretNumber);
    changeBackgroundColor('#60b347');
    changeStyling('30rem');

    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }

    //When the guess is low
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(
        guess > secretNumber ? 'Number Too High!' : 'Number Too Low!'
      );
      score--;
      changeTheScore(score);
    } else {
      displayMessage('You Lost The Game');
      changeTheScore(0);
    }
  }
});

//Game reset!
document.querySelector('.again').addEventListener('click', () => {
  score = 20;
  displayMessage('Start guessing...');
  changeTheScore(score);
  document.querySelector('.guess').value = '';
  displayNumber('?');
  changeBackgroundColor('#222');
  changeStyling('15rem');
});

// let colorMode = 'light';

// const moodEl = document.querySelector('.mood');
// const colorChangerBtn = document.querySelector('.changer');
// const bodyEl = document.querySelector('body');

// colorChangerBtn.addEventListener('click', function () {
//   // Grab the current
//   const currentMood = moodEl.textContent;
//   console.log(currentMood);

//   if (colorMode === 'light') {
//     bodyEl.style.backgroundColor = 'pink';
//     moodEl.textContent = 'I am feeling HAPPY!';
//     colorMode = 'dark';
//   } else {
//     colorMode = 'light';
//     bodyEl.style.backgroundColor = 'red';
//     moodEl.textContent = 'I am feeling neutral.';
//   }

//   if (currentMood.includes('neutral')) {
//     bodyEl.style.backgroundColor = '#FFD700';
//     moodEl.textContent = 'I am feeling HAPPY!';
//     colorChangerBtn.textContent = 'RESET';
//     console.log(currentMood);
//   } else {
//     bodyEl.style.backgroundColor = '#000';
//     moodEl.textContent = 'I am feeling neutral.';
//     colorChangerBtn.textContent = 'Change My Mood';
//     console.log(currentMood);
//   }
// });
