// script.js
// Assumes songs.js is loaded before this file and exposes `songs` array

// DOM elements
const homeCardsContainer = document.getElementById('home-cards');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const navHome = document.getElementById('nav-home');
const navSearch = document.getElementById('nav-search');

const nowPlayingText = document.getElementById('now-playing');
const playBtnIcon = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.querySelector('.progress-bar');
const volumeBar = document.querySelector('.volume-bar');

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

let audio = new Audio();
let currentIndex = 0;
let isPlaying = false;
let likedSongs = [];
let userPlaylist = [];

// --- Utility to create card HTML ---
function createCard(song, index) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.index = index;

  const imagePath = song.image || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'; // fallback
  const isLiked = likedSongs.includes(song);
card.innerHTML = `
  <div class="card-img-container">
    <img src="${imagePath}" alt="${escapeHtml(song.title)}" loading="lazy" />
    <div class="play-button" data-index="${index}"><ion-icon name="play"></ion-icon></div>
  </div>
  <h4>${escapeHtml(song.title)}</h4>
  <p>${escapeHtml(song.artist)}</p>
  <ion-icon 
    class="like-btn ${isLiked ? 'liked' : ''}" 
    data-index="${index}" 
    name="${isLiked ? 'heart' : 'heart-outline'}"></ion-icon>
`;



  return card;
}

// --- Render home cards ---
function renderHome() {
  homeCardsContainer.innerHTML = '';
  songs.forEach((s, i) => {
    const card = createCard(s, i);
    homeCardsContainer.appendChild(card);
  });
  attachCardEvents();
}

// --- Attach events to card buttons ---
function attachCardEvents() {
  // play-button overlay clicks
  // like button
document.querySelectorAll('.like-btn').forEach(btn => {
  btn.onclick = (e) => {
    e.stopPropagation();
    const idx = Number(btn.dataset.index);
    toggleLike(idx);
  };
});
  document.querySelectorAll('.card').forEach(card => {
    card.onclick = () => {
      const idx = Number(card.dataset.index);
      playSongAtIndex(idx);
    };
    card.ondblclick=()=>{
      const idx=
      Number(card.dataset.index);
      addToPlaylist(idx);
    }
  });
}
function toggleLike(index) {
  const song = songs[index];
  const btn = document.querySelector(`.like-btn[data-index="${index}"]`);
  
  if (likedSongs.includes(song)) {
    likedSongs = likedSongs.filter(s => s !== song);
    btn.classList.remove("liked");
    btn.setAttribute("name", "heart-outline");
  } else {
    likedSongs.push(song);
    btn.classList.add("liked");
    btn.setAttribute("name", "heart");
  }
  
  renderLiked();
}

function renderLiked() {
  const container = document.getElementById('liked-songs-container');
  container.innerHTML = '';
  likedSongs.forEach(s => {
    const index = songs.indexOf(s);
    const card = createCard(s, index);
    container.appendChild(card);
  });
  attachCardEvents();
}
document.getElementById('create-playlist').addEventListener('click', () => {
  const name = prompt("Enter a playlist name:");
  if (name) {
    alert(`Playlist "${name}" created! Now add songs manually (double-click on song cards).`);
    userPlaylist = []; // reset playlist
    renderPlaylist();
    showSection('playlist-section');
  }
});
document.querySelectorAll('.card').forEach(card => {
  card.ondblclick = () => {
    const idx = Number(card.dataset.index);
    addToPlaylist(idx);
  };
});
function addToPlaylist(index) {
  const song = songs[index];
  if (!userPlaylist.includes(song)) {
    userPlaylist.push(song);
  }
  renderPlaylist();
}

function renderPlaylist() {
  const container = document.getElementById('playlist-songs');
  container.innerHTML = '';
  userPlaylist.forEach(s => {
    const index = songs.indexOf(s);
    const card = createCard(s, index);
    container.appendChild(card);
  });
  attachCardEvents();
}
function showSection(id) {
  document.querySelectorAll('main section').forEach(sec => sec.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}
document.getElementById('liked-songs').addEventListener('click', () => {
  showSection('liked-section');
  renderLiked();
});

document.getElementById('nav-home').addEventListener('click', () => showSection('home-section'));
document.getElementById('nav-search').addEventListener('click', () => showSection('search-section'));
document.getElementById('nav-playlist').addEventListener('click', () => showSection('playlist-section'));
// --- Play a song by index ---
function playSongAtIndex(index) {
  if (!songs[index]) return;
  currentIndex = index;
  audio.src = songs[currentIndex].src;
  audio.play().catch(err => {
    // autoplay restrictions may require user interaction
    console.warn('Play prevented:', err);
  });
  isPlaying = true;
  updatePlayIcon();
  updateNowPlaying();
}

// --- Update Now Playing Text ---
function updateNowPlaying() {
  const s = songs[currentIndex];
  nowPlayingText.textContent = `${s.title} — ${s.artist}`;
}

// --- Toggle play/pause ---
function togglePlayPause() {
  if (!audio.src) {
    // first time play load currentIndex
    playSongAtIndex(currentIndex);
    return;
  }
  if (audio.paused) {
    audio.play();
    isPlaying = true;
  } else {
    audio.pause();
    isPlaying = false;
  }
  updatePlayIcon();
}

function updatePlayIcon() {
  playBtnIcon.setAttribute('name', audio.paused ? 'play-outline' : 'pause-outline');
}

// --- Next / Prev ---
function playNext() {
  currentIndex = (currentIndex + 1) % songs.length;
  playSongAtIndex(currentIndex);
}
function playPrev() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  playSongAtIndex(currentIndex);
}

// --- Progress & Volume ---
// Format seconds -> mm:ss
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? "0" + secs : secs}`;
}

// Update progress + current time
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progressBar.max = audio.duration;
    progressBar.value = audio.currentTime;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
});

// Set duration when song metadata is loaded
audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

// Seek song
progressBar.addEventListener("input", () => {
  audio.currentTime = progressBar.value;
});


progressBar.addEventListener('input', () => {
  if (!audio.duration) return;
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

volumeBar.addEventListener('input', () => {
  audio.volume = volumeBar.value / 100;
});

// Auto next when ended
audio.addEventListener('ended', () => {
  playNext();
});

// --- Search / Render search results ---
function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  searchResults.innerHTML = '';
  if (!q) return;
  const filtered = songs.filter(s => (s.title + ' ' + s.artist).toLowerCase().includes(q));
  filtered.forEach((s, i) => {
    // Use index from original songs array
    const index = songs.indexOf(s);
    const card = createCard(s, index);
    searchResults.appendChild(card);
  });
  attachCardEvents();
}

// --- Navigation handlers ---
navHome.addEventListener('click', () => {
  document.getElementById('home-section').style.display = 'block';
  document.getElementById('search-section').style.display = 'none';
});
navSearch.addEventListener('click', () => {
  document.getElementById('home-section').style.display = 'none';
  document.getElementById('search-section').style.display = 'block';
  setTimeout(() => document.getElementById('search-input').focus(), 100);
});

// search input
searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));


// control buttons
playBtnIcon.addEventListener('click', togglePlayPause);
nextBtn.addEventListener('click', playNext);
prevBtn.addEventListener('click', playPrev);

// initialize
function init() {
  // Render UI
  renderHome();

  // Preload first song metadata (do not autoplay)
  if (songs.length > 0) {
    audio.src = songs[0].src;
    updateNowPlaying();
    // Set default volume from slider
    audio.volume = volumeBar.value / 100;
    updatePlayIcon();
  }
}

init();

/* small helper to escape HTML when injecting strings */
function escapeHtml(str){
  if (!str) return '';
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'": '&#39;'
  })[m]);
}