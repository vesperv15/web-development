document.addEventListener('DOMContentLoaded', () => {
    const h1 = document.querySelector('.hrekt');
    const h2 = document.querySelector('.hrkt');
    const loginScreen = document.getElementById('login-screen');
    
    let virtualScrollProgress = 0;
    const MAX_PROGRESS = 100;
    const SCROLL_STEP = 5;
    const MOVE_DISTANCE = 300;

    window.addEventListener('wheel', (event) => {
        event.preventDefault(); 
        
        if (event.deltaY > 0) {
            virtualScrollProgress = Math.min(virtualScrollProgress + SCROLL_STEP, MAX_PROGRESS);
        } else if (event.deltaY < 0) {
            virtualScrollProgress = Math.max(virtualScrollProgress - SCROLL_STEP, 0);
        }

        updateAnimation(virtualScrollProgress);
    }, { passive: false }); 

    function updateAnimation(progress) {
        const normalizedProgress = progress / MAX_PROGRESS;

        
        const h1Move = -normalizedProgress * MOVE_DISTANCE; 
        const h2Move = normalizedProgress * MOVE_DISTANCE;  

        h1.style.transform = `translateY(${h1Move}px)`;
        h2.style.transform = `translateY(${h2Move}px)`;
        
        let screenProgress = Math.max(0, normalizedProgress - 0.3);
        const scaleAmount = 0.1 + screenProgress * 0.9;
        const opacityAmount = screenProgress * 3; 

        loginScreen.style.transform = `translate(-50%, -50%) scale(${scaleAmount})`;
        
        loginScreen.style.opacity = Math.min(opacityAmount, 1); 
    }
    updateAnimation(0);
});