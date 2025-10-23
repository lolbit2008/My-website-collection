const clicksEl = document.getElementById("clicks");
const clickerEl = document.getElementById("clicker");
const upgradeEl = document.getElementById("upgrade");
let upgradeCost = 50;
let clickerPower = 1;
let clicks = 0;
refreshScreen()

function refreshScreen() {
  clicksEl.textContent = clicks;
  upgradeEl.textContent = `Upgrade (${upgradeCost} Clicks)`;
};

clickerEl.addEventListener("click", function() {
  clicks += clickerPower;
  refreshScreen();
});

upgradeEl.addEventListener("click", function() {
  if (clicks >= upgradeCost) {
    clicks -= upgradeCost;
    upgradeCost *= 3;
    clickerPower *= 2;
    refreshScreen();
  }
});