let counter = 0;
let auto = false;
let interval;

const counterEl = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const autoBtn = document.getElementById("auto");

function updateUI() {
  counterEl.textContent = counter;

  
  counterEl.classList.remove('heart-pulse');
  void counterEl.offsetWidth; 
  counterEl.classList.add('heart-pulse');
}

increaseBtn.addEventListener("click", () => { counter++; updateUI(); });
decreaseBtn.addEventListener("click", () => { counter--; updateUI(); });
resetBtn.addEventListener("click", () => { counter = 0; updateUI(); });

autoBtn.addEventListener("click", () => {
  auto = !auto;
  if (auto) {
    interval = setInterval(() => { counter++; updateUI(); }, 700);
    autoBtn.textContent = "geumanhae ( ` ᴖ ´ )";
  } else {
    clearInterval(interval);
    autoBtn.textContent = "lanjut, kah?";
  }
});

const music = document.getElementById("background-music");
const playBtn = document.getElementById("play-music");
const pauseBtn = document.getElementById("pause-music");

playBtn.addEventListener("click", () => music.play());
pauseBtn.addEventListener("click", () => music.pause());
