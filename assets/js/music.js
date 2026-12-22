const FOREVER_SONGS = [
  { title: "Hun Ishq Main", artist: "Atif Aslam • New Release", id: "cn84fZBjgnI" },
  { title: "Safar Main Hu", artist: "Atif Aslam • Trending", id: "L0lAd6JdeU8" },
  { title: "Subah Aye", artist: "Atif Aslam • Romantic", id: "3QXg2N3o4nE" },
  { title: "Tu Hi Mera Raazdaan", artist: "Atif Aslam • Soulful", id: "qpZd1ahmKNs" },
  { title: "Woh Lamhe 2026", artist: "Atif Aslam • Classic", id: "xgwqmG_ykeI" }
];

document.addEventListener("DOMContentLoaded", () => {
  const player = document.getElementById("ytPlayer");
  const titleEl = document.getElementById("songTitle");
  const artistEl = document.getElementById("songArtist");
  const playlistEl = document.getElementById("playlist");
  if (!player || !playlistEl) return;

  let activeIdx = 0;

  function renderPlaylist() {
    playlistEl.innerHTML = FOREVER_SONGS.map((s, i) => `
      <li class="${i === activeIdx ? "active" : ""}" data-idx="${i}">
        <span>🎵 ${s.title}</span>
        <small>${s.artist.split("•")[0]}</small>
      </li>
    `).join("");

    playlistEl.querySelectorAll("li").forEach((li) => {
      li.addEventListener("click", () => {
        activeIdx = Number(li.dataset.idx);
        const s = FOREVER_SONGS[activeIdx];
        titleEl.textContent = s.title;
        artistEl.textContent = s.artist;
        player.src = `https://www.youtube.com/embed/${s.id}?autoplay=1&rel=0`;
        renderPlaylist();
      });
    });
  }

  renderPlaylist();
});
