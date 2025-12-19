let time = 0; // in seconds
let interval = null;
let running = false;

const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

function updateDisplay() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    timeDisplay.textContent = 
        `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}

function start() {
    if (!running) {
        running = true;
        interval = setInterval(() => {
            time++;
            updateDisplay();
        }, 1000);
    }
}

function stop() {
    running = false;
    clearInterval(interval);
}

function reset() {
    stop();
    time = 0;
    updateDisplay();
}

startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);
