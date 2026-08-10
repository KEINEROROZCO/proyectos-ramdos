document.addEventListener('DOMContentLoaded', () => {
    // Generate initial flowers
    for(let i = 0; i < 4; i++) {
        setTimeout(() => growFlower(), i * 800);
    }
    
    // Continue growing flowers periodically
    setInterval(growFlower, 2500);
});

function growFlower() {
    const container = document.getElementById('container');
    
    // Create plant wrapper
    const plant = document.createElement('div');
    plant.classList.add('plant');
    
    // Random position on the ground (X axis)
    const xPos = Math.random() * 90 + 5; // 5% to 95%
    plant.style.left = `${xPos}%`;
    
    // Random height for the stem (between 40vh and 70vh)
    const stemHeight = Math.random() * 30 + 40; 
    
    // SVG for the stem
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.classList.add('stem-svg');
    // viewBox based on height to allow a curve
    svg.setAttribute("viewBox", `0 0 100 ${stemHeight * 10}`);
    svg.style.height = `${stemHeight}vh`;
    
    const path = document.createElementNS(svgNS, "path");
    // Draw from bottom to top with a slight curve
    // M 50, bottom -> Q curve_x, middle -> 50, top
    const bottomY = stemHeight * 10;
    const curveX = Math.random() > 0.5 ? 20 : 80; // Curve left or right
    
    const d = `M 50 ${bottomY} Q ${curveX} ${bottomY/2} 50 0`;
    path.setAttribute("d", d);
    path.classList.add('stem-path');
    
    // Approximate length for animation
    const pathLength = bottomY * 1.2;
    path.style.setProperty('--path-length', pathLength);
    
    svg.appendChild(path);
    
    // Flower Image
    const flowerImg = document.createElement('img');
    flowerImg.src = 'flower.png';
    flowerImg.classList.add('flower-head');
    flowerImg.style.bottom = `${stemHeight}vh`; // Place at the top of the stem
    
    // Slight random rotation for variety
    const rotation = Math.random() * 360;
    flowerImg.style.setProperty('--rot', `${rotation}deg`);
    
    plant.appendChild(svg);
    plant.appendChild(flowerImg);
    container.appendChild(plant);
    
    // Cleanup after a long time
    setTimeout(() => {
        if(plant.parentNode) plant.remove();
    }, 25000);
}
