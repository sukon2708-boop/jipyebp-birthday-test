/* ตัวช่วยกลาง ใช้ทุกหน้า */
const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const IMG = "images/";
const Pages = {};            // แต่ละไฟล์ใน js/pages จะลงทะเบียนหน้าตัวเองไว้ที่นี่
const S = { qi: 0, score: 0 }; // สถานะควิซ

function go(id) {
  document.querySelectorAll(".s").forEach(s => s.classList.remove("on"));
  $(id).classList.add("on");
  $("fl").style.display = $(id).classList.contains("pink") ? "" : "none";
  if (Pages[id]) Pages[id]();
}

let typing = 0;
async function type(el, text, speed = 55) {
  const my = ++typing;
  el.textContent = "";
  for (const ch of text) {
    if (my !== typing) return;
    el.textContent += ch;
    await wait(speed);
  }
}

function confetti(n = 40) {
  for (let i = 0; i < n; i++) {
    const d = document.createElement("div");
    d.className = "confetti";
    d.textContent = ["🎉", "💗", "✨", "🎊"][i % 4];
    d.style.left = Math.random() * 100 + "vw";
    d.style.transition = (2 + Math.random() * 2) + "s linear";
    document.body.append(d);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      d.style.transform = `translateY(110vh) rotate(${Math.random() * 720}deg)`;
    }));
    setTimeout(() => d.remove(), 4500);
  }
}
