// Timer
const timerRef = document.querySelector(".timer");

let totalSecond = 1 * 60;
let intervalId = null;

const updateTimer = () => {
  const minutes = Math.floor(totalSecond / 60);
  const seconds = totalSecond % 60;

  timerRef.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  console.log(typeof minutes, typeof seconds);
};

if (intervalId !== null) return;

setInterval(() => {
  if (totalSecond === 30) {
    alert("Залишилося менше половини часу");
  }
  if (totalSecond === 0) {
    clearInterval(intervalId);
    intervalId = null;
    return;
  }
  totalSecond -= 1;
  updateTimer();
}, 1000);

updateTimer();

// Counter
const timeRef = document.querySelector(".timers");
const startRef = document.querySelector(".start-btn");

let time = 30 * 100; 
let timeId = null;

startRef.addEventListener("click", (evt) => {
  startRef.disabled = true;
  time = 30 * 100; 
  updateDisplay(time);
  timeRef.classList.remove("warning");

  timeId = setInterval(() => {
    time--;

    updateDisplay(time);

    if (time === 10 * 100) {
      timeRef.classList.add("warning");
    }

    if (time <= 0) {
      clearInterval(timeId);
      timeRef.textContent = "00:00";
      startRef.disabled = false;
    }
  }, 10); 
});

function updateDisplay(hundredths) {
  const seconds = Math.floor(hundredths / 100); 
  const centiSeconds = hundredths % 100; 
  timeRef.textContent =
    String(seconds).padStart(2, "0") +
    ":" +
    String(centiSeconds).padStart(2, "0");
}


