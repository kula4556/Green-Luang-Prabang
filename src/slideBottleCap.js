const bottleCapImages = [
  "Images_collectCaps/donate caps.jpeg",
  "Images_collectCaps/donate caps2.jpeg",
  "Images_collectCaps/799142879_1632444705250988_4724820050884289470_n.jpg",
  "Images_donateTable/Donate Table 1.jpeg",
  "Images_donateTable/Donate Table2.jpeg",
  "Images_donateTable/Donate Table3.jpeg",
  "Images_donateTable/Donate Table4.jpeg",
  "Images_donateTable/Donate Table5.jpeg",
  "Images_donateTable/WhatsApp Image 2026-10-24 at 14.22.43.jpeg",
  "Images_donateTable/WhatsApp Image 2026-10-29 at 13.06.20.jpeg",
];
const bottleCapImage = document.getElementById("bottle-cap-image");
const bottleCapImageStatus = document.getElementById("bottle-cap-image-status");
let bottleCapImageIndex = 0;

function showBottleCapImage(offset) {
  bottleCapImageIndex =
    (bottleCapImageIndex + offset + bottleCapImages.length) %
    bottleCapImages.length;
  bottleCapImage.src = bottleCapImages[bottleCapImageIndex];
  bottleCapImageStatus.textContent = `${bottleCapImageIndex + 1} / ${bottleCapImages.length}`;
}

document
  .getElementById("bottle-cap-image-prev")
  .addEventListener("click", () => showBottleCapImage(-1));
document
  .getElementById("bottle-cap-image-next")
  .addEventListener("click", () => showBottleCapImage(1));
showBottleCapImage(0);
