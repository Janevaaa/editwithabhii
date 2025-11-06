
// 1. SELECT the element we want to animate
const title = document.querySelector('.works-title');
const scrollIndicator = document.querySelector('.scroll-indicator');
const blurBar = document.querySelector('.header-blur-bar');


window.addEventListener('scroll', () => {

    // Get how many pixels we've scrolled from the top
    let scrollY = window.scrollY;

    if (scrollY > 10) {
        scrollIndicator.style.opacity = '0';
        blurBar.classList.add('scrolled');
    } else {
        scrollIndicator.style.opacity = '1'; // Or '0.4' to match your CSS
        blurBar.classList.remove('scrolled');
    }

    // --- 3. DO THE MATH ---

    let newSize = 6 - (scrollY / 100); 

    // Don't let it get smaller than 2rem (our 'header' size)
    if (newSize < 3) newSize = 3;

    let newTop = 50 - (scrollY / 10); 

    // Don't let it go past 5% (our 'header' position)
    if (newTop < 5) newTop = 5;

    // --- 4. APPLY THE NEW STYLES ---

    // requestAnimationFrame makes this animation smoother than
    // just changing the style directly.
    window.requestAnimationFrame(() => {
        title.style.fontSize = `${newSize}rem`;
        title.style.top = `${newTop}%`;
        // Keep it centered horizontally
        title.style.transform = 'translate(-50%, -50%)';
    });
}); 

// 
// --- PASTE THE NEW CODE STARTING HERE ---
// 

/* --- Modal Logic --- */

// 1. Select all the new elements
const videoModal = document.getElementById('video-modal');
const modalVideoPlayer = document.getElementById('modal-video');
const closeModalButton = document.getElementById('close-modal');
const workItems = document.querySelectorAll('.work-item');
const modalOverlay = document.querySelector('.modal-overlay');

// 2. Create function to open the modal
function openModal(videoSrc) {
    if (videoSrc) { // Only open if there's a video source
        modalVideoPlayer.src = videoSrc;
        videoModal.style.display = 'block';
    }
}

// 3. Create function to close the modal
function closeModal() {
    videoModal.style.display = 'none';
    
    modalVideoPlayer.src = ""; // Clear the source
}

// 4. Add click listeners to all work cards
workItems.forEach(item => {
    item.addEventListener('click', () => {
        const videoSrc = item.getAttribute('data-video-src');
        openModal(videoSrc);
    });
});

// 5. Add click listeners to close the modal
closeModalButton.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

/* --- Rotating Text Logic --- */

// 1. Select all the text items
const textItems = document.querySelectorAll('.rotating-text-item');
let currentItemIndex = 0; // This tracks which item is active

// 2. Set an interval to run this function every 3 seconds
const rotateTextInterval = setInterval(() => {
    
    // Check if we have items (so it doesn't crash)
    if (textItems.length > 0) {
        // 3. Get the current item and remove 'active' (it fades out)
        let currentItem = textItems[currentItemIndex];
        currentItem.classList.remove('active');
        
        // 4. Calculate the *next* item's index
        // The '%' (modulo) makes it loop back to 0
        currentItemIndex = (currentItemIndex + 1) % textItems.length;
        
        // 5. Get the next item and add 'active' (it fades in)
        let nextItem = textItems[currentItemIndex];
        nextItem.classList.add('active');
    }
    
}, 3000); // 3000ms = 3 seconds. Change this number to go faster/slower

// 1. Select the new elements
const contactButton = document.getElementById('email-copy-button');
const clipboardPopup = document.getElementById('clipboard-popup');

// 2. Add a click listener to the button
// Make sure the button and popup exist before adding a listener
if (contactButton && clipboardPopup) {
    contactButton.addEventListener('click', () => {
        // 3. Get the email from our 'data-email' attribute
        const emailToCopy = contactButton.getAttribute('data-email');
        
        // 4. Use the modern Clipboard API
        navigator.clipboard.writeText(emailToCopy).then(() => {
            // --- Success! ---
            
            // 5. Show the popup
            clipboardPopup.classList.add('show');
            
            // 6. Hide the popup after 2.5 seconds
            setTimeout(() => {
                clipboardPopup.classList.remove('show');
            }, 2500); // 2500ms = 2.5 seconds
            
        }).catch(err => {
            // --- Error ---
            console.error('Failed to copy email: ', err);
        });
    });
}