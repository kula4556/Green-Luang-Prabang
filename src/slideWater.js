const solutionSlides = [
  {
    title: "s1_title",
    description: "s1_desc",
    image: "Images/Community Park Cleanup Team.png",
    alt: ["ກຸ່ມອາສາສະໝັກກຳລັງເກັບຂີ້ເຫຍື້ອ", "Volunteers collecting waste"],
    examples: [
      ["ຈັດກຸ່ມເກັບຂີ້ເຫຍື້ອຕາມແຄມແມ່ນ້ຳເປັນປະຈຳ.", "Organize regular riverbank cleanup groups"],
      ["ວາງຖັງຂີ້ເຫຍື້ອຢູ່ຈຸດທີ່ເໝາະສົມ.", "Place waste bins at appropriate locations"],
      ["ທຸ່ນດັກຂີ້ເຫຍື້ອ ແລະ ເຕັກໂນໂລຊີໃນການເກັບຂີ້ເຫຍື້ອໃນແມ່ນ້ຳ.", "Trash booms and river cleanup technology"]
    ]
  },
  {
    title: "s2_title",
    description: "s2_desc",
    image: "Images/Eco Education and Recycling Workshop.png",
    alt: ["ການສຶກສາແລະປຸກຈິດສຳນຶກຊຸມຊົນ", "Community education and awareness"],
    examples: [
      ["ອະທິບາຍຜົນກະທົບຂອງນ້ຳເສຍຕໍ່ສຸຂະພາບ.", "Organize workshops on water pollution."],
      ["ຈັດກິດຈະກຳ Workshop ກ່ຽວກັບມົນລະພຶດທາງນ້ຳ.", "Hold village meetings to share warnings."],
      ["ສົ່ງເສີມພຶດຕິກຳ ທີ່ດີຜ່ານສັງຄົມອອນລາຍ.", "Promote good habits through social media."]
    ]
  },
  {
    title: "s3_title",
    description: "s3_desc",
    image: "Images/Plastic-Free Eco Alternatives.png",
    alt: ["ການຫຼຸດພາດສະຕິກ ແລະ ສານເຄມີ", "Reducing plastics and chemicals"],
    examples: [
      ["ຫຼຸດຖົງຢາງ ແລະ ຕຸກນ້ຳພາດສະຕິກໃຊ້ຄັ້ງດຽວ.", "Reduce single-use plastic bags and bottles."],
      ["ຫຼຸດການໃຊ້ປຸຍເຄມີໃນການກະເສດ.", "Reduce chemical fertilizer use in farming."],
      ["ໃຊ້ຢາຂ້າແມງໄມ້ໃຫ້ໜ້ອຍລົງ ແລະ ເປັນໄປໄດ້ຢ່າງປອດໄພ.", "Apply pesticides less and use safer practices."]
    ]
  },
  {
    title: "s4_title",
    description: "s4_desc",
    image: "Images/Riverside Restoration with Young Trees.png",
    alt: ["ການປູກຕົ້ນໄມ້ແລະຫຍ້າຕາມແຄມນ້ຳ", "Planting trees and grasses along a riverbank"],
    examples: [
      ["ປູກຕົ້ນໄມ້ທ້ອງຖິ່ນແຄມແມ່ນ້ຳ.", "Plant native trees along riverbanks."],
      ["ປູກຫຍ້າເພື່ອກອງຕະກອນ ແລະ ສານເຄມີ.", "Plant grasses to filter sediment and chemicals."],
      ["ຮັກສາແຄມຝັ່ງເພື່ອປ້ອງກັນການເຊາະເຈື່ອນຂອງດິນ.", "Maintain vegetated banks to prevent erosion."]
    ]
  }
];

let solutionIndex = 0;

function renderWaterSolution(animate = false) {
  const languageIndex = L === "lo" ? 0 : 1;
  const slide = solutionSlides[solutionIndex];
  const image = document.getElementById("solution-image");
  const content = document.getElementById("solution-content");
  document.getElementById("solution-image-frame").classList.toggle(
    "solution-bin-background",
    solutionIndex === 0,
  );
  document.getElementById("solution-image-frame").classList.toggle(
    "solution-grease-background",
    solutionIndex === 1,
  );
  document.getElementById("solution-image-frame").classList.toggle(
    "solution-eco-background",
    solutionIndex === 2,
  );
  document.getElementById("solution-image-frame").classList.toggle(
    "solution-plastic-background",
    solutionIndex === 3,
  );
  document.getElementById("solution-image-frame").classList.toggle(
    "solution-image-centered-frame",
    solutionIndex === 1 || solutionIndex === 2 || solutionIndex === 3,
  );
  image.classList.toggle("solution-image-centered", solutionIndex === 1 || solutionIndex === 2 || solutionIndex === 3);
  image.classList.toggle("object-contain", solutionIndex === 0 || solutionIndex === 1 || solutionIndex === 2 || solutionIndex === 3);
  image.classList.toggle("object-cover", solutionIndex !== 0 && solutionIndex !== 1 && solutionIndex !== 2 && solutionIndex !== 3);
  image.style.maxWidth = solutionIndex === 2 || solutionIndex === 3 ? "89%" : "100%";
  image.style.maxHeight = solutionIndex === 2 || solutionIndex === 3 ? "89%" : "100%";
  image.src = slide.image;
  image.alt = slide.alt[languageIndex];
  document.getElementById("solution-title").textContent =
    T[slide.title][languageIndex];
  document.getElementById("solution-description").textContent =
    T[slide.description][languageIndex];
  document.getElementById("solution-examples").replaceChildren(
    ...slide.examples.map((example) => {
      const item = document.createElement("li");
      item.className =
        "flex items-start gap-3 rounded-xl border border-deep/10 bg-white px-3 py-3 text-sm text-deep";
      const icon = document.createElement("i");
      icon.className = "ri-check-line mt-0.5 text-lg text-leaf";
      icon.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = example[languageIndex];
      item.append(icon, label);
      return item;
    }),
  );
  document.getElementById("solution-step").textContent =
    `${String(solutionIndex + 1).padStart(2, "0")} / ${String(solutionSlides.length).padStart(2, "0")}`;
  document.getElementById("solution-count").textContent =
    `${String(solutionIndex + 1).padStart(2, "0")} / ${String(solutionSlides.length).padStart(2, "0")}`;

  const progress = document.getElementById("solution-progress");
  progress.setAttribute(
    "aria-label",
    L === "lo" ? "ຄວາມຄືບໜ້າຂອງແນວທາງແກ້ໄຂ" : "Community solutions progress",
  );
  progress.replaceChildren(
    ...solutionSlides.map((item, index) => {
      const indicator = document.createElement("span");
      indicator.className = "h-2.5 rounded-full transition-all duration-300";
      indicator.style.backgroundColor =
        index === solutionIndex ? "#0d4a34" : "#d1d5db";
      indicator.style.width = index === solutionIndex ? "2rem" : "0.625rem";
      indicator.setAttribute(
        "aria-label",
        `${L === "lo" ? "ຂັ້ນຕອນ" : "Step"} ${index + 1}: ${T[item.title][languageIndex]}`,
      );
      if (index === solutionIndex) indicator.setAttribute("aria-current", "step");
      return indicator;
    }),
  );

  document.getElementById("solution-previous").disabled = solutionIndex === 0;
  document.getElementById("solution-next").disabled =
    solutionIndex === solutionSlides.length - 1;

  if (animate) {
    content.classList.remove("solution-content-enter");
    image.classList.remove("solution-image-enter");
    void content.offsetWidth;
    content.classList.add("solution-content-enter");
    image.classList.add("solution-image-enter");
  }
}

document.getElementById("solution-previous").addEventListener("click", () => {
  if (solutionIndex > 0) {
    solutionIndex -= 1;
    renderWaterSolution(true);
  }
});

document.getElementById("solution-next").addEventListener("click", () => {
  if (solutionIndex < solutionSlides.length - 1) {
    solutionIndex += 1;
    renderWaterSolution(true);
  }
});
