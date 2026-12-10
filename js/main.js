/* =========================================
   BUTTON PAGE NAVIGATION
========================================= */

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.go;

    if (typeof go === "function") {
      go(target);
    } else {
      console.error("ไม่พบฟังก์ชัน go()");
    }
  });
});


/* =========================================
   FLOATING FACES + HEARTS
========================================= */

const FACE_N = 18;
const HEART_N = 22;

let floatHTML = "";


/* ตำแหน่งรูป กระจายทั่วหน้าจอ */
const faceZones = [
  [5, 8],
  [25, 5],
  [48, 8],
  [72, 6],
  [88, 14],

  [10, 30],
  [34, 25],
  [60, 28],
  [82, 32],

  [4, 52],
  [27, 48],
  [52, 50],
  [75, 52],
  [92, 58],

  [12, 72],
  [38, 70],
  [63, 73],
  [86, 75],

  [25, 90],
  [58, 90],
  [82, 90]
];


/* =========================================
   CREATE FACES
========================================= */

for (let k = 0; k < FACE_N; k++) {

  const zone = faceZones[k];

  const left = zone[0] + (Math.random() * 7 - 3.5);
  const top = zone[1] + (Math.random() * 7 - 3.5);

  let size;

  if (k % 5 === 0) {
    size = 90 + Math.random() * 25;
  } 
  else if (k % 3 === 0) {
    size = 65 + Math.random() * 25;
  } 
  else {
    size = 42 + Math.random() * 22;
  }

  const duration = 8 + Math.random() * 7;
  const delay = Math.random() * -12;
  const rotate = Math.random() * 20 - 10;

  const pic = k % 2 === 0 ? 1 : 2;

  floatHTML += `
    <img
      class="face"
      src="${IMG}pic${pic}.png"
      alt=""
      style="
        left:${left}%;
        top:${top}%;
        width:${size}px;
        --rotate:${rotate}deg;
        animation-duration:${duration}s;
        animation-delay:${delay}s;
      "
    >
  `;
}


/* =========================================
   CREATE HEARTS
========================================= */

for (let k = 0; k < HEART_N; k++) {

  const left = 2 + Math.random() * 96;
  const top = 2 + Math.random() * 94;

  const size = 11 + Math.random() * 15;

  const duration = 6 + Math.random() * 7;
  const delay = Math.random() * -10;

  floatHTML += `
    <span
      class="heart"
      style="
        left:${left}%;
        top:${top}%;
        font-size:${size}px;
        animation-duration:${duration}s;
        animation-delay:${delay}s;
      "
    >${k % 2 ? "💗" : "💕"}</span>
  `;
}


/* ใส่ลงหน้า */
const floatingContainer = $("fl");

if (floatingContainer) {
  floatingContainer.innerHTML = floatHTML;
}


/* =========================================
   MUSIC
========================================= */

const musicButton = $("mu");
const audio = $("au");

if (musicButton && audio) {

  musicButton.onclick = () => {

    if (audio.paused) {
      audio.play();
      musicButton.textContent = "🔊";
    } else {
      audio.pause();
      musicButton.textContent = "🔈";
    }

  };

}


/* =========================================
   START INTRO
========================================= */

if (typeof Pages !== "undefined" && Pages.intro) {
  Pages.intro();
}