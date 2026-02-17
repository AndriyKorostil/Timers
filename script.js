let totalMinutes = 60;
let seconds = 0;

const timer1 = document.getElementById("timer1");
const message1 = document.getElementById("message1");

function updateTimer1() {
  if (seconds === 0) {
    if (totalMinutes === 0) {
      clearInterval(interval1);
      timer1.textContent = "Час вийшов!";
      return;
    }
    totalMinutes--;
    seconds = 59;
  } else {
    seconds--;
  }

  timer1.textContent =
    `${String(totalMinutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  if (totalMinutes === 30 && seconds === 0) {
    message1.textContent = "⚠ Залишилось менше половини часу!";
  }
}

const interval1 = setInterval(updateTimer1, 1000);

const timer2 = document.getElementById("timer2");
const startBtn = document.getElementById("startBtn");

let duration = 30000; // 30 секунд
let startTime;
let interval;

startBtn.addEventListener("click", () => {
  startBtn.disabled = true;
  startTime = Date.now();

  interval = setInterval(() => {
    let elapsed = Date.now() - startTime;
    let remaining = duration - elapsed;

    if (remaining <= 0) {
      clearInterval(interval);
      timer2.textContent = "0.000";
      startBtn.disabled = false;
      alert("Час вийшов!");
      return;
    }

    timer2.textContent = (remaining / 1000).toFixed(3);

    if (remaining <= 10000) {
      timer2.classList.add("animate");
    }
  }, 10);
});
