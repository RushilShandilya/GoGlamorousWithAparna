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

function setUpNavigationMenu() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("site-navigation");
  const dropdown = document.querySelector(".dropdown");
  const dropdownToggle = document.querySelector(".dropdown-toggle");

  const setDropdownOpen = (isOpen) => {
    dropdown.classList.toggle("open", isOpen);
    dropdownToggle.setAttribute("aria-expanded", String(isOpen));
  };
  const setMenuOpen = (isOpen) => {
    navigation.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    if (!isOpen) setDropdownOpen(false);
  };

  menuToggle.addEventListener("click", () => setMenuOpen(!navigation.classList.contains("open")));
  dropdownToggle.addEventListener("click", () => setDropdownOpen(!dropdown.classList.contains("open")));
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) setDropdownOpen(false);
  });
}

setUpNavigationMenu();

function scrollToTopWithoutHashInAddress() {
  document.querySelector(".brand").addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", window.location.pathname + window.location.search);
  });
}

scrollToTopWithoutHashInAddress();
