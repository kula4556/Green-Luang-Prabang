const aboutImages = [
  "Images_about_waste/798826055_1790339829083434_6621362589083271894_n.png",
  "Images_about_waste/807844603_1125502333376739_3445940055609772544_n.png",
  "Images_about_waste/817531727_1562734635043457_3580217784977164912_n.png",
  "Images_about_waste/832819428_1654885873006871_7689622961727614658_n.jpg",
  "Images_about_waste/840765525_1119456370732053_6804029758921597333_n.png",
  "Images_about_waste/854944080_1488870426418765_8871877238937711309_n.png",
];
const aboutImage = document.getElementById("about-image");
const aboutImageStatus = document.getElementById("about-image-status");
let aboutImageIndex = 0;

function showAboutImage(offset) {
  aboutImageIndex =
    (aboutImageIndex + offset + aboutImages.length) % aboutImages.length;
  aboutImage.src = aboutImages[aboutImageIndex];
  aboutImage.classList.remove("about-image-transition");
  void aboutImage.offsetWidth;
  aboutImage.classList.add("about-image-transition");
  aboutImageStatus.textContent = `Image ${aboutImageIndex + 1} of ${aboutImages.length}`;
}

document
  .getElementById("about-image-prev")
  .addEventListener("click", () => showAboutImage(-1));
document
  .getElementById("about-image-next")
  .addEventListener("click", () => showAboutImage(1));
