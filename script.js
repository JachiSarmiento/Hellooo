const button = document.getElementById("decorateBtn");
const cake = document.querySelector(".cake");
const scene = document.querySelector(".cake-scene");
const messageBox = document.getElementById("messageBox");
const closeBtn = document.getElementById("closeBtn");
const returnBtn = document.getElementById("returnBtn");
const greeting = document.getElementById("greeting");
const candleContainer = document.getElementById("candleContainer");
let decorated = false;

const heartColors = ["#d47bb3", "#c77ddb", "#d0a5e1", "#e8a7d4", "#e5b8e1"];

function createHeart(x, y, color) {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.style.color = color;
  heart.textContent = "♥";
  return heart;
}

function decorateCake() {
  if (decorated) {
    messageBox.classList.remove("hidden");
    return;
  }

  const positions = [
    { x: -40, y: 20 },
    { x: 270, y: 15 },
    { x: -50, y: 90 },
    { x: 290, y: 85 },
    { x: -45, y: 160 },
    { x: 285, y: 155 },
    { x: -30, y: 200 },
    { x: 260, y: 210 },
    { x: 50, y: 240 },
    { x: 170, y: 245 },
    { x: 110, y: -40 },
    { x: -80, y: 120 },
    { x: 330, y: 130 },
    { x: -70, y: 30 },
    { x: 340, y: 50 },
    { x: -90, y: 180 },
    { x: 350, y: 160 },
    { x: 10, y: -30 },
    { x: 260, y: -20 },
    { x: -20, y: 280 },
    { x: 260, y: 300 },
    { x: 60, y: 310 },
    { x: 180, y: 320 },
    { x: -60, y: 250 },
    { x: 310, y: 270 },
  ];

  positions.forEach((pos, index) => {
    const color = heartColors[index % heartColors.length];
    scene.appendChild(createHeart(pos.x, pos.y, color));
  });

  // Replace candle with 20
  candleContainer.innerHTML = '<span class="candle-number">20</span>';
  
  greeting.textContent = "HAPPY BIRTHDAY CHRISTINE";
  decorated = true;
  button.textContent = "Press again";
}

function closeMessage() {
  messageBox.classList.add("hidden");
}

function returnToStart() {
  messageBox.classList.add("hidden");
  // Remtore candle
  candleContainer.innerHTML = '<div class="flame"></div><div class="candle-stick"></div>';
  // Resove all hearts
  const hearts = document.querySelectorAll(".heart");
  hearts.forEach(heart => heart.remove());
  // Reset greeting and button
  greeting.textContent = "";
  button.textContent = "Press";
  button.disabled = false;
  decorated = false;
  // Scroll to top to ensure full view
  window.scrollTo(0, 0);
}

button.addEventListener("click", decorateCake);
closeBtn.addEventListener("click", closeMessage);
returnBtn.addEventListener("click", closeMessage);
messageBox.addEventListener("click", (e) => {
  if (e.target === messageBox) {
    closeMessage();
  }
});
