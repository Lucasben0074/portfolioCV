/* ============================================
   LANDING / PORTFOLIO TRANSITION
============================================ */

const enterButton = document.getElementById("enterButton");
const landingScreen = document.getElementById("landingScreen");
const transitionScreen = document.getElementById("transitionScreen");
const portfolioScreen = document.getElementById("portfolioScreen");
const enterSound = document.getElementById("enterSound");

enterButton.addEventListener("click", () => {
    enterSound
        .play()
        .catch(() => {});

    landingScreen.classList.add("hide");

    setTimeout(() => {
        landingScreen.style.display = "none";
        transitionScreen.classList.add("active");
    }, 500);

    setTimeout(() => {
        transitionScreen.classList.remove("active");
        portfolioScreen.classList.add("active");

        document.body.style.overflow = "auto";
        window.scrollTo(0, 0);
    }, 2500);
});

/* ============================================
   MUSIC TRACKS
============================================ */


const tracks = [
    {
        title: "Aerial Outsiders",
        type: "Videogame Music",
        file: "assets/audio/tracks/outsidersMainTrack.wav"
    },
    {
        title: "Opening Cinematic",
        type: "Cinematic Videogame Music",
        file: "assets/audio/tracks/openingCinematic.wav"
    },
    {
        title: "Introduction Song",
        type: "Introduction Song",
        file: "assets/audio/tracks/introductionSong.wav"
    },
    {
        title: "RBN Beat",
        type: "Beat",
        file: "assets/audio/tracks/rnbBeat.mp3"
    },
    {
        title: "Song: inspired vol 1 ",
        type: "Song",
        file: "assets/audio/tracks/Song1.wav"
    },
    {
        title: "Song: Inspired vol 2",
        type: "Song",
        file: "assets/audio/tracks/Song2.mp3"
    }
    
];

/* ============================================
   PLAYER ELEMENTS
============================================ */

const musicPlayer = document.getElementById("musicPlayer");
const playPauseButton = document.getElementById("playPause");
const previousTrackButton = document.getElementById("previousTrack");
const nextTrackButton = document.getElementById("nextTrack");

const currentTrackTitle = document.getElementById("currentTrackTitle");
const currentTrackType = document.getElementById("currentTrackType");

const progressBar = document.getElementById("progressBar");
const progress = document.getElementById("progress");

const currentTimeElement = document.getElementById("currentTime");
const durationElement = document.getElementById("duration");

const trackList = document.getElementById("trackList");

let currentTrackIndex = 0;
let isPlaying = false;

/* ============================================
   HELPERS
============================================ */

function setPlayIcon() {
    playPauseButton.innerHTML = '<i class="fa-solid fa-play"></i>';
}

function setPauseIcon() {
    playPauseButton.innerHTML = '<i class="fa-solid fa-pause"></i>';
}

/* ============================================
   GENERATE TRACK LIST
============================================ */

function generateTrackList() {
    trackList.innerHTML = "";

    tracks.forEach((track, index) => {
        const item = document.createElement("div");

        item.classList.add("track-item");

        item.innerHTML = `
            <span class="track-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <span class="track-name">
                ${track.title}
            </span>

            <span class="track-category">
                ${track.type}
            </span>
        `;

        item.addEventListener("click", () => {
            loadTrack(index);
            playTrack();
        });

        trackList.appendChild(item);
    });
}

/* ============================================
   LOAD TRACK
============================================ */

function loadTrack(index) {
    currentTrackIndex = index;

    const track = tracks[currentTrackIndex];

    musicPlayer.src = track.file;

    currentTrackTitle.textContent = track.title;
    currentTrackType.textContent = track.type;

    progress.style.width = "0%";
    currentTimeElement.textContent = "0:00";
    durationElement.textContent = "0:00";

    updateActiveTrack();
}

/* ============================================
   PLAY / PAUSE
============================================ */

function playTrack() {
    musicPlayer
        .play()
        .then(() => {
            isPlaying = true;
            setPauseIcon();
        })
        .catch(error => {
            console.log("Could not play audio:", error);
        });
}

function pauseTrack() {
    musicPlayer.pause();

    isPlaying = false;
    setPlayIcon();
}

playPauseButton.addEventListener("click", () => {
    if (isPlaying) {
        pauseTrack();
    } else {
        playTrack();
    }
});

/* ============================================
   NEXT / PREVIOUS
============================================ */

function nextTrack() {
    currentTrackIndex++;

    if (currentTrackIndex >= tracks.length) {
        currentTrackIndex = 0;
    }

    loadTrack(currentTrackIndex);
    playTrack();
}

nextTrackButton.addEventListener("click", nextTrack);

function previousTrack() {
    currentTrackIndex--;

    if (currentTrackIndex < 0) {
        currentTrackIndex = tracks.length - 1;
    }

    loadTrack(currentTrackIndex);
    playTrack();
}

previousTrackButton.addEventListener("click", previousTrack);

/* ============================================
   AUDIO METADATA / PROGRESS
============================================ */

musicPlayer.addEventListener("loadedmetadata", () => {
    durationElement.textContent = formatTime(musicPlayer.duration);
});

musicPlayer.addEventListener("timeupdate", () => {
    if (!musicPlayer.duration) {
        return;
    }

    const percentage =
        (musicPlayer.currentTime / musicPlayer.duration) * 100;

    progress.style.width = `${percentage}%`;

    currentTimeElement.textContent =
        formatTime(musicPlayer.currentTime);

    durationElement.textContent =
        formatTime(musicPlayer.duration);
});

/* ============================================
   SEEK
============================================ */

progressBar.addEventListener("click", event => {
    if (!musicPlayer.duration) {
        return;
    }

    const rectangle = progressBar.getBoundingClientRect();
    const clickedPosition = event.clientX - rectangle.left;
    const percentage = clickedPosition / rectangle.width;

    musicPlayer.currentTime =
        percentage * musicPlayer.duration;
});

/* ============================================
   TRACK FINISHED
============================================ */

musicPlayer.addEventListener("ended", nextTrack);

musicPlayer.addEventListener("pause", () => {
    if (!musicPlayer.ended) {
        isPlaying = false;
        setPlayIcon();
    }
});

/* ============================================
   ACTIVE TRACK
============================================ */

function updateActiveTrack() {
    const trackItems =
        document.querySelectorAll(".track-item");

    trackItems.forEach((item, index) => {
        item.classList.toggle(
            "active",
            index === currentTrackIndex
        );
    });
}

/* ============================================
   TIME FORMAT
============================================ */

function formatTime(seconds) {
    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
}

/* ============================================
   INITIALIZE
============================================ */

generateTrackList();
loadTrack(0);
setPlayIcon();

/* ----------------------------------------------------------
   MOUSE GLOW
---------------------------------------------------------- */

const mouseGlow =
    document.createElement("div");

mouseGlow.classList.add(
    "mouse-glow"
);

document.body.appendChild(
    mouseGlow
);


document.addEventListener(
    "mousemove",
    event => {

        mouseGlow.style.left =
            `${event.clientX}px`;

        mouseGlow.style.top =
            `${event.clientY}px`;

        mouseGlow.style.opacity =
            "1";

    }
);


document.addEventListener(
    "mouseleave",
    () => {

        mouseGlow.style.opacity =
            "0";

    }
);



/* ----------------------------------------------------------
   SCROLL REVEAL
---------------------------------------------------------- */

const revealElements = [

    ...document.querySelectorAll(
        ".section-header"
    ),

    ...document.querySelectorAll(
        ".project-card"
    ),

    ...document.querySelectorAll(
        ".featured-music"
    ),

    ...document.querySelectorAll(
        ".music-player-section"
    ),

    ...document.querySelectorAll(
        ".studio-workspace"
    ),

    ...document.querySelectorAll(
        ".equipment-card"
    ),

    ...document.querySelectorAll(
        ".about-photo"
    ),

    ...document.querySelectorAll(
        ".about-content"
    ),

    ...document.querySelectorAll(
        ".contact-links"
    )

];


revealElements.forEach(
    element => {

        element.classList.add(
            "reveal"
        );

    }
);


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add(
                                "visible"
                            );


                        revealObserver
                            .unobserve(
                                entry.target
                            );

                    }

                }
            );

        },

        {

            threshold: .12,

            rootMargin:
                "0px 0px -60px 0px"

        }

    );


revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);



/* ----------------------------------------------------------
   STAGGER PARA EQUIPAMIENTO
---------------------------------------------------------- */

const equipmentCards =
    document.querySelectorAll(
        ".equipment-card"
    );


equipmentCards.forEach(
    (card, index) => {

        card.style.transitionDelay =
            `${index * 70}ms`;

    }
);



/* ----------------------------------------------------------
   NAVBAR SCROLL EFFECT
---------------------------------------------------------- */

const navbar =
    document.getElementById(
        "navbar"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 40
        ) {

            navbar.classList.add(
                "scrolled"
            );

        }

        else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);



/* ----------------------------------------------------------
   ACTIVE NAV LINK
---------------------------------------------------------- */

const sections =
    document.querySelectorAll(
        "#development, #audio, #studio, #about, #contact"
    );


const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


const navigationObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        navigationLinks
                            .forEach(
                                link => {

                                    link.classList
                                        .remove(
                                            "active"
                                        );

                                }
                            );


                        const activeLink =
                            document.querySelector(
                                `.nav-links a[href="#${entry.target.id}"]`
                            );


                        if (
                            activeLink
                        ) {

                            activeLink.classList
                                .add(
                                    "active"
                                );

                        }

                    }

                }
            );

        },

        {

            rootMargin:
                "-40% 0px -50% 0px"

        }

    );


sections.forEach(
    section => {

        navigationObserver.observe(
            section
        );

    }
);



/* ----------------------------------------------------------
   EXTERNAL LINKS SECURITY
---------------------------------------------------------- */

document
    .querySelectorAll(
        'a[target="_blank"]'
    )
    .forEach(
        link => {

            link.setAttribute(
                "rel",
                "noopener noreferrer"
            );

        }
    );