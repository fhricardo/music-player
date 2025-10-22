const musics = [
    {
        title: "Back in Black",
        artist: "AC/DC",
        src: "back-in-black-ac-dc.mp3",
        cover: "back-in-black-ac-dc.jpg"
    },
    {
        title: "Black",
        artist: "Pearl Jam",
        src: "black-pearl-jam.mp3",
        cover: "ten.jpg"
    },
    {
        title: "Enter Sandman",
        artist: "Metallica",
        src: "enter-sandman-metallica.mp3",
        cover: "enter-sandman-metallica.jpg"
    },
    {
        title: "How You Remind Me",
        artist: "Nickelback",
        src: "how-you-remind-me-nickelback.mp3",
        cover: "how-you-remind-me-nickelback.jpg"
    },
    {
        title: "Smells Like Teen Spirit",
        artist: "Nirvana",
        src: "smells-like-teen-spirit-nirvana.mp3",
        cover: "nevermind-nirvana.jpg"
    },
    {
        title: "Plush",
        artist: "Stone Temple Pilots",
        src: "plush-stone-temple-pilots.mp3",
        cover: "plush-stone-temple-pilots.jpg"
    },
    {
        title: "Red Red Wine",
        artist: "UB40",
        src: "red-red-wine-ub40.mp3",
        cover: "red-red-wine-ub40.webp"
    },
    {
        title: "Another Brick in The Wall, Part 2",
        artist: "Pink Floyd",
        src: "another-brick-in-the-wall-pt-2.mp3",
        cover: "the-wall.jpg"
    },
    {
        title: "Stairway to Heaven",
        artist: "Led Zeppelin",
        src: "stairway-to-heaven-led-zeppelin.mp3",
        cover: "stairwway-to-heaven-led-zeppelin.jpg"
    },
    {
        title: "Sultans of Swing",
        artist: "Dire Straits",
        src: "sultans-of-swing-dire-straits.mp3",
        cover: "sultans-of-swing-dire-straits.jpg"
    },
    {
        title: "Wish You Were Here",
        artist: "Pink Floyd",
        src: "wish-you-were-here-pink-floyd.mp3",
        cover: "wish-you-were-here-pink-floyd.jpg"
    },
    {
        title: "Immigrant Song",
        artist: "Led Zeppelin",
        src: "immigrant-song-led-zeppelin.mp3",
        cover: "mothership.jpg"
    }
]
const tracks = musics.length;
let playing = false;
let track = 0;
const cover = document.getElementById('cover');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const music = document.getElementById('music');
console.log(music);
// Controls
const playPause = document.getElementById('play');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const stop = document.getElementById('stop');

function playTrack() {
    music.src = `music/tracks/${musics[track].src}`;
    console.log(`Now Playing: ${musics[track].src}`);
    playPause.classList.replace('fa-play', 'fa-pause');
    cover.src = `music/covers/${musics[track].cover}`;
    title.textContent = musics[track].title;
    artist.textContent = musics[track].artist;
    music.play();
    playing = true;
}
playPause.addEventListener('click', () => {
    if (!playing) {
        playTrack();
    } else {
        music.pause();
        playPause.classList.remove('fa-solid', 'fa-pause');
        playPause.classList.add('fa-solid', 'fa-play');
        playing = false;
    }
});
next.addEventListener('click', () => {
    track = (track + 1) % tracks;
    playTrack();
});
prev.addEventListener('click', () => {
    track = (track - 1 + tracks) % tracks;
    playTrack();
});
stop.addEventListener('click', () => {
    music.pause();
    music.currentTime = 0;
    playing = false;
});