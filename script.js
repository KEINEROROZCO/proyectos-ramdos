document.addEventListener('DOMContentLoaded', () => {
    createStars();
    createParticles();
    
    // Create Dahlias periodically
    setInterval(spawnDahlia, 3000);
    // Initial spawns
    for(let i=0; i<2; i++) {
        setTimeout(spawnDahlia, i * 500);
    }
});

function createStars() {
    const starsContainer = document.getElementById('stars');
    const numStars = 50; // Optimized for mobile
    
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size and opacity
        const size = Math.random() * 3;
        const duration = Math.random() * 3 + 1;
        
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDuration = `${duration}s`;
        
        starsContainer.appendChild(star);
    }
}

function createParticles() {
    const container = document.getElementById('container');
    const numParticles = 10; // Optimized for mobile
    
    for(let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const delay = Math.random() * 5;
        
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.animationDelay = `${delay}s`;
        
        container.appendChild(particle);
    }
}

function spawnDahlia() {
    const container = document.getElementById('container');
    const dahlia = document.createElement('div');
    dahlia.classList.add('dahlia');
    
    // Randomize position and animation properties
    const x = Math.random() * 80 + 10; // 10% to 90%
    const y = Math.random() * 80 + 10;
    const duration = Math.random() * 8 + 10; // 10s to 18s
    
    dahlia.style.setProperty('--x', `${x}%`);
    dahlia.style.setProperty('--y', `${y}%`);
    dahlia.style.setProperty('--duration', `${duration}s`);
    
    // Dahlia colors
    const palettes = [
        { c1: '#ff007f', c2: '#ffb6c1' }, // Pink
        { c1: '#8a2be2', c2: '#da70d6' }, // Purple
        { c1: '#ff4500', c2: '#ff8c00' }, // Orange/Red
        { c1: '#dc143c', c2: '#ff69b4' }  // Crimson
    ];
    const palette = palettes[Math.floor(Math.random() * palettes.length)];
    
    // Generate petals using golden angle
    const numPetals = 35; // Optimized for mobile
    const goldenAngle = 137.5;
    
    for (let i = 0; i < numPetals; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        const angle = i * goldenAngle;
        const radius = Math.sqrt(i) * 6; // Spread out
        
        // Calculate scale (smaller in the center, larger outside)
        const scale = 0.2 + (i / numPetals) * 0.8;
        
        petal.style.transform = `rotateZ(${angle}deg) translateY(${-radius}px) scale(${scale}) rotateX(${20 + (i/numPetals)*30}deg)`;
        petal.style.setProperty('--color1', palette.c1);
        petal.style.setProperty('--color2', palette.c2);
        petal.style.zIndex = numPetals - i; // Center petals on top
        
        dahlia.appendChild(petal);
    }
    
    container.appendChild(dahlia);
    
    // Remove after animation completes to avoid memory leak
    setTimeout(() => {
        if(dahlia.parentNode) {
            dahlia.remove();
        }
    }, duration * 1000);
}
