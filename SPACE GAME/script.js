let score = 0;
const player = document.getElementById("player");
const scoreDisplay = document.getElementById("score");
const resources = document.getElementById("resources");

function spawnResource() {
  const res = document.createElement("div");
  res.className = "resource";
  res.style.left = Math.random() * 760 + "px";
  res.style.bottom = Math.random() * 360 + "px";
  resources.appendChild(res);

  res.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    res.remove();
  });
}

function activateOssicen() {
  alert("Ossicen aracı aktif! Uzak bölgelere gidiliyor...");
  for (let i = 0; i < 3; i++) spawnResource();
}

setInterval(spawnResource, 3000);