const opponentHPEl = document.getElementById("opponentHP");
const playerHPEl = document.getElementById("playerHP");
let moves = [["tackle", "growl", "vine whip", "razor leaf"], ["scratch", "tackle", "growl", "ember"], ["tackle", "growl", "water gun", "hydro pump"]]
const move1El = document.getElementById("move1");
const move2El = document.getElementById("move2");
const move3El = document.getElementById("move3");
const move4El = document.getElementById("move4");
let types = ["grass", "fire", "water"]
let playerHP = 100;
let opponentHP = 100;
let playerNum = getRandomIntInclusive(0,2)
let opponentNum = getRandomIntInclusive(0,2)
let playerType = types[playerNum];
let opponentType = types[opponentNum];
let playerMoves = moves[playerNum];
let opponentMoves = moves[playerNum];
let playerDamage = 1;
let opponentDamage = 1;
refreshScreen();

function getRandomIntInclusive(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

function refreshScreen() {
  opponentHPEl.innerHTML = opponentHP;
  playerHPEl.innerHTML = playerHP;
  move1El.innerHTML = playerMoves[0];
  move2El.innerHTML = playerMoves[1];
  move3El.innerHTML = playerMoves[2];
  move4El.innerHTML = playerMoves[3];
};