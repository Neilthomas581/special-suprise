function showMain() {
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('gallery-screen').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
}

function showGallery() {
    document.getElementById('main-content').classList.add('hidden');
    document.getElementById('gallery-screen').classList.remove('hidden');
}

// New function to show the special image page
function showSpecialImage() {
    // Hide all other screens
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('main-content').classList.add('hidden');
    document.getElementById('gallery-screen').classList.add('hidden');
    
    // Show the special image screen
    document.getElementById('special-image-screen').classList.remove('hidden');
}

// Update your showMain function to hide this new screen too
function showMain() {
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('gallery-screen').classList.add('hidden');
    document.getElementById('special-image-screen').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-animation');
    heart.innerHTML = '❤️'; // You can change this to any emoji
    
    // Randomize position and timing
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s"; // Between 3-5 seconds
    
    document.body.appendChild(heart);

    // Remove heart after animation finishes to keep the code fast
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create a new heart every 300 milliseconds
setInterval(createHeart, 300);

document.addEventListener('click', function(e) {
    // Create the sparkle element
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.innerHTML = '💖'; // You can use ⭐ or ✨ too!
    
    // Position it exactly where you clicked
    sparkle.style.left = e.pageX + 'px';
    sparkle.style.top = e.pageY + 'px';
    
    document.body.appendChild(sparkle);
    
    // Clean up: remove the element after the animation is done
    setTimeout(() => {
        sparkle.remove();
    }, 800);
});