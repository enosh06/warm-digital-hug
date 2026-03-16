// Section Observer for Fade Effects
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Particle System
const particlesContainer = document.getElementById('particles-container');
const particleTypes = ['❤️', '✨', '⭐', '🌸'];

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.innerText = particleTypes[Math.floor(Math.random() * particleTypes.length)];
    
    const size = Math.random() * 20 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 5 + 5;
    
    particle.style.fontSize = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.animationDuration = `${duration}s`;
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, duration * 1000);
}

setInterval(createParticle, 300); // More particles for fuller effect

// Mouse Parallax Effect
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    
    const hearts = document.querySelectorAll('.floating-heart');
    hearts.forEach(heart => {
        heart.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    const boxes = document.querySelectorAll('.message-box');
    boxes.forEach(box => {
        box.style.transform = `translate(${x/2}px, ${y/2}px)`;
    });
});

// Hug Animation logic
function startHug() {
    const heart = document.querySelector('.floating-heart');
    heart.classList.add('heart-expanding');
    
    setTimeout(() => {
        scrollToSection('virtual-hug');
        setTimeout(() => {
            heart.classList.remove('heart-expanding');
        }, 1000);
    }, 1500);
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Comfort Messages
const comfortMessages = [
    "Sip some warm tea and breathe. You are handled with care here. 🍵",
    "Let yourself rest. You don't have to be strong right now. ☁️",
    "This pain is temporary, but my devotion to you is constant. 💪",
    "Sending you a thousand quiet forehead kisses. You are precious. 💋",
    "Close your eyes. Let my love wrap around you like a weighted blanket. 🛌",
    "I wish I could take this burden from you. For now, I'll just hold you close. 🤝",
    "You are so incredibly graceful, even when you are hurting. 💖"
];

function showComfortMessage() {
    const box = document.getElementById('comfort-message');
    const randomMsg = comfortMessages[Math.floor(Math.random() * comfortMessages.length)];
    box.style.opacity = 0;
    setTimeout(() => {
        box.innerText = randomMsg;
        box.style.opacity = 1;
    }, 300);
}

// Reasons I Love You
const reasons = [
    "The way you find beauty in the small, ordinary moments. 😊",
    "Your quiet resilience even when the world feels loud. ✨",
    "The safety I feel when I'm simply near you. 🏠",
    "Your capacity for compassion is truly boundless. 🌸",
    "The depth of your soul and the kindness in your eyes. 🎵",
    "How you make 'home' feel like a person, not a place. 🛡️",
    "Your laugh is the most honest sound I've ever heard. 💑",
    "The way you challenge me to be a better version of myself. 🌍"
];

function showReason() {
    const box = document.getElementById('reason-text');
    const randomMsg = reasons[Math.floor(Math.random() * reasons.length)];
    box.style.opacity = 0;
    setTimeout(() => {
        box.innerText = randomMsg;
        box.style.opacity = 1;
    }, 300);
}

// Hand Holding
function holdHand() {
    const overlay = document.getElementById('hand-overlay');
    overlay.innerHTML = `
        <div class="hand-animation">
            <div class="hand-container-inner">
                <div class="hand mine">🤝</div>
                <div class="hand yours">🤝</div>
            </div>
            <p style="font-size: 1.5rem; margin-bottom: 2rem;">I'm holding you tight. Don't let go...</p>
            <button onclick="closeOverlay()">Bring Me Back 🌸</button>
        </div>
    `;
    overlay.classList.remove('hidden');
}

function closeOverlay() {
    document.getElementById('hand-overlay').classList.add('hidden');
}

function playVoice() {
    const overlay = document.getElementById('hand-overlay');
    overlay.innerHTML = `
        <div class="voice-simulator" style="text-align: center; max-width: 80vw;">
            <div class="voice-wave" style="display: flex; gap: 5px; height: 50px; align-items: center; justify-content: center; margin-bottom: 2rem;">
                ${[...Array(10)].map(() => `<div style="width: 5px; background: #ffafbd; height: 10px; border-radius: 5px; animation: voiceWave 1s infinite alternate;"></div>`).join('')}
            </div>
            <p style="font-size: 1.5rem; line-height: 1.4;">"Hey my beautiful girl... I know it hurts right now, but I'm here. Close your eyes and feel my love. I love you so much."</p>
            <button onclick="closeOverlay()" style="margin-top: 2rem;">Close ❤️</button>
            <style>
                @keyframes voiceWave {
                    0% { height: 10px; }
                    100% { height: 50px; }
                }
                .voice-wave div:nth-child(2n) { animation-delay: 0.2s; }
                .voice-wave div:nth-child(3n) { animation-delay: 0.4s; }
            </style>
        </div>
    `;
    overlay.classList.remove('hidden');
}

// Heart Tree Logic
const treeLeavesContainer = document.getElementById('tree-leaves-container');
const branchPoints = [
    { x: 100, y: 100 }, { x: 80, y: 70 }, { x: 120, y: 70 },
    { x: 60, y: 110 }, { x: 140, y: 110 }, { x: 90, y: 85 },
    { x: 110, y: 85 }, { x: 70, y: 95 }, { x: 130, y: 95 },
    { x: 100, y: 60 }, { x: 80, y: 50 }, { x: 120, y: 50 },
    { x: 50, y: 100 }, { x: 150, y: 100 }
];

// Aesthetically fill the tree with a dense, gapless canopy
function populateStaticLeaves() {
    const leafCount = 400; // High density for gapless look
    const centerX = 50;    // % position
    const centerY = 40;    // % position
    const radiusX = 35;    // % horizontal spread
    const radiusY = 25;    // % vertical spread

    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        
        // Randomly assign visual variants
        const variant = Math.floor(Math.random() * 3) + 1;
        leaf.className = `static-leaf leaf-variant-${variant}`;
        if (Math.random() > 0.8) leaf.classList.add('leaf-blur');
        
        leaf.innerText = '❤️';
        
        // Elliptical distribution for a full, natural canopy
        const angle = Math.random() * Math.PI * 2;
        // Use square root of random for uniform distribution within the ellipse
        const r = Math.sqrt(Math.random()); 
        const offsetX = Math.cos(angle) * r * radiusX;
        const offsetY = Math.sin(angle) * r * radiusY;
        
        leaf.style.left = `${centerX + offsetX}%`;
        leaf.style.top = `${centerY + offsetY}%`;
        
        const randomSize = 0.5 + Math.random() * 0.9;
        leaf.style.fontSize = `${randomSize}rem`;
        leaf.style.animationDelay = `${Math.random() * 5}s`;
        leaf.style.opacity = 0.6 + Math.random() * 0.4;
        
        treeLeavesContainer.appendChild(leaf);
    }
}

populateStaticLeaves();

function spawnTreeLeaf() {
    if (!document.getElementById('heart-tree').classList.contains('active')) return;

    const leaf = document.createElement('div');
    leaf.className = 'tree-leaf';
    leaf.innerText = '❤️';
    
    const point = branchPoints[Math.floor(Math.random() * branchPoints.length)];
    const startX = point.x - 15 + Math.random() * 30;
    const startY = point.y - 15 + Math.random() * 30;
    
    leaf.style.left = `${(startX / 200) * 100}%`;
    leaf.style.top = `${(startY / 200) * 100}%`;
    
    const duration = Math.random() * 3 + 4; // Slower for smoothness
    leaf.style.animationDuration = `${duration}s`;
    
    treeLeavesContainer.appendChild(leaf);
    
    setTimeout(() => {
        leaf.remove();
    }, duration * 1000);
}

setInterval(spawnTreeLeaf, 150); // Massive shedding effect

// Comfort Timer (Remind every 30 mins)
// For demo purposes, we'll show it after 60 seconds the first time
setTimeout(() => {
    showToast();
}, 60000);

function showToast() {
    const toast = document.getElementById('comfort-timer');
    toast.classList.remove('hidden');
    toast.style.opacity = 1;
    setTimeout(() => {
        toast.style.opacity = 0;
        setTimeout(() => toast.classList.add('hidden'), 500);
    }, 5000);
}

// Repeat every 30 mins
setInterval(showToast, 30 * 60000);
