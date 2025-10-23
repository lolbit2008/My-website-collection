let clicksEl = document.getElementById("clicks");
let clickerEl = document.getElementById("clicker");
let clicks = 0;
console.log(clickerEl);

function refreshScreen() {
  clicksEl.textContent = clicks;
};

clickerEl.addEventListener("click", function() {
  clicks++;
  refreshScreen();
});