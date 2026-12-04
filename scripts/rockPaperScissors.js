// scripts/rockPaperScissors.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR005 — Rock Paper Scissors.
// Read the player's move from process.argv, generate a random move for the
// computer, decide the winner (or a draw) by the rules of the game, and print
// the result to the console.
//
// node scripts/rockPaperScissors.js rock
// # You chose rock. Computer chose scissors. You win!

// FR008 — Reject an invalid or missing move.
// If no move is given, or it isn't one of rock, paper or scissors, print a
// usage message instead of letting the program crash or silently guess.

const moves = ['rock', 'paper', 'scissors'];
const randomChoice = Math.floor(Math.random()*3);
const computerMove = moves[randomChoice];

const inputArray = process.argv.slice(2);
const humanMove = inputArray[0].toLowerCase();

let winner = '';
let message = '';

if (humanMove === computerMove) {
    winner = 'none';
} else {
    switch (humanMove) {
    case 'rock':
        if (computerMove === 'scissors') {
            winner = 'human';
        } else {
            winner = 'computer';
        }
        break;
    case 'paper':
        if (computerMove === 'rock') {
            winner = 'human';
        } else {
            winner = 'computer';
        }
        break;
    case 'scissors':
        if (computerMove === 'paper') {
            winner = 'human';
        } else {
            winner = 'computer';
        }
        break;
    }
}

switch (winner) {
    case 'human':
        message = 'You win!';
        break;
    case 'computer':
        message = 'You lose!';
        break;
    case 'none':
        message = 'You drew!'
        break;
}

console.log(`You chose ${humanMove}. Computer chose ${computerMove}. ${message}`);