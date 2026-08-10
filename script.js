document.addEventListener('DOMContentLoaded', () => {
    // Generar la primera flor en el centro rápidamente
    spawnSVGflower(50, 50, 0);
    
    // Luego generar más flores alrededor
    setInterval(() => {
        const x = Math.random() * 80 + 10;
        const y = Math.random() * 80 + 10;
        spawnSVGflower(x, y, 0);
    }, 4000);
});

function spawnSVGflower(xPercent, yPercent, initialDelay) {
    const container = document.getElementById('container');
    
    // Crear el elemento SVG
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "svg-flower");
    // viewBox suficientemente grande
    svg.setAttribute("viewBox", "-150 -150 300 300");
    
    svg.style.left = `${xPercent}%`;
    svg.style.top = `${yPercent}%`;
    
    // Colores de "lápiz" o neón brillante
    const palettes = [
        '#ffb6c1', // Rosa claro
        '#ff69b4', // Hot pink
        '#dda0dd', // Plum
        '#f0e68c', // Khaki/Dorado
        '#ffffff'  // Blanco puro
    ];
    const pencilColor = palettes[Math.floor(Math.random() * palettes.length)];
    
    const numPetals = 60; // Cantidad de trazos
    const goldenAngle = 137.5;
    
    for (let i = 0; i < numPetals; i++) {
        const path = document.createElementNS(svgNS, "path");
        const angle = i * goldenAngle;
        // El radio va creciendo para formar las capas de la dalia
        const r = 20 + (i * 2); 
        
        // Curva bezier para simular el trazo de un pétalo
        // M: inicio (centro), C: curva de ida y vuelta
        // Usamos variables matemáticas para curvarlo
        const cx1 = 15;
        const cy1 = -r * 0.4;
        const cx2 = 20;
        const cy2 = -r * 0.8;
        
        const d = `M 0 0 C ${cx1} ${cy1}, ${cx2} ${cy2}, 0 ${-r} C ${-cx2} ${cy2}, ${-cx1} ${cy1}, 0 0`;
        
        path.setAttribute("d", d);
        path.setAttribute("class", "pencil-petal");
        path.style.setProperty('--pencil-color', pencilColor);
        
        // Rotamos el pétalo
        path.setAttribute("transform", `rotate(${angle})`);
        
        // Configuramos la animación en base a la longitud del trazo
        // Como no podemos obtener getTotalLength() antes de agregarlo al DOM,
        // lo aproximamos matemáticamente o lo calculamos tras montarlo.
        // Aproximación del largo del pétalo (es ida y vuelta más curvas, aprox 2.5 * r)
        const pathLength = r * 2.5; 
        
        path.style.setProperty('--path-length', pathLength);
        
        // El retraso hace que se dibuje desde el centro hacia afuera, como un espiral
        const delay = initialDelay + (i * 0.05); // 50ms entre cada pétalo
        path.style.setProperty('--delay', `${delay}s`);
        
        svg.appendChild(path);
    }
    
    container.appendChild(svg);
    
    // Eliminar la flor después de mucho tiempo para no trabar el celular
    setTimeout(() => {
        if(svg.parentNode) {
            svg.remove();
        }
    }, 20000); // 20 segundos de vida
}
