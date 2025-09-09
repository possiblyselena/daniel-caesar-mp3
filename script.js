const titleEl = document.getElementById("songname");
const imageEl = document.getElementById("image");
const audioEl = document.getElementById("audio");

const playBtn = document.getElementById("play");
const playIconEl = document.getElementById("playicon");

const progressBar = document.getElementById("progress-bar");
const progressThumb = document.getElementById("progress-thumb");

let current = 0;


const songs = [
    {
        songname: "Please don't Leave",
        image: "images/pleasedontleave.jpg",
        audio: "audios/pleasedontleave.mp3",
    },

    {
        songname: "Changing Me",
        image: "images/changingme.jpg",
        audio: "audios/changingme.mp3",
    },

    {
        songname: "Pussy",
        image: "images/pussy.jpg",
        audio: "audios/pussy.mp3",
    },

    {
        songname: "Let Me Know",
        image: "images/letmeknow.jpg",
        audio: "audios/letmeknow.mp3",
    },

    {
        songname: "Creep",
        image: "images/creep.jpg",
        audio: "audios/creep.mp3",
    },

    {
        songname: "Horsepowerrrr",
        image: "images/horsepower.jpg",
        audio: "audios/horsepower.mp3",
    },
        
    {
        songname: "Mr. Nice Guy",
        image: "images/mrniceguy.jpg",
        audio: "audios/mrniceguy.mp3",
    }
]

function loadSong(index) {
    const song = songs[index];
    titleEl.textContent = song.songname;
    imageEl.src = song.image;
    audioEl.src = song.audio;
}

playBtn.addEventListener("click", () =>{
    if (audioEl.paused) {
        audioEl.play();
    } else {
        audioEl.pause();
    }
    updatePlayIcon();
});

document.getElementById("reverse").addEventListener("click", () => {
    current = (current -1 + songs.length) % songs.length;
    loadSong(current);
    audioEl.play();
    updatePlayIcon();
});

document.getElementById("forward").addEventListener("click", () => {
    current = (current + 1) % songs.length;
    loadSong(current);
    audioEl.play();
    updatePlayIcon();
})

audioEl.addEventListener("timeupdate", () => {
    const percent = (audioEl.currentTime / audioEl.duration) * 100;
    progressBar.style.width = percent + "%";
    progressThumb.style.left = percent + "%";
});

function updatePlayIcon() {
    if (audioEl.paused) {
    playIconEl.src = "images/forward.svg";
    } else {
        playIconEl.src = "images/pause.png";
    }
}

loadSong(current);