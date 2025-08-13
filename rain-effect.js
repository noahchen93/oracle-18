document.addEventListener('DOMContentLoaded', () => {
    const rainContainer = document.querySelector('.rain-container');
    const density = window.innerWidth < 768 ? 30 : 70; // Fewer raindrops on mobile
    const speedFactor = window.innerWidth < 768 ? 1.2 : 1; // Slightly faster on mobile

    // Create initial raindrops
    for (let i = 0; i < density; i++) {
        createRaindrop();
    }

    // Create raindrops at intervals
    setInterval(() => {
        if (document.visibilityState === 'visible') {
            createRaindrop();
        }
    }, 300);

    function createRaindrop() {
        const raindrop = document.createElement('div');
        raindrop.classList.add('raindrop');
        
        // Randomize raindrop properties
        const size = Math.random() * 3 + 1;
        const xPos = Math.random() * 100; // percentage position across screen
        const duration = (Math.random() * 1.5 + 0.7) / speedFactor;
        const delay = Math.random() * 2;
        const opacity = Math.random() * 0.4 + 0.1;
        
        raindrop.style.left = `${xPos}%`;
        raindrop.style.width = `${size}px`;
        raindrop.style.height = `${size * 5}px`;
        raindrop.style.opacity = opacity;
        raindrop.style.animationDuration = `${duration}s`;
        raindrop.style.animationDelay = `${delay}s`;
        
        rainContainer.appendChild(raindrop);
        
        // Create splash effect when raindrop reaches bottom
        setTimeout(() => {
            if (raindrop.isConnected) { // Check if raindrop is still in the DOM
                createSplash(xPos);
            }
        }, (duration + delay) * 1000);
        
        // Remove raindrop after it falls
        setTimeout(() => {
            if (raindrop.isConnected) {
                raindrop.remove();
            }
        }, (duration + delay + 0.1) * 1000);
    }
    
    function createSplash(xPos) {
        // Only create splashes sometimes for performance
        if (Math.random() > 0.7) {
            const splash = document.createElement('div');
            splash.classList.add('rain-splash');
            
            // Position splash randomly near the bottom of the screen
            splash.style.left = `${xPos}%`;
            splash.style.bottom = `${Math.random() * 20}px`;
            
            rainContainer.appendChild(splash);
            
            // Remove splash after animation completes
            setTimeout(() => {
                if (splash.isConnected) {
                    splash.remove();
                }
            }, 600);
        }
    }
    
    // Add glass droplet effect on panels
    const glassPanels = document.querySelectorAll('.glass-panel');
    
    glassPanels.forEach(panel => {
        // Add random water droplets on glass surfaces
        for (let i = 0; i < 8; i++) {
            const droplet = document.createElement('div');
            const size = Math.random() * 12 + 4;
            const xPos = Math.random() * 100;
            const yPos = Math.random() * 100;
            
            droplet.style.position = 'absolute';
            droplet.style.width = `${size}px`;
            droplet.style.height = `${size}px`;
            droplet.style.left = `${xPos}%`;
            droplet.style.top = `${yPos}%`;
            droplet.style.borderRadius = '50%';
            droplet.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1), rgba(255,255,255,0.05) 70%)';
            droplet.style.boxShadow = '0 0 5px rgba(255,255,255,0.05)';
            droplet.style.pointerEvents = 'none';
            droplet.style.zIndex = '1';
            
            panel.appendChild(droplet);
        }
    });
});
