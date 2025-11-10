// Get references to audio elements and buttons
const track1Audio = document.getElementById('track1');
const track2Audio = document.getElementById('track2');
const enterBtn = document.getElementById('enter-btn');
const statusDiv = document.getElementById('status');
const controller = document.getElementById('controller');
const playPauseBtn = document.getElementById('play-pause-btn');
const restartBtn = document.getElementById('restart-btn');

// Track which audio is currently playing
let currentlyPlaying = null;
let assignedTrack = null;

// Function to get URL parameter
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Function to determine which track to play
function determineTrack() {
    // Priority 1: Check URL parameter
    const urlTrack = getUrlParameter('track');
    if (urlTrack === '1' || urlTrack === '2') {
        console.log(`Track ${urlTrack} assigned via URL parameter (temporary)`);
        return parseInt(urlTrack);
    }
    
    // Priority 2: Check localStorage
    const savedTrack = localStorage.getItem('assignedTrack');
    if (savedTrack === '1' || savedTrack === '2') {
        console.log(`Track ${savedTrack} retrieved from localStorage`);
        return parseInt(savedTrack);
    }
    
    // Priority 3: Random assignment (40% Track 1, 60% Track 2)
    const random = Math.random();
    const newTrack = random < 0.4 ? 1 : 2;
    
    // Save to localStorage for future visits
    localStorage.setItem('assignedTrack', newTrack.toString());
    console.log(`Track ${newTrack} randomly assigned (${random < 0.4 ? '40%' : '60%'} group) and saved to localStorage`);
    
    return newTrack;
}

// Function to update play/pause button text
function updatePlayPauseButton() {
    if (currentlyPlaying && !currentlyPlaying.paused) {
        playPauseBtn.textContent = '⏸️ Pause';
    } else {
        playPauseBtn.textContent = '▶️ Play';
    }
}

// Function to stop all audio
function stopAllAudio() {
    track1Audio.pause();
    track1Audio.currentTime = 0;
    track2Audio.pause();
    track2Audio.currentTime = 0;
    
    // Remove playing class from button
    enterBtn.classList.remove('playing');
    
    // Hide controller
    controller.style.display = 'none';
}

// Function to play the assigned track
function playAssignedTrack() {
    // Determine which track to play
    assignedTrack = determineTrack();
    
    // Select the appropriate audio element
    const audioToPlay = assignedTrack === 1 ? track1Audio : track2Audio;
    
    // Stop any currently playing audio
    stopAllAudio();
    
    // Play the selected track
    audioToPlay.play().then(() => {
        currentlyPlaying = audioToPlay;
        enterBtn.classList.add('playing');
        statusDiv.textContent = `Now playing...`;
        controller.style.display = 'block';
        updatePlayPauseButton();
    }).catch((error) => {
        console.error('Error playing audio:', error);
        statusDiv.textContent = 'Error: Could not play audio file';
    });
}

// Enter button - plays assigned track
enterBtn.addEventListener('click', () => {
    // If audio is playing, stop it
    if (currentlyPlaying && !currentlyPlaying.paused) {
        stopAllAudio();
        currentlyPlaying = null;
        statusDiv.textContent = 'Click Enter to begin';
        return;
    }
    
    // Otherwise, play the assigned track
    playAssignedTrack();
});

// Play/Pause button functionality
playPauseBtn.addEventListener('click', () => {
    if (currentlyPlaying) {
        if (currentlyPlaying.paused) {
            currentlyPlaying.play();
            statusDiv.textContent = 'Resumed playback';
        } else {
            currentlyPlaying.pause();
            statusDiv.textContent = 'Paused';
        }
        updatePlayPauseButton();
    }
});

// Restart button functionality
restartBtn.addEventListener('click', () => {
    if (currentlyPlaying) {
        currentlyPlaying.currentTime = 0;
        currentlyPlaying.play();
        statusDiv.textContent = 'Restarted from beginning';
        updatePlayPauseButton();
    }
});

// Event listeners for when audio ends
track1Audio.addEventListener('ended', () => {
    enterBtn.classList.remove('playing');
    currentlyPlaying = null;
    controller.style.display = 'none';
    statusDiv.textContent = 'Track finished. Click Enter to play again';
});

track2Audio.addEventListener('ended', () => {
    enterBtn.classList.remove('playing');
    currentlyPlaying = null;
    controller.style.display = 'none';
    statusDiv.textContent = 'Track finished. Click Enter to play again';
});

// Log assignment info on page load (for debugging)
console.log('=== Dark Forest Audio Player ===');
console.log('Assignment Priority:');
console.log('1. URL Parameter (?track=1 or ?track=2) - Temporary override');
console.log('2. localStorage - Persistent assignment');
console.log('3. Random (40% Track 1, 60% Track 2) - Saved to localStorage');
