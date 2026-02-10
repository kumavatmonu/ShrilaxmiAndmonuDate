// Romantic background animation
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Create floating hearts
const hearts = [];
for(let i = 0; i < 35; i++) {
    hearts.push({
        x: Math.random() * canvas.width,
        y: canvas.height + Math.random() * 200,
        size: 15 + Math.random() * 20,
        speed: 1.5 + Math.random() * 2,
        alpha: 0.5 + Math.random() * 0.5
    });
}

function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    hearts.forEach(heart => {
        ctx.save();
        ctx.globalAlpha = heart.alpha;
        ctx.fillStyle = '#ff69b4';
        ctx.shadowColor = '#ff1493';
        ctx.shadowBlur = 30;
        ctx.translate(heart.x, heart.y);
        
        // Draw heart shape
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.bezierCurveTo(-12, -24, -18, 0, 0, 12);
        ctx.bezierCurveTo(18, 0, 12, -24, 0, -12);
        ctx.fill();
        
        ctx.restore();
        
        // Move heart upward
        heart.y -= heart.speed;
        heart.x += Math.sin(heart.y * 0.01) * 2;
        
        // Reset when off screen
        if(heart.y < -50) {
            heart.y = canvas.height + 50;
            heart.x = Math.random() * canvas.width;
        }
    });
    
    requestAnimationFrame(animateHearts);
}

animateHearts();

// GENTLE NO BUTTON DODGE
const noBtn = document.getElementById('noBtn');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function dodgeButton() {
    const rect = noBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distX = mouseX - centerX;
    const distY = mouseY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);
    
    // Gentle dodge when cursor within 90px
    if(distance < 90 && distance > 0) {
        const angle = Math.atan2(distY, distX);
        const dodgeAmount = 15; // Subtle movement
        
        const moveX = -Math.cos(angle) * dodgeAmount;
        const moveY = -Math.sin(angle) * dodgeAmount;
        
        noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
    } else {
        noBtn.style.transform = 'translate(0, 0)';
    }
    
    requestAnimationFrame(dodgeButton);
}

dodgeButton();

// YES button click - celebration
document.getElementById('yesBtn').addEventListener('click', () => {
    document.getElementById('buttons').style.display = 'none';
    document.getElementById('success').classList.add('show');
    
    // Heart explosion effect
    for(let i = 0; i < 100; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                font-size: 30px;
                z-index: 100;
                pointer-events: none;
                animation: explode 2s ease-out forwards;
            `;
            
            const angle = (i / 20) * Math.PI * 2;
            const dist = 400 + Math.random() * 200;
            heart.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
            heart.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
            
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 2000);
        }, i * 15);
    }
});

// Optional: No button click (just for fun)
noBtn.addEventListener('click', () => {
    alert('The button is not working at the moment! 😏 Try the YES button instead! ❤️');
});
