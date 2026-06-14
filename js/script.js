let currentSong = new Audio();
let songs = [];
let currFolder = "";

const library = [
    {
        folder: "songs/ncs",
        title: "Sleep Songs",
        description: "Songs for you",
        cover: "songs/ncs/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/karan aujla",
        title: "Karan Aujla",
        description: "Karan Aujla for you",
        cover: "songs/karan aujla/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Angry_(mood)",
        title: "Angry",
        description: "Angry mood songs",
        cover: "songs/Angry_(mood)/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Dark_(mood)",
        title: "Dark",
        description: "Dark mood songs",
        cover: "songs/Dark_(mood)/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Bright_(mood)",
        title: "Bright",
        description: "Bright mood songs",
        cover: "songs/Bright_(mood)/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Chill_(mood)",
        title: "Chill",
        description: "Chill mood songs",
        cover: "songs/Chill_(mood)/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/cs",
        title: "Copyright Songs",
        description: "Cover Songs for you",
        cover: "songs/cs/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Diljit",
        title: "Diljit Dosanjh",
        description: "Diljit Dosanjh hits",
        cover: "songs/Diljit/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Funky_(mood)",
        title: "Funky",
        description: "Funky mood songs",
        cover: "songs/Funky_(mood)/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Love_(mood)",
        title: "Love",
        description: "Love mood songs",
        cover: "songs/Love_(mood)/cover.jpg",
        tracks: []
    },
    {
        folder: "songs/Uplifting_(mood)",
        title: "Uplifting",
        description: "Uplifting songs",
        cover: "songs/Uplifting_(mood)/cover.jpg",
        tracks: []
    }
];

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function displayTrackName(track) {
    return decodeURIComponent(track)
        .replace(/\.(mp3|wav|ogg)$/i, "")
        .replaceAll("-", " ");
}

function getAlbumByFolder(folder) {
    return library.find((album) => album.folder === folder);
}

async function findAudioFiles(folder) {
    try {
        const response = await fetch(`${folder}/`);
        const html = await response.text();
        const div = document.createElement("div");
        div.innerHTML = html;

        return Array.from(div.getElementsByTagName("a"))
            .map((anchor) => decodeURIComponent(anchor.href.split("/").pop() || ""))
            .filter((file) => /\.(mp3|wav|ogg)$/i.test(file))
            .filter((file) => !/-sample\.wav$/i.test(file))
            .filter((file) => !["ncs.wav", "karan-aujla.wav", "Angry-mood.wav", "Dark-mood.wav"].includes(file));
    } catch (error) {
        return [];
    }
}

async function getSongs(folder) {
    currFolder = folder;
    const album = getAlbumByFolder(folder);
    songs = album ? [...album.tracks] : [];

    if (songs.length === 0) {
        songs = await findAudioFiles(folder);
    }

    const songUL = document.querySelector(".songList ul");
    songUL.innerHTML = "";

    if (songs.length === 0) {
        songUL.innerHTML = `<li class="empty-song">No real songs added yet</li>`;
        document.querySelector(".songinfo").innerHTML = "Add MP3/WAV songs to this playlist";
        document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
        return songs;
    }

    for (const song of songs) {
        songUL.innerHTML += `<li data-track="${song}">
            <img class="invert" width="34" src="img/music.svg" alt="">
            <div class="info">
                <div>${displayTrackName(song)}</div>
                <div>${album.title}</div>
            </div>
            <div class="playnow">
                <span>Play Now</span>
                <img class="invert" src="img/play.svg" alt="">
            </div>
        </li>`;
    }

    Array.from(document.querySelectorAll(".songList li[data-track]")).forEach((item) => {
        item.addEventListener("click", () => {
            playMusic(item.dataset.track);
        });
    });

    return songs;
}

const playMusic = (track, pause = false) => {
    if (!track) {
        document.querySelector(".songinfo").innerHTML = "No song selected";
        document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
        play.src = "img/play.svg";
        return;
    }

    currentSong.src = `${currFolder}/${encodeURIComponent(track)}`;

    if (!pause) {
        currentSong.play();
        play.src = "img/pause.svg";
    }

    document.querySelector(".songinfo").innerHTML = displayTrackName(track);
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
};

async function displayAlbums() {
    const cardContainer = document.querySelector(".cardContainer");
    cardContainer.innerHTML = "";

    for (const album of library) {
        cardContainer.innerHTML += `<div data-folder="${album.folder}" class="card">
            <div class="play">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5"
                        stroke-linejoin="round" />
                </svg>
            </div>
            <img src="${album.cover}" alt="${album.title}">
            <h2>${album.title}</h2>
            <p>${album.description}</p>
        </div>`;
    }

    Array.from(document.getElementsByClassName("card")).forEach((card) => {
        card.addEventListener("click", async (item) => {
            const playlistSongs = await getSongs(item.currentTarget.dataset.folder);
            playMusic(playlistSongs[0], playlistSongs.length === 0);
        });
    });
}

async function main() {
    await displayAlbums();
    await getSongs("songs/ncs");
    playMusic(songs[0], true);

    play.addEventListener("click", () => {
        if (!currentSong.src) {
            return;
        }

        if (currentSong.paused) {
            currentSong.play();
            play.src = "img/pause.svg";
        } else {
            currentSong.pause();
            play.src = "img/play.svg";
        }
    });

    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML =
            `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;

        if (!isNaN(currentSong.duration) && currentSong.duration > 0) {
            document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
        }
    });

    currentSong.addEventListener("ended", () => {
        play.src = "img/play.svg";
    });

    document.querySelector(".seekbar").addEventListener("click", (event) => {
        if (isNaN(currentSong.duration) || currentSong.duration === 0) {
            return;
        }

        const rect = event.currentTarget.getBoundingClientRect();
        const percent = ((event.clientX - rect.left) / rect.width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    });

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    });

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%";
    });

    previous.addEventListener("click", () => {
        currentSong.pause();
        const currentTrack = decodeURIComponent(currentSong.src.split("/").pop() || "");
        const index = songs.indexOf(currentTrack);

        if (index > 0) {
            playMusic(songs[index - 1]);
        }
    });

    next.addEventListener("click", () => {
        currentSong.pause();
        const currentTrack = decodeURIComponent(currentSong.src.split("/").pop() || "");
        const index = songs.indexOf(currentTrack);

        if (index >= 0 && index + 1 < songs.length) {
            playMusic(songs[index + 1]);
        }
    });

    document.querySelector(".range input").value = 50;
    currentSong.volume = 0.5;

    document.querySelector(".range input").addEventListener("input", (event) => {
        currentSong.volume = parseInt(event.target.value) / 100;

        if (currentSong.volume > 0) {
            document.querySelector(".volume>img").src = "img/volume.svg";
        }
    });

    document.querySelector(".volume>img").addEventListener("click", (event) => {
        if (event.target.src.includes("volume.svg")) {
            event.target.src = "img/mute.svg";
            currentSong.volume = 0;
            document.querySelector(".range input").value = 0;
        } else {
            event.target.src = "img/volume.svg";
            currentSong.volume = 0.1;
            document.querySelector(".range input").value = 10;
        }
    });
}

main();
