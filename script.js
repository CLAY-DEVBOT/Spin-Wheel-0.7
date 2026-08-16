/* =========================================================
   💜 PURPLE LUCKY WHEEL — PREMIUM EDITION
   10 MEMBERS • FAIR CHANCE • 5 MINUTES
========================================================= */


/* =========================================================
   MEMBERS
========================================================= */

const MEMBERS = [
    "Lee",
    "Lily",
    "Huang",
    "Ayyin",
    "Bernard Bear",
    "Pria Manja",
    "Biabiaa",
    "Jagung Bakar",
    "Zellyn",
    "Musim Panas"
];

const MEMBER_COUNT = MEMBERS.length;


/* =========================================================
   SETTINGS
========================================================= */

const TOTAL_TIME = 05;

const CHANCE = 100 / MEMBER_COUNT;

const TAU = Math.PI * 2;

const SLICE = TAU / MEMBER_COUNT;


/* =========================================================
   CANVAS
========================================================= */

const canvas =
    document.getElementById("wheel");

const ctx =
    canvas.getContext("2d");

const SIZE = 700;

const CENTER = SIZE / 2;

const RADIUS = SIZE / 2 - 8;


/* =========================================================
   ELEMENTS
========================================================= */

const timerElement =
    document.getElementById("timer");

const statusElement =
    document.getElementById("status");

const startButton =
    document.getElementById("startBtn");

const resetButton =
    document.getElementById("resetBtn");

const memberList =
    document.getElementById("memberList");

const memberCount =
    document.getElementById("memberCount");

const winnerOverlay =
    document.getElementById("winnerOverlay");

const winnerName =
    document.getElementById("winnerName");

const closeWinner =
    document.getElementById("closeWinner");

const welcomeOverlay =
    document.getElementById("welcomeOverlay");

const letsGoBtn =
    document.getElementById("letsGoBtn");

const bgMusic =
    document.getElementById("bgMusic");

const pointer =
    document.querySelector(".wheel-pointer");


/* =========================================================
   AUDIO
========================================================= */

let audioContext = null;


/*
    🎵 BACKGROUND MUSIC
    Volume = 18%
*/

if (bgMusic) {

    bgMusic.loop = true;

    bgMusic.volume = 0.02;

}


/* =========================================================
   TICK SOUND
========================================================= */

function playTick() {

    try {

        if (!audioContext) {

            audioContext =
                new (
                    window.AudioContext ||
                    window.webkitAudioContext
                )();

        }


        if (
            audioContext.state ===
            "suspended"
        ) {

            audioContext.resume();

        }


        const oscillator =
            audioContext.createOscillator();

        const gain =
            audioContext.createGain();


        oscillator.type = "square";


        oscillator.frequency.setValueAtTime(
            900,
            audioContext.currentTime
        );


        oscillator.frequency.exponentialRampToValueAtTime(
            450,
            audioContext.currentTime + 0.035
        );


        gain.gain.setValueAtTime(
            0.0001,
            audioContext.currentTime
        );


        gain.gain.exponentialRampToValueAtTime(
            0.08,
            audioContext.currentTime + 0.005
        );


        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            audioContext.currentTime + 0.04
        );


        oscillator.connect(gain);

        gain.connect(
            audioContext.destination
        );


        oscillator.start();


        oscillator.stop(
            audioContext.currentTime + 0.05
        );


    } catch (error) {

        console.log(
            "Tick audio unavailable."
        );

    }

}


/* =========================================================
   STATE
========================================================= */

let rotation = 0;

let running = false;

let timerInterval = null;

let animationFrame = null;

let stopAnimationFrame = null;

let endTime = 0;

let spinStartTime = 0;

let lastTickIndex = -1;

let resetToken = 0;


/* =========================================================
   COLORS
========================================================= */

const COLORS = [
    "#4c1d95",
    "#581c87",
    "#6b21a8",
    "#7e22ce",
    "#86198f",
    "#9333ea",
    "#a21caf",
    "#7c3aed",
    "#6d28d9",
    "#701a75"
];


/* =========================================================
   MEMBER LIST
========================================================= */

function renderMembers() {

    memberList.innerHTML = "";


    MEMBERS.forEach(
        (member, index) => {

            const item =
                document.createElement("div");


            item.className =
                "member";


            item.dataset.index =
                index;


            item.textContent =
                member;


            memberList.appendChild(
                item
            );

        }
    );


    memberCount.textContent =
        `${MEMBER_COUNT}/${MEMBER_COUNT}`;


    const fairness =
        document.querySelector(
            ".fairness-box strong"
        );


    if (fairness) {

        fairness.textContent =
            `${CHANCE.toFixed(2)}% EACH`;

    }

}


/* =========================================================
   DRAW WHEEL
========================================================= */

function drawWheel() {

    ctx.clearRect(
        0,
        0,
        SIZE,
        SIZE
    );


    /*
       OUTER GLOW
    */

    ctx.save();

    ctx.beginPath();

    ctx.arc(
        CENTER,
        CENTER,
        RADIUS,
        0,
        TAU
    );

    ctx.shadowBlur = 45;

    ctx.shadowColor =
        "#a855f7";

    ctx.fillStyle =
        "#140821";

    ctx.fill();

    ctx.restore();


    /*
       SLICES
    */

    MEMBERS.forEach(
        (member, index) => {

            const start =
                rotation +
                index * SLICE -
                Math.PI / 2;


            const end =
                start +
                SLICE;


            ctx.beginPath();


            ctx.moveTo(
                CENTER,
                CENTER
            );


            ctx.arc(
                CENTER,
                CENTER,
                RADIUS,
                start,
                end
            );


            ctx.closePath();


            ctx.fillStyle =
                COLORS[
                    index %
                    COLORS.length
                ];


            ctx.fill();


            /*
               Separator
            */

            ctx.strokeStyle =
                "rgba(255,255,255,0.65)";


            ctx.lineWidth = 3;


            ctx.stroke();


            /*
               MEMBER TEXT
            */

            ctx.save();


            ctx.translate(
                CENTER,
                CENTER
            );


            ctx.rotate(
                start +
                SLICE / 2
            );


            ctx.textAlign =
                "right";


            ctx.textBaseline =
                "middle";


            ctx.font =
                "700 19px Rajdhani";


            ctx.fillStyle =
                "#ffffff";


            ctx.shadowBlur = 8;


            ctx.shadowColor =
                "rgba(0,0,0,0.9)";


            let text =
                member;


            if (
                text.length > 14
            ) {

                text =
                    text.substring(
                        0,
                        13
                    ) + "…";

            }


            ctx.fillText(
                text,
                RADIUS - 25,
                0
            );


            ctx.restore();

        }
    );


    /*
       OUTER RING
    */

    ctx.save();


    ctx.beginPath();


    ctx.arc(
        CENTER,
        CENTER,
        RADIUS - 3,
        0,
        TAU
    );


    ctx.strokeStyle =
        "rgba(255,255,255,0.35)";


    ctx.lineWidth = 7;


    ctx.shadowBlur = 18;


    ctx.shadowColor =
        "#d946ef";


    ctx.stroke();


    ctx.restore();


    /*
       INNER GLOW
    */

    ctx.save();


    ctx.beginPath();


    ctx.arc(
        CENTER,
        CENTER,
        95,
        0,
        TAU
    );


    ctx.strokeStyle =
        "rgba(255,255,255,0.25)";


    ctx.lineWidth = 3;


    ctx.shadowBlur = 20;


    ctx.shadowColor =
        "#d946ef";


    ctx.stroke();


    ctx.restore();

}


/* =========================================================
   TIMER
========================================================= */

function updateTimer(seconds) {

    const minutes =
        Math.floor(
            seconds / 60
        );


    const secs =
        seconds % 60;


    timerElement.textContent =
        `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

}


/* =========================================================
   RANDOM WINNER
========================================================= */

function getRandomWinner() {

    const random =
        new Uint32Array(1);


    crypto.getRandomValues(
        random
    );


    const normalized =
        random[0] /
        4294967296;


    return Math.floor(
        normalized *
        MEMBER_COUNT
    );

}


/* =========================================================
   TICK DETECTION
========================================================= */

function detectTick() {

    let normalized =
        (
            -rotation +
            TAU * 10
        ) % TAU;


    let index =
        Math.floor(
            normalized /
            SLICE
        );


    if (
        index !== lastTickIndex
    ) {

        lastTickIndex =
            index;


        playTick();


        vibratePointer();

    }

}


/* =========================================================
   POINTER VIBRATION
========================================================= */

function vibratePointer() {

    if (!pointer) {
        return;
    }


    pointer.classList.remove(
        "pointer-tick"
    );


    void pointer.offsetWidth;


    pointer.classList.add(
        "pointer-tick"
    );

}


/* =========================================================
   MAIN SPIN
========================================================= */

function spinWheel(timestamp) {

    if (!running) {
        return;
    }


    const elapsed =
        timestamp -
        spinStartTime;


    const progress =
        Math.min(
            elapsed /
            (TOTAL_TIME * 1000),
            1
        );


    let speed;


    /*
       VERY FAST START
    */

    if (
        progress < 0.06
    ) {

        speed = 0.28;

    }


    /*
       SMOOTH MIDDLE
    */

    else {

        speed =
            0.055 +
            (1 - progress) * 0.055;

    }


    rotation += speed;


    detectTick();


    drawWheel();


    animationFrame =
        requestAnimationFrame(
            spinWheel
        );

}


/* =========================================================
   START GACHA
========================================================= */

function startGacha() {

    if (running) {
        return;
    }


    /*
       NEW RESET TOKEN
    */

    resetToken++;


    running = true;


    lastTickIndex = -1;


    spinStartTime =
        performance.now();


    endTime =
        Date.now() +
        TOTAL_TIME * 1000;


    startButton.disabled =
        true;


    resetButton.disabled =
        false;


    startButton.textContent =
        "GACHA RUNNING...";


    statusElement.textContent =
        `${MEMBER_COUNT} MEMBERS • GOOD LUCK!`;


    /*
       BACKGROUND MUSIC
    */

    if (bgMusic) {

        bgMusic.play().catch(
            () => {}
        );

    }


    animationFrame =
        requestAnimationFrame(
            spinWheel
        );


    /*
       TIMER
    */

    clearInterval(
        timerInterval
    );


    timerInterval =
        setInterval(
            () => {

                if (!running) {
                    return;
                }


                const remaining =
                    Math.max(
                        0,
                        Math.ceil(
                            (
                                endTime -
                                Date.now()
                            ) / 1000
                        )
                    );


                updateTimer(
                    remaining
                );


                if (
                    remaining <= 0
                ) {

                    clearInterval(
                        timerInterval
                    );


                    finishGacha();

                }

            },
            100
        );

}


/* =========================================================
   FINISH GACHA
========================================================= */

function finishGacha() {

    if (!running) {
        return;
    }


    running = false;


    cancelAnimationFrame(
        animationFrame
    );


    /*
       SELECT WINNER
    */

    const winnerIndex =
        getRandomWinner();


    const winner =
        MEMBERS[winnerIndex];


    /*
       TARGET ANGLE
    */

    const current =
        (
            rotation %
            TAU +
            TAU
        ) % TAU;


    const target =
        -(
            winnerIndex *
            SLICE +
            SLICE / 2
        );


    let difference =
        target -
        current;


    while (
        difference < 0
    ) {

        difference +=
            TAU;

    }


    /*
       EXTRA SPINS
    */

    const extraSpins =
        TAU *
        (
            7 +
            Math.floor(
                Math.random() * 3
            )
        );


    const startRotation =
        rotation;


    const finalRotation =
        rotation +
        difference +
        extraSpins;


    const duration =
        6500;


    const startTime =
        performance.now();


    /*
       TOKEN
       Mencegah animasi lama
       muncul setelah RESET.
    */

    const thisToken =
        resetToken;


    function easeOut(t) {

        return 1 -
            Math.pow(
                1 - t,
                4
            );

    }


    function animateStop(
        currentTime
    ) {

        /*
           Kalau RESET ditekan,
           langsung hentikan.
        */

        if (
            thisToken !== resetToken
        ) {

            return;

        }


        const elapsed =
            currentTime -
            startTime;


        const progress =
            Math.min(
                elapsed /
                duration,
                1
            );


        const eased =
            easeOut(
                progress
            );


        rotation =
            startRotation +
            (
                finalRotation -
                startRotation
            ) * eased;


        detectTick();


        drawWheel();


        if (
            progress < 1
        ) {

            stopAnimationFrame =
                requestAnimationFrame(
                    animateStop
                );

        }


        else {

            rotation =
                finalRotation;


            drawWheel();


            statusElement.textContent =
                "GACHA COMPLETE";


            startButton.disabled =
                false;


            startButton.textContent =
                "START AGAIN";


            setTimeout(
                () => {

                    if (
                        thisToken !==
                        resetToken
                    ) {
                        return;
                    }


                    showWinner(
                        winner,
                        winnerIndex
                    );

                },
                600
            );

        }

    }


    stopAnimationFrame =
        requestAnimationFrame(
            animateStop
        );

}


/* =========================================================
   WINNER REVEAL
========================================================= */

function showWinner(
    name,
    index
) {

    winnerName.textContent =
        name;


    document
        .querySelectorAll(
            ".member"
        )
        .forEach(
            (element) => {

                element.classList.remove(
                    "winner-member"
                );

            }
        );


    const winnerElement =
        document.querySelector(
            `.member[data-index="${index}"]`
        );


    if (winnerElement) {

        winnerElement.classList.add(
            "winner-member"
        );

    }


    winnerOverlay.classList.add(
        "show"
    );


    createConfetti();

}


/* =========================================================
   CONFETTI
========================================================= */

function createConfetti() {

    const amount = 100;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "confetti";


        piece.style.left =
            Math.random() *
            100 +
            "%";


        piece.style.animationDelay =
            Math.random() *
            1.5 +
            "s";


        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;


        document.body.appendChild(
            piece
        );


        setTimeout(
            () => {

                piece.remove();

            },
            5000
        );

    }

}


/* =========================================================
   CLOSE WINNER
========================================================= */

closeWinner.addEventListener(
    "click",
    () => {

        winnerOverlay.classList.remove(
            "show"
        );

    }
);


/* =========================================================
   RESET GACHA
========================================================= */

function resetGacha() {

    /*
       INVALIDATE semua animation
    */

    resetToken++;


    running = false;


    /*
       STOP animation
    */

    cancelAnimationFrame(
        animationFrame
    );


    cancelAnimationFrame(
        stopAnimationFrame
    );


    /*
       STOP timer
    */

    clearInterval(
        timerInterval
    );


    timerInterval =
        null;


    animationFrame =
        null;


    stopAnimationFrame =
        null;


    /*
       RESET wheel
    */

    rotation = 0;


    lastTickIndex = -1;


    /*
       RESET timer
    */

    updateTimer(
        TOTAL_TIME
    );


    /*
       RESET UI
    */

    statusElement.textContent =
        "READY TO START";


    startButton.disabled =
        false;


    startButton.textContent =
        "START GACHA";


    /*
       CLOSE winner
    */

    winnerOverlay.classList.remove(
        "show"
    );


    /*
       REMOVE winner highlight
    */

    document
        .querySelectorAll(
            ".member"
        )
        .forEach(
            (element) => {

                element.classList.remove(
                    "winner-member"
                );

            }
        );


    /*
       REMOVE confetti
    */

    document
        .querySelectorAll(
            ".confetti"
        )
        .forEach(
            (element) => {

                element.remove();

            }
        );


    /*
       RESET pointer
    */

    if (pointer) {

        pointer.classList.remove(
            "pointer-tick"
        );

    }


    /*
       DRAW INITIAL WHEEL
    */

    drawWheel();

}


/* =========================================================
   BUTTONS
========================================================= */

startButton.addEventListener(
    "click",
    startGacha
);


resetButton.addEventListener(
    "click",
    resetGacha
);


/* =========================================================
   WELCOME SCREEN
========================================================= */

if (letsGoBtn) {

    letsGoBtn.addEventListener(
        "click",
        async () => {

            /*
               START MUSIC
               langsung dari user click
            */

            if (bgMusic) {

                try {

                    bgMusic.currentTime = 0;

                    await bgMusic.play();

                    console.log(
                        "Background music started 🎵"
                    );

                }

                catch (error) {

                    console.error(
                        "Music failed:",
                        error
                    );

                }

            }


            /*
               CREATE AUDIO CONTEXT
               dari user interaction
            */

            try {

                if (!audioContext) {

                    audioContext =
                        new (
                            window.AudioContext ||
                            window.webkitAudioContext
                        )();

                }


                if (
                    audioContext.state ===
                    "suspended"
                ) {

                    await audioContext.resume();

                }

            }

            catch (error) {

                console.log(
                    "Audio context unavailable."
                );

            }


            /*
               FADE OUT WELCOME
            */

            welcomeOverlay.style.opacity =
                "0";


            welcomeOverlay.style.pointerEvents =
                "none";


            setTimeout(
                () => {

                    welcomeOverlay.style.display =
                        "none";

                },
                400
            );

        }
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

renderMembers();


updateTimer(
    TOTAL_TIME
);


drawWheel();

