const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const coverEl = document.getElementById("cover");

const songs = [
    {
        title: "Let Go My Hand",
        artist: "J. Cole",
        src: "let-go-my-hand.mp3",
        cover: "jcole.jpeg"
    },
    {
        title: "Outside",
        artist: "J Hus, Skepta",
        src: "outside-jhus,skepta.mp3",
        cover: "cover2.jpg"
    },
    {
        title: "Worldwide",
        artist: "Asake",
        src: "worldwide.mp3",
        cover: "worldwide.jpeg"
    }
];

let songIndex = 0;
let isPlaying = false;

/* Load song */
function loadSong(song) {
    titleEl.textContent = song.title;
    artistEl.textContent = song.artist;
    audio.src = song.src;
    coverEl.src = song.cover;
}

loadSong(songs[songIndex]);

/* Play / Pause */
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        audio.pause();
        playBtn.textContent = "▶";
    } else {
        audio.play();
        playBtn.textContent = "⏸";
    }
    isPlaying = !isPlaying;
});

/* Next song */
nextBtn.addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    playBtn.textContent = "⏸";
    isPlaying = true;
});

/* Previous song */
prevBtn.addEventListener("click", () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    playBtn.textContent = "⏸";
    isPlaying = true;
});

/* Progress update */
audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

/* Duration */
audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audio.duration);
});

/* Seek */
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

/* Auto next */
audio.addEventListener("ended", () => {
    nextBtn.click();
});

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
}