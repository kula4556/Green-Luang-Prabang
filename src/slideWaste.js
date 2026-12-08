const wasteCategories = [
  {
    binLabel: ["ຖັງສີຟ້າ", "Blue Bin"],
    name: ["ຂີ້ເຫຍື້ອທົ່ວໄປ", "General Waste"],
    color: "#2563eb",
    tint: "#eff6ff",
    image: "Images/Blue_Recycling_Bin_on_Black_Background-removebg-preview.png",
    purpose: [
      "ຂີ້ເຫຍື້ອທີ່ບໍ່ສາມາດເປັນວັດສະດຸທີ່ສາມາດຣີໄຊເຄິນ ຫຼື ສະຫນອງຄວາມມີປະໂຫຍດໄດ້ໃນທາງການດັ່ງປະເພດອື່ນໆ.",
      "General waste is waste that cannot be easily recycled or composted.",
    ],
    tipTitle: ["ຄໍາແນະນຳ", "SORTING TIP"],
    tip: [
      "ບໍ່ຄວນຖິ້ມຂີ້ເຫຍື້ອທີ່ມີເສດອາຫານຫຼືຂອງແຫຼວລົງໃນຖັງຂີ້ເຫຍື້ອທົ່ວໄປ (ຖັງສີຟ້າ). ຄວນມ້ຽນມັດຫຼືຫໍ່ຂີ້ເຫຍື້ອທີ່ອາດສົ່ງກິ່ນເໝັນໃຫ້ດີກ່ອນຖິ້ມລົງຖັງ.",
      "Do not put waste containing food scraps or liquids in the general waste bin (blue bin). Tie or wrap waste that may smell before placing it in the bin.",
    ],
    examplesTitle: ["ຕົວຢ່າງຂີ້ເຫຍື້ອໃນຖັງສີຟ້າ:", "Examples of waste for the blue bin"],
    examples: [
      { icon: "ri-bowl-line", name: ["ກ່ອງໂຟມເປື້ອນອາຫານ", "Food-stained foam containers"] },
      { icon: "ri-file-text-line", name: ["ເຈ້ຍທິດຊູ່ທີ່ໃຊ້ແລ້ວ", "Used tissues"] },
      { icon: "ri-goblet-line", name: ["ເສດຈານຫຼືຖ້ວຍທີ່ແຕກ", "Broken plates or cups"] },
      { icon: "ri-forbid-2-line", name: ["ກົ້ນຢາສູບທີ່ດັບສະໜິດ", "Fully extinguished cigarette butts"] },
    ],
  },
  {
    binLabel: ["ຖັງສີຂຽວ", "Green Bin"],
    name: ["ຂີ້ເຫຍື້ອອິນຊີ", "Organic Waste"],
    color: "#16a34a",
    tint: "#f0fdf4",
    image: "Images/Green_Recycling_Bin_on_Black_Background-removebg-preview.png",
    purpose: [
      "ຂີ້ເຫຍື້ອທີ່ມາຈາກພືດ ແລະ ອາຫານທີ່ສາມາດເປັນຝຸ່ນບົ່ມໄດ້.",
      "Organic waste comes from plants and food, and it can be turned into compost to improve soil.",
    ],
    tipTitle: ["ຄໍາແນະນຳ", "SORTING TIP"],
    tip: [
      "ວາງເສດອາຫານເຫຼືອ, ເປືອກໝາກໄມ້, ເສດຜັກ, ເບື້ອງໃບໄມ້, ແລະຫຍ້າໃສ່ຖັງນີ້. ການເກັບຂີ້ເຫຍື້ອອິນຊີອັນຍາກຈະຖືກປ່ຽນເປັນຝຸ່ນບົ່ມເພື່ອປັບປຸງດິນດັ່ງປັບລັກສະນະຂອງດິນ.",
      "Fruit peels, vegetable scraps, leftover food, leaves, and grass belong here. This material can be composted and used to enrich soil for gardens and farms.",
    ],
    examples: [
      { icon: "ri-apple-line", name: ["ເປືອກໝາກໄມ້", "Fruit peels"] },
      { icon: "ri-seedling-line", name: ["ເສດຜັກ", "Vegetable scraps"] },
      { icon: "ri-restaurant-line", name: ["ອາຫານເຫຼືອ", "Leftover food"] },
      { icon: "ri-plant-line", name: ["ໃບໄມ້ ແລະ ຫຍ້າ", "Leaves and grass"] },
    ],
  },
  {
    binLabel: ["ຖັງສີເຫຼືອງ", "Yellow Bin"],
    name: ["ຂີ້ເຫຍື້ອຣີໄຊເຄິນ", "Recyclable Waste"],
    color: "#a16207",
    tint: "#fefce8",
    image: "Images/Bright_Yellow_Recycling_Bin-removebg-preview.png",
    purpose: [
      "ສຳລັບວັດສະດຸທີ່ສາມາດເກັບກຳ ແລະ ເຮັດໃຫ້ເປັນຜະລິດຕະພັນໃໝ່ ຊ່ວຍຫຼຸດຜ່ອນຂີ້ເຫຍື້ອທີ່ມາຈາກຂະຫນາດໃຫຍ່.",
      "This bin is for materials that can be collected and processed into new products, reducing pollution and conserving resources.",
    ],
    tipTitle: ["ຄໍາແນະນຳ", "SORTING TIP"],
    tip: [
      "ຂວດພລາສຕິກ, ກະປ໋ອງອະລູມິນຽມ, ເຈ້ຍ, ແລະກະດາດແຂງຄວນເຮັດຄວາມສະອາດຫຼືລ້າງກ່ອນຖິ້ມເພື່ອເຮັດໃຫ້ການຣີໄຊເຄິນມີປະສິດທິພາບຫຼາຍຂຶ້ນ.",
      "Clean plastic bottles, aluminum cans, glass bottles, paper, and cardboard are ideal for recycling. Recycling helps reduce pollution and saves raw materials.",
    ],
    examples: [
      { icon: "ri-drinks-line", name: ["ຂວດພລາສຕິກ", "Plastic bottles"] },
      { icon: "ri-cup-line", name: ["ກະປ໋ອງອະລູມິນຽມ", "Aluminum cans"] },
      { icon: "ri-goblet-line", name: ["ຂວດແກ້ວ", "Glass bottles"] },
      { icon: "ri-file-text-line", name: ["ເຈ້ຍ ແລະ ກະດາດແຂງ", "Paper and cardboard"] },
    ],
  },
  {
    binLabel: ["ຖັງສີແດງ", "Red Bin"],
    name: ["ຂີ້ເຫຍື້ອອັນຕະລາຍ", "Hazardous Waste"],
    color: "#dc2626",
    tint: "#fef2f2",
    image: "Images/Bright_Red_Recycling_Bin_on_Black-removebg-preview.png",
    purpose: [
      "ຂີ້ເຫຍື້ອທີ່ຕ້ອງການການຈັດການເພີ່ມເຕີມ ເພາະມັນອາດມີສານເຄມີ ຫຼື ອົງປະກອບທີ່ເປັນອັນຕະລາຍ.",
      "Hazardous waste requires special handling because it may contain harmful substances.",
    ],
    tipTitle: ["ຄໍາແນະນຳ", "SORTING TIP"],
    tip: [
      "ວາງແບັດເຕີຣີ, ຫຼອດໄຟ, ບັນຈຸທີ່ມີສານເຄມີ, ແລະອີເລັກໂຕຣນິກເກົ່າໄວ້ໃນຖັງນີ້. ຢ່າລະມັດເພື່ອປ້ອງກັນອັນຕະລາຍຕໍ່ສຸຂະພາບ ແລະ ສິ່ງແວດລ້ອມ.",
      "Items such as batteries, light bulbs, chemical containers, and electronic waste must not be mixed with ordinary household waste. They can harm people and the environment if discarded carelessly.",
    ],
    examples: [
      { icon: "ri-battery-2-charge-line", name: ["ແບັດເຕີຣີ", "Batteries"] },
      { icon: "ri-lightbulb-line", name: ["ຫຼອດໄຟ", "Light bulbs"] },
      { icon: "ri-flask-line", name: ["ຖັງບັນຈຸສານເຄມີ", "Chemical containers"] },
      { icon: "ri-computer-line", name: ["ອີເລັກໂຕຣນິກເກົ່າ", "Electronic waste"] },
    ],
  },
];

let guideIndex = 0;

function renderWasteGuide() {
  const category = wasteCategories[guideIndex];
  const languageIndex = L === "lo" ? 0 : 1;
  const accent = category.color;
  const card = document.getElementById("waste-guide-card");
  const guideContent = document.getElementById("waste-guide-content");

  card.style.setProperty("--bin-accent", accent);
  card.style.setProperty("--bin-tint", category.tint);
  document.getElementById("guide-step").textContent =
    `${String(guideIndex + 1).padStart(2, "0")} / ${String(wasteCategories.length).padStart(2, "0")}`;

  const image = document.getElementById("guide-bin-image");
  image.src = category.image;
  image.alt = `${category.binLabel[languageIndex]} — ${category.name[languageIndex]}`;
  document.getElementById("guide-category").textContent =
    category.binLabel[languageIndex];
  document.getElementById("guide-category").style.backgroundColor =
    category.tint;
  document.getElementById("guide-category").style.color = accent;
  document.getElementById("guide-title").textContent =
    category.name[languageIndex];
  document.getElementById("guide-purpose").textContent =
    category.purpose[languageIndex];
  document.getElementById("guide-tip-title").querySelector("span").textContent =
    category.tipTitle[languageIndex];
  document.getElementById("guide-tip").textContent =
    category.tip[languageIndex];
  document.getElementById("guide-tip-box").style.borderLeftColor = accent;
  document.getElementById("guide-next").style.backgroundColor = accent;
  document.getElementById("guide-count").textContent =
    `${String(guideIndex + 1).padStart(2, "0")} / ${String(wasteCategories.length).padStart(2, "0")}`;
  document.getElementById("guide-examples-title").textContent =
    category.examplesTitle?.[languageIndex] ?? T.guide_examples[languageIndex];

  const examples = document.getElementById("guide-examples");
  examples.replaceChildren(
    ...category.examples.map((example) => {
      const item = document.createElement("li");
      item.className =
        "flex items-center gap-3 rounded-xl border border-deep/10 bg-white px-3 py-3 text-sm text-deep";
      const icon = document.createElement("i");
      icon.className = `${example.icon} text-lg`;
      icon.style.color = accent;
      icon.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = example.name[languageIndex];
      item.append(icon, label);
      return item;
    }),
  );

  const progress = document.getElementById("guide-progress");
  progress.setAttribute(
    "aria-label",
    L === "lo" ? "ຄວາມຄືບໜ້າຂອງຄູ່ມື" : "Waste guide progress",
  );
  progress.replaceChildren(
    ...wasteCategories.map((step, index) => {
      const indicator = document.createElement("span");
      indicator.className =
        "h-2.5 rounded-full transition-all duration-300";
      indicator.style.backgroundColor =
        index === guideIndex ? step.color : "#d1d5db";
      indicator.style.width = index === guideIndex ? "2rem" : "0.625rem";
      indicator.setAttribute(
        "aria-label",
        `${L === "lo" ? "ຂັ້ນຕອນ" : "Step"} ${index + 1}: ${step.name[languageIndex]}`,
      );
      if (index === guideIndex) indicator.setAttribute("aria-current", "step");
      return indicator;
    }),
  );

  document.getElementById("guide-previous").disabled = guideIndex === 0;
  document.getElementById("guide-next").disabled =
    guideIndex === wasteCategories.length - 1;
  guideContent.classList.remove("is-changing");
  void guideContent.offsetWidth;
  guideContent.classList.add("is-changing");
}

document.getElementById("guide-previous").addEventListener("click", () => {
  if (guideIndex > 0) {
    guideIndex -= 1;
    renderWasteGuide();
  }
});

document.getElementById("guide-next").addEventListener("click", () => {
  if (guideIndex < wasteCategories.length - 1) {
    guideIndex += 1;
    renderWasteGuide();
  }
});
