
// Select the cake container
const cake = document.querySelector(".cake");

// Function to create a candle dynamically
function createCandle(x, y) {
    const candle = document.createElement("div");
    candle.classList.add("candle");
    candle.style.left = `${x - 8}px`;   // Center candle
    candle.style.top = `${y - 50}px`; // Position above click point
    const flame = document.createElement("div");
    flame.classList.add("flame");
    candle.appendChild(flame);
    cake.appendChild(candle);
}
// Add candle on cake click
cake.addEventListener("click", (e) => {
    const rect = cake.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // Restrict candle placement within cake area
    if (y < 100) {
        createCandle(x, y);
    }
});
// Function to blow out all flames
function blowOutCandles() {
    document.querySelectorAll(".flame").forEach(flame => {
        flame.style.display = "none";  // hide flame
    });
    launchConfetti();
    playMusic();
}
// --- Microphone setup for blowing detection ---
async function setupMicrophone() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioCtx = new AudioContext();
        const analyser = audioCtx.createAnalyser();
        const mic = audioCtx.createMediaStreamSource(stream);
        mic.connect(analyser);
        analyser.fftSize = 256;
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        function detectBlow() {
            analyser.getByteFrequencyData(dataArray);
            let volume = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
            // Adjust threshold if needed
            if (volume > 60) {
                blowOutCandles();
            }
            requestAnimationFrame(detectBlow);
        }
        detectBlow();
    } catch (err) {
        console.error("Microphone access denied:", err);
    }
}
setupMicrophone();

// Function to launch confetti
const confettiContainer = document.getElementById("confetti-container");
function launchConfetti() {
    const confettiCounter = 250;
    for (let i = 0; i < confettiCounter; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = 2 + (Math.random() * 3) + "s";
        confetti.style.backgroundColor =
            ["#ff0", "#0f0", "#0ff", "#f0f", "#f00", "#00f"][Math.floor(Math.random() * 6)];
        confettiContainer.appendChild(confetti);
        setTimeout(() => confetti.remove(), 6000);
    }
}


// for music playback
const audio = new Audio("happy_birthday.mp3"); // put your audio file in project folder

function playMusic() {
    audio.play().catch(err => {
        console.log("Autoplay prevented, user must interact first:", err);
    });
}