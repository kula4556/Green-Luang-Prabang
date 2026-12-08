const cleanupImages = [
  "Images_cleanup/854944080_1488870426418765_8871877238937711309_n.png",
  "Images_cleanup/WhatsApp Image 2026-10-21 at 19.15.38.jpeg",
  "Images_cleanup/waste activity1.jpeg",
  "Images_cleanup/waste activity2.jpeg",
  "Images_cleanup/waste activity 3.jpeg",
  "Images_cleanup/waste activity 4.jpeg",
  "Images_cleanup/waste activity 5.jpeg",
  "Images_cleanup/832819428_1654885873006871_7689622961727614658_n.jpg",
];
const cleanupImage = document.getElementById("cleanup-image");
const cleanupImageStatus = document.getElementById("cleanup-image-status");
let cleanupImageIndex = 0;

function showCleanupImage(offset) {
  cleanupImageIndex =
    (cleanupImageIndex + offset + cleanupImages.length) % cleanupImages.length;
  cleanupImage.src = cleanupImages[cleanupImageIndex];
  cleanupImageStatus.textContent = `${cleanupImageIndex + 1} / ${cleanupImages.length}`;
}

document
  .getElementById("cleanup-image-prev")
  .addEventListener("click", () => showCleanupImage(-1));
document
  .getElementById("cleanup-image-next")
  .addEventListener("click", () => showCleanupImage(1));
showCleanupImage(0);
