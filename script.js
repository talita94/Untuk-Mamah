function startSurprise() {
    document.getElementById("opening").classList.add("hidden");
    document.getElementById("content").classList.remove("hidden");

    let music = document.getElementById("music");
    music.play();

    launchConfetti();
}

function showLove() {
    document.getElementById("loveMessage").classList.remove("hidden");
}

function launchConfetti() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 3,
            spread: 70,
            origin: { y: 0.6 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

const birthday = new Date("2026-02-14").getTime();

const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = birthday - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("countdown").innerHTML =
        "Menuju hari ulang tahun: " + days + " hari lagi 🎉";

}, 1000);

function showLove() {
    document.getElementById("hugText").classList.remove("hidden");
    document.getElementById("hugAnimation").classList.remove("hidden");
    document.getElementById("openLetterBtn").classList.remove("hidden");
}

function openLetter() {
    document.getElementById("letterPopup").classList.remove("hidden");
}

function closeLetter() {
    document.getElementById("letterPopup").classList.add("hidden");
}

function openEnvelope() {
    document.getElementById("envelopeWrapper").classList.remove("hidden");

    setTimeout(() => {
        document.getElementById("envelope").classList.add("open");
        document.getElementById("paperSound").play();
    }, 200);
}

function openEnvelope() {
    document.getElementById("envelopeWrapper").classList.remove("hidden");

    setTimeout(() => {
        document.getElementById("envelope").classList.add("open");
        document.getElementById("paperSound").play();
    }, 200);
}

function closeEnvelope() {
    const envelope = document.querySelector(".envelope");
    envelope.classList.remove("open");
}


