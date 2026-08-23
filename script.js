// Web Audio API Synthesizer - Tactile Spatial Sound
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSpatialClick() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(560, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.025);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.025);
}

// Cursor and Interactive Particle Movement (Dark Red + Light Grey/Silver)
const cursorDot = document.getElementById("cursor-dot");
const cursorBlur = document.getElementById("cursor-blur");
const particlePalette = ['#ff2a4b', '#e6193c', '#e5e9f0', '#a3b1c6', '#ffffff'];

let lastX = 0;
let lastY = 0;

document.addEventListener("mousemove", (e) => {
    const { clientX: x, clientY: y } = e;

    cursorDot.style.left = `${x}px`;
    cursorDot.style.top = `${y}px`;
    
    cursorBlur.style.left = `${x}px`;
    cursorBlur.style.top = `${y}px`;

    if (Math.hypot(x - lastX, y - lastY) > 16) {
        createParticle(x, y);
        lastX = x;
        lastY = y;
    }
});

function createParticle(x, y) {
    const particle = document.createElement("div");
    particle.className = "particle";
    
    const size = Math.random() * 7 + 3;
    const randomColor = particlePalette[Math.floor(Math.random() * particlePalette.length)];
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = randomColor;
    particle.style.boxShadow = `0 0 6px ${randomColor}`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    const dx = (Math.random() - 0.5) * 35 + "px";
    const dy = (Math.random() - 0.5) * 35 + "px";
    particle.style.setProperty('--dx', dx);
    particle.style.setProperty('--dy', dy);

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 800);
}

// Sound Event Listeners
document.querySelectorAll('a, button, .glass-btn').forEach(elem => {
    elem.addEventListener('click', () => {
        playSpatialClick();
    });
});

// Dynamic Role Switcher
const roles = [
    "Data Analyst", 
    "Business Analyst", 
    "Data Engineer", 
    "AIML Engineer"
];

let roleIndex = 0;
const dynamicRoleElem = document.getElementById("dynamic-role");

setInterval(() => {
    if (dynamicRoleElem) {
        dynamicRoleElem.style.opacity = "0";
        dynamicRoleElem.style.transition = "opacity 0.4s ease";
        setTimeout(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            dynamicRoleElem.textContent = roles[roleIndex];
            dynamicRoleElem.style.opacity = "1";
        }, 400);
    }
}, 2800);

// Gyroscopic 3D Tilt Effect
const cards = document.querySelectorAll(".hover-3d");
cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const rotateX = (-y / rect.height) * 12;
        const rotateY = (x / rect.width) * 12;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
    });
});