// Get elements
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playlistEl = document.getElementById("playlist");

// Playlist (Make sure filenames match exactly in your music folder)
const songs = [
    {
        file: "song1.mp3",
        title: "Dreamscape",
        artist: "Royalty Free Music"
    },
    {
        file: "song2.mp3",
        title: "Night Drive",
        artist: "Royalty Free Music"
    },
    {
        file: "song3.mp3",
        title: "Inspiration",
        artist: "Royalty Free Music"
    }
];

let songIndex = 0;
let isPlaying = false;

// Load a song
function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = `music/${song.file}`; // This will work on GitHub as long as music folder is included
}

// Play / Pause
function playPause() {
    isPlaying ? pauseSong() : playSong();
}

function playSong() {
    audio.play();
    isPlaying = true;
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
}

// Next / Previous
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

// Update progress bar
audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", nextSong); // Autoplay next

function updateProgress() {
    if (!audio.duration) return;
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = progressPercent + "%";
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
}

// Seek on click
function setProgress(e) {
    const width = e.currentTarget.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
}

// Volume control
function setVolume(value) {
    audio.volume = value;
}

// Format time mm:ss
function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Build playlist UI
songs.forEach((song, index) => {
    const item = document.createElement("div");
    item.textContent = `${song.title} - ${song.artist}`;
    item.addEventListener("click", () => {
        songIndex = index;
        loadSong(song);
        playSong();
    });
    playlistEl.appendChild(item);
});

// Load first song
loadSong(songs[songIndex]);
