/* ============================
    GLOBAL PAGE TRANSITION
============================ */

// Fade-in halaman
window.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("page-loaded");
});

// Fungsi redirect dengan fade-out
function smoothGoto(url) {
    document.body.classList.add("page-exit");
    setTimeout(() => {
        window.location.href = url;
    }, 500);
}

/* ========================
    PAGE LOGIC
======================== */

// tombol "Tidak"
function showWarning() {
    alert('Woi masa gamau, bukalahh!!!😠❤️');
}

function goToIndex() {
    smoothGoto("index.html");
}

function goToGift() {
    smoothGoto("gift.html");
}

function openMemory() {
    smoothGoto("memory.html");
}

function openSurat() {
    smoothGoto("surat.html");
}

function openHadiah() {
    smoothGoto("hadiah.html");
}

/* ========================
    CONFETTI EFFECT
======================== */

const confettiCanvas = document.getElementById('confettiCanvas');
let ctx = null;

if (confettiCanvas) {
    ctx = confettiCanvas.getContext('2d');

    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    const confettis = [];
    const colors = ['#ff4d6d', '#ff85a1', '#ffb3c6', '#ffe5ec', '#ffffff'];

    function createConfetti() {
        return {
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        };
    }

    for (let i = 0; i < 120; i++) {
        confettis.push(createConfetti());
    }

    function drawConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        confettis.forEach(c => {
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate((c.rotation * Math.PI) / 180);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.size/2, -c.size/2, c.size, c.size);
            ctx.restore();

            c.y += c.speedY;
            c.x += c.speedX;
            c.rotation += c.rotationSpeed;

            if (c.y > confettiCanvas.height) {
                c.y = -10;
                c.x = Math.random() * confettiCanvas.width;
            }
        });

        requestAnimationFrame(drawConfetti);
    }

    drawConfetti();
}


/* ========================
    LOVE EFFECT
======================== */

const heartContainer = document.getElementById('hearts-container');

if (heartContainer) {
    for (let i = 0; i < 15; i++) {
        const h = document.createElement('div');
        h.className = 'heart';
        h.style.left = Math.random() * 100 + '%';
        h.style.top = '120%';
        h.style.animationDelay = (Math.random() * 5) + 's';
        heartContainer.appendChild(h);
    }
}


/* ========================
    BACKGROUND MUSIC
======================== */

const bgm = document.getElementById("bgMusic");

if (bgm) {
    window.addEventListener("click", () => {
        bgm.play().catch(e => {});
    });
}

/* ============================
   MEMORY FLOATING EFFECT
============================ */

function startMemoryFloating() {
    const container = document.getElementById("memoryFloating");
    if (!container) return;

    const totalPhotos = 17; // jumlah foto
    let index = 1;

    function spawnPhoto() {
        // Random posisi & ukuran
        const size = Math.random() * 120 + 80; // 80–200px
        const xPos = Math.random() * (window.innerWidth - size);

        const img = document.createElement("img");
        img.src = `assets/memory/${index}.jpeg`;
        img.className = "memory-photo";
        img.style.width = size + "px";
        img.style.left = xPos + "px";
        img.style.bottom = "0px"; // mulai dari bawah

        container.appendChild(img);

        // Hapus elemen setelah animasi selesai
        setTimeout(() => {
            img.remove();
        }, 8000);

        // ganti foto berikutnya
        index++;
        if (index > totalPhotos) index = 1;
    }

    // Muncul tiap 1.5 detik
    setInterval(spawnPhoto, 1500);

    // spawn awal
    spawnPhoto();
}

startMemoryFloating();
