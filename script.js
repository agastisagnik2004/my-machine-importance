let noClickCount = 0;

const noMessages = [
    "Why",
    "Kano",
    "amar doirjjo check koris na",
    "Try again",
    "ai jonno toke time diyechilam",
    "tui jotoi chesta kor tor na bola jabe na ",
    "Keep trying! Sweet heart",
    "You can't catch me! khub sokh no boler "
];

const noBtnEl = document.getElementById("noBtn");
const messageEl = document.getElementById("message");

// Make the no button move away on hover and click
function moveButton() {
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;

    noBtnEl.style.position = "relative";
    noBtnEl.style.transition = "all 0.3s ease-out";
    noBtnEl.style.transform = `translate(${randomX}px, ${randomY}px)`;

    hasMovedOnce = true;
}

// Move on mouseover/hover
noBtnEl.addEventListener("mouseover", () => {
    moveButton();
    showNextMessage();
});

// Move on click
noBtnEl.addEventListener("click", (e) => {
    moveButton();
    showNextMessage();
});

// Move on touch (mobile)
noBtnEl.addEventListener("touchstart", () => {
    moveButton();
    showNextMessage();
});

// Show next message
function showNextMessage() {
    if (noClickCount < noMessages.length) {
        messageEl.innerText = noMessages[noClickCount];
        noClickCount++;
    } else {
        messageEl.innerText = "Ei ber yes bole dakh ekber ";
    }
}

document.getElementById("yesBtn").addEventListener("click", () => {
    // Hide buttons
    document.querySelector(".buttons").style.display = "none";

    // Create animated message container
    const animatedMsg = document.createElement("div");
    animatedMsg.id = "animatedMessage";
    animatedMsg.innerHTML = "E hui na asli bat ei ber line e asechis bha I am proud of you";
    animatedMsg.style.cssText = `
        font-size: 36px;
        font-weight: bold;
        color: #ff1493;
        text-align: center;
        margin: 30px 0;
        animation: popIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55), 
                   bounce 2s ease-in-out infinite,
                   glow 2s ease-in-out infinite;
        text-shadow: 0 0 20px rgba(255, 20, 147, 0.6);
    `;

    messageEl.parentNode.insertBefore(animatedMsg, messageEl.nextSibling);

    // Create hearts burst effect
    createHeartBurst();

    setTimeout(() => {
        window.location.href = "page2.html";
    }, 4000);
});

// Heart burst animation
function createHeartBurst() {
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.cssText = `
            position: fixed;
            font-size: 30px;
            left: 50%;
            top: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: heartBurst 2s ease-out forwards;
            animation-delay: ${i * 0.1}s;
            --tx: ${(Math.random() - 0.5) * 300}px;
            --ty: ${(Math.random() - 0.5) * 300}px;
        `;
        document.body.appendChild(heart);
    }
}
