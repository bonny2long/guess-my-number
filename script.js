'use strict';
console.log('Im grateful for all the opportunities I receive!');

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  const messageEl = document.querySelector('.message');
  const scoreEl = document.querySelector('.score');
  const numberEl = document.querySelector('.number');
  const bodyEl = document.querySelector('body');
  const highScoreEl = document.querySelector('.highscore');

  if (!guess) return setMessage('No Number Input ❌');

  if (guess === secretNumber) {
    handleWin();
  } else {
    handleGuess(guess);
  }

  function setMessage(msg) {
    messageEl.textContent = msg;
  }

  function updateScore() {
    score--;
    scoreEl.textContent = score;
  }
  //Logic to check the guess input
  function handleGuess(guess) {
    if (score > 1) {
      setMessage(guess > secretNumber ? 'Too high 📈' : 'Too Low 📉');
      updateScore();
    } else {
      setMessage('Game Over 😫');
      scoreEl.textContent = 0;
    }
  }
  //Logic for when you win game
  function handleWin() {
    setMessage('Correct Number! 🎉');
    numberEl.textContent = secretNumber;
    bodyEl.style.backgroundColor = '#60b247';
    numberEl.style.width = '30rem';

    if (score > highScore) {
      highScore = score;
      highScoreEl.textContent = highScore;
    }
  }
});

//Reset the game
document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});
