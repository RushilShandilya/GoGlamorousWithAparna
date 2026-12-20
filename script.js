function duplicateTilesForSeamlessLoop() {
  document.querySelectorAll(".marquee-track").forEach((track) => {
    const originalTiles = Array.from(track.children);
    originalTiles.forEach((tile) => {
      const duplicate = tile.cloneNode(true);
      duplicate.alt = "";
      duplicate.setAttribute("aria-hidden", "true");
      track.appendChild(duplicate);
    });
  });
}

duplicateTilesForSeamlessLoop();
document.getElementById("current-year").textContent = new Date().getFullYear();
