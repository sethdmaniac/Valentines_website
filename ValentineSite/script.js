// --- Select DOM Elements ---
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const btnReply = document.getElementById('btn-reply');
const btnContainer = document.getElementById('btn-container');
const heroSection = document.getElementById('hero-section');
const loveSection = document.getElementById('love-section');
const finalSection = document.getElementById('final-section');
const finalBox = document.getElementById('final-box');
const finalBgLayer = document.getElementById('final-bg-layer');
const particlesContainer = document.getElementById('particles-container');

// Music elements
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicIconPlaying = document.getElementById('music-icon-playing');
const musicIconPaused = document.getElementById('music-icon-paused');

// Flag to ensure the 'No' animation happens only once
let noButtonMoved = false;

// --- MUSIC CONTROLS ---
let musicPlaying = true; // Start as playing

// Function to play music
const playMusic = () => {
    bgMusic.play().then(() => {
        musicPlaying = true;
        musicIconPlaying.classList.remove('hidden');
        musicIconPaused.classList.add('hidden');
    }).catch(err => {
        console.log('Autoplay prevented:', err);
        // Try again on first interaction if blocked
        musicPlaying = false;
        musicIconPlaying.classList.add('hidden');
        musicIconPaused.classList.remove('hidden');
    });
};

// Autoplay on page load
window.addEventListener('load', () => {
    playMusic();
});

// Also try to play on first user interaction (for browsers that block autoplay)
const startMusicOnInteraction = () => {
    if (!musicPlaying) {
        playMusic();
    }
    // Remove listeners after first interaction
    document.removeEventListener('click', startMusicOnInteraction);
    document.removeEventListener('touchstart', startMusicOnInteraction);
    document.removeEventListener('keydown', startMusicOnInteraction);
};

document.addEventListener('click', startMusicOnInteraction);
document.addEventListener('touchstart', startMusicOnInteraction);
document.addEventListener('keydown', startMusicOnInteraction);

// Music toggle button - mute/unmute
musicToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent triggering other click events
    
    if (bgMusic.paused) {
        bgMusic.play();
        musicIconPlaying.classList.remove('hidden');
        musicIconPaused.classList.add('hidden');
        musicPlaying = true;
    } else {
        bgMusic.pause();
        musicIconPlaying.classList.add('hidden');
        musicIconPaused.classList.remove('hidden');
        musicPlaying = false;
    }
});

// --- 1. "No" Button Interaction (Fixed Logic) ---
const moveButton = () => {
    if (noButtonMoved) return; 
    noButtonMoved = true;

    const tl = gsap.timeline();

    // Animate No button off screen
    tl.to(btnNo, {
        x: 400,        
        opacity: 0,    
        duration: 1.5,
        ease: "power2.in",
        onComplete: () => {
            btnNo.style.display = 'none'; 
        }
    })
    // Scale up Yes button with elastic effect
    .to(btnYes, {
        scale: 1.3,      
        duration: 0.8,
        ease: "elastic.out(1, 0.4)"
    }, "-=0.5"); // Start slightly before No button finishes
};

// Use click/touch for better mobile support
btnNo.addEventListener('click', moveButton);
btnNo.addEventListener('mouseenter', moveButton);
btnNo.addEventListener('touchstart', (e) => { 
    e.preventDefault(); 
    moveButton(); 
});

// --- 2. Particle System ---
const createHearts = () => {
    const heartCount = 30;
    const colors = ['#ff4d6d', '#ff758f', '#c9184a', '#ffffff'];

    for (let i = 0; i < heartCount; i++) {
        const svgNS = "http://www.w3.org/2000/svg";
        const heartSvg = document.createElementNS(svgNS, "svg");
        heartSvg.setAttribute("viewBox", "0 0 24 24");
        heartSvg.classList.add("heart-particle");
        
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z");
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        path.setAttribute("fill", color);
        heartSvg.appendChild(path);
        
        const startX = window.innerWidth / 2 + (Math.random() - 0.5) * 200;
        const startY = window.innerHeight / 2 + (Math.random() - 0.5) * 100;
        
        heartSvg.style.left = `${startX}px`;
        heartSvg.style.top = `${startY}px`;
        heartSvg.style.width = "24px";
        heartSvg.style.height = "24px";
        
        particlesContainer.appendChild(heartSvg);

        gsap.to(heartSvg, {
            y: -window.innerHeight / 2 - Math.random() * 300, 
            x: (Math.random() - 0.5) * 300, 
            opacity: 0,
            scale: Math.random() * 1.5 + 0.5,
            rotation: Math.random() * 360,
            duration: 2 + Math.random() * 2,
            ease: "power1.out",
            onComplete: () => heartSvg.remove()
        });
    }
};

// --- 3. "Yes" Button Interaction ---
btnYes.addEventListener('click', () => {
    const tl = gsap.timeline();

    // Pulse the Yes button
    tl.to(btnYes, {
        scale: 1.5, 
        boxShadow: "0 0 30px 10px rgba(236, 72, 153, 0.7)",
        duration: 0.3,
        ease: "back.out(1.7)"
    })
    .call(createHearts)
    
    // Fade out hero section
    .to(heroSection, {
        opacity: 0,
        y: -50,
        duration: 0.8,
        ease: "power2.in"
    })
    
    // Hide hero and show love section
    .set(heroSection, { display: 'none' })
    .set(loveSection, { 
        display: 'flex',
        opacity: 0,
        y: 50
    })
    
    // Animate love section in
    .to(loveSection, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
    });
});

// --- 4. Final Interaction (FIXED) ---
btnReply.addEventListener('click', () => {
    const tl = gsap.timeline();

    tl.to(btnReply, {
        scale: 1.4, 
        boxShadow: "0 0 30px 10px rgba(236, 72, 153, 0.7)", 
        duration: 0.2,
        ease: "back.out(1.7)"
    })
    .call(createHearts) 

    // Fade out love section content
    .to(loveSection, {
        opacity: 0,
        y: 20,
        duration: 0.6
    }, "+=0.2")
    
    // Fade In New Background
    .to(finalBgLayer, {
        opacity: 1,
        duration: 1.5,
        ease: "power2.inOut"
    }, "-=0.3") 

    // Reveal Final Section
    .set(finalSection, { 
        display: 'flex',
        onComplete: () => {
            finalSection.style.pointerEvents = 'auto';
        }
    })
    .to(finalBox, {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "elastic.out(1, 0.75)"
    })
    .call(createHearts); 
});