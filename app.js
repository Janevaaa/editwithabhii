/* ============================================
   1. Hero Video Slider
   ============================================ */

const slider = document.querySelector('.video-slider');
const cards = document.querySelectorAll('.video-card');
const prevBtn = document.querySelector('.prev-arrow');
const nextBtn = document.querySelector('.next-arrow');
const heroContainer = document.querySelector('.hero-slider-container');

let currentIndex = 0;
const totalCards = cards.length;
let autoSlideInterval = null;
let isHovering = false;

const AUTO_SLIDE_DELAY = 4000; // 4 seconds between slides

/**
 * Centers the active card in the viewport using translateX.
 */
function getSliderOffset() {
    const activeCard = cards[currentIndex];
    const cardCenterInSlider = activeCard.offsetLeft + (activeCard.offsetWidth / 2);
    const viewportCenter = window.innerWidth / 2;
    return viewportCenter - cardCenterInSlider;
}

/**
 * Updates slider position, active states, video playback, and control icons.
 */
function updateSlider() {
    cards.forEach((card, index) => {
        const video = card.querySelector('video');
        const playPauseIcon = card.querySelector('.play-pause-btn i');
        const muteIcon = card.querySelector('.mute-btn i');
        const infoPopup = card.querySelector('.info-popup');

        if (index === currentIndex) {
            card.classList.add('active');
            video.play().catch(() => {});
            playPauseIcon.className = 'fas fa-pause';
        } else {
            card.classList.remove('active');
            video.pause();
            video.currentTime = 0;
            playPauseIcon.className = 'fas fa-play';
            if (infoPopup) infoPopup.classList.remove('visible');
        }

        muteIcon.className = video.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
    });

    const offset = getSliderOffset();
    slider.style.transform = `translateX(${offset}px)`;
}

/**
 * Auto-slide: advances to next slide on a timer.
 * Pauses when the user hovers over the carousel.
 */
function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
        if (!isHovering) {
            currentIndex = (currentIndex + 1) % totalCards;
            updateSlider();
        }
    }, AUTO_SLIDE_DELAY);
}

function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}

// Pause auto-slide on hover, resume on mouse leave
heroContainer.addEventListener('mouseenter', () => {
    isHovering = true;
});

heroContainer.addEventListener('mouseleave', () => {
    isHovering = false;
});

// Arrow navigation (resets auto-slide timer)
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalCards;
    updateSlider();
    startAutoSlide(); // Reset timer after manual interaction
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateSlider();
    startAutoSlide();
});

// Click on a side card to bring it into focus
cards.forEach((card, index) => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('.control-btn') || e.target.closest('.info-btn')) return;
        if (index !== currentIndex) {
            currentIndex = index;
            updateSlider();
            startAutoSlide();
        }
    });
});

// Recalculate centering on window resize
window.addEventListener('resize', () => {
    const offset = getSliderOffset();
    slider.style.transform = `translateX(${offset}px)`;
});


/* ============================================
   1b. Video Controls — Play/Pause & Mute/Unmute
   ============================================ */

document.querySelectorAll('.play-pause-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.video-card');
        const video = card.querySelector('video');
        const icon = btn.querySelector('i');

        if (video.paused) {
            video.play().catch(() => {});
            icon.className = 'fas fa-pause';
        } else {
            video.pause();
            icon.className = 'fas fa-play';
        }
    });
});

document.querySelectorAll('.mute-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.video-card');
        const video = card.querySelector('video');
        const icon = btn.querySelector('i');

        video.muted = !video.muted;
        icon.className = video.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
    });
});


/* ============================================
   1c. Info Button — Toggle Description Popup
   ============================================ */

document.querySelectorAll('.info-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.video-card');
        const popup = card.querySelector('.info-popup');

        document.querySelectorAll('.info-popup.visible').forEach(p => {
            if (p !== popup) p.classList.remove('visible');
        });

        popup.classList.toggle('visible');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.info-btn') && !e.target.closest('.info-popup')) {
        document.querySelectorAll('.info-popup.visible').forEach(p => {
            p.classList.remove('visible');
        });
    }
});


// Initialize on page load
window.addEventListener('load', () => {
    updateSlider();
    startAutoSlide();
});


/* ============================================
   2. Rotating Stats Text
   ============================================ */

const textItems = document.querySelectorAll('.rotating-text-item');
let currentItemIndex = 0;

setInterval(() => {
    if (textItems.length > 0) {
        textItems[currentItemIndex].classList.remove('active');
        currentItemIndex = (currentItemIndex + 1) % textItems.length;
        textItems[currentItemIndex].classList.add('active');
    }
}, 3000);


/* ============================================
   3. Dynamic Footer Year
   ============================================ */

const yearSpan = document.getElementById('current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


/* ============================================
   4. Mobile Menu — Expand Header
   ============================================ */

const hamburgerBtn = document.getElementById('hamburger-btn');
const mainHeader = document.getElementById('main-header');

hamburgerBtn.addEventListener('click', () => {
    mainHeader.classList.toggle('expanded');
    hamburgerBtn.classList.toggle('active');
});

// Close dropdown when clicking a link
document.querySelectorAll('.dropdown-link').forEach(link => {
    link.addEventListener('click', () => {
        mainHeader.classList.remove('expanded');
        hamburgerBtn.classList.remove('active');
    });
});