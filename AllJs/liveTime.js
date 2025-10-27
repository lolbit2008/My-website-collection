const liveEl = document.getElementById("liveEl");

function updateTime() {
    const now = new Date();
    liveEl.textContent = `Live Time: ${now.toLocaleTimeString()}`;
}
setInterval(updateTime, 1000);