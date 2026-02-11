const audio = document.getElementById("audio");
const upload = document.getElementById("upload");
const playlistUI = document.getElementById("playlist");
const volume = document.getElementById("volume");
const search = document.getElementById("search");
const visualizer = document.getElementById("visualizer");
const bars = visualizer.querySelectorAll("span");

let songs = [];
let currentIndex = -1;

/* Upload Songs */
upload.addEventListener("change", () => {
  songs = Array.from(upload.files);
  displaySongs(songs);
});

/* Display Playlist */
function displaySongs(list) {
  playlistUI.innerHTML = "";

  list.forEach(song => {
    const li = document.createElement("li");
    li.textContent = song.name;
    li.dataset.index = songs.indexOf(song);

    li.addEventListener("click", () => {
      playSong(li.dataset.index);
    });

    playlistUI.appendChild(li);
  });
}

/* Play Song */
function playSong(index) {
  currentIndex = index;
  audio.src = URL.createObjectURL(songs[index]);
  audio.play();
}

/* Play / Pause */
function playPause() {
  if (!audio.src) return;

  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

/* Next Song */
function nextSong() {
  if (songs.length === 0) return;
  currentIndex = (currentIndex + 1) % songs.length;
  playSong(currentIndex);
}

/* Previous Song */
function prevSong() {
  if (songs.length === 0) return;
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  playSong(currentIndex);
}

/* Volume Control */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* Search */
search.addEventListener("input", () => {
  const filtered = songs.filter(song =>
    song.name.toLowerCase().includes(search.value.toLowerCase())
  );
  displaySongs(filtered);
});

/* ===== VISUALIZER CONTROL (IMPORTANT FIX) ===== */
audio.addEventListener("play", () => {
  visualizer.classList.add("playing");
});

audio.addEventListener("pause", () => {
  visualizer.classList.remove("playing");
});

audio.addEventListener("ended", () => {
  visualizer.classList.remove("playing");
});

/* Dark / Light Mode */
function toggleTheme() {
  document.body.classList.toggle("dark");
}