
const opponentHPEl = document.getElementById("opponentHP");
const playerHPEl = document.getElementById("playerHP");
let moves = [
  ["tackle", "growl", "vine whip", "razor leaf"], 
  ["scratch", "tackle", "growl", "ember"], 
  ["tackle", "growl", "water gun", "hydro pump"]
]
let types = ["grass", "fire", "water"]
const movesEl = document.querySelectorAll(".moves")

let player = {
  "Hp" : 100,
  "Num" : GetRandom(),
  "Type" : "",
  "Moves" : "",
  "Damage" : 1
}
player.Type = types[player.Num]
player.Moves = moves[player.Num]
let opponent = {
  "Hp" : 100,
  "Num" : GetRandom(),
  "Type" : "",
  "Moves" : "",
  "Damage" : 1
}
opponent.Type = types[opponent.Num]
opponent.Moves = moves[opponent.Num]
refreshScreen();

function GetRandom() {
  return Math.floor(Math.random() * moves.length)
};

function refreshScreen() {
  opponentHPEl.innerHTML = opponent.Hp;
  playerHPEl.innerHTML = player.Hp;
  movesEl.forEach(move => {
    move.innerHTML = player.Moves[move.value - 1]
  })

};


