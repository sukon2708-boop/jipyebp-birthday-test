/* หน้า 12-13: ตั๋วเครื่องบิน + จดหมาย */
function stripHTML(n, offset = 0) {
  const a = Array.from({ length: n }, (_, i) =>
    `<img src="${IMG}strip${(i + offset) % C.stripN + 1}.png" alt="">`).join("");
  return a + a;   // ซ้ำ 2 รอบให้เลื่อนวนได้ไม่ขาด
}

Pages.trip = () => {
  $("ds").textContent = C.dest;
  $("fr").textContent = C.from;
  $("tg").textContent = C.to;
  $("dt").textContent = C.date;
  $("gt").textContent = C.gate;
  $("px").textContent = C.pax;
  $("tp").textContent = C.top;
  $("st").innerHTML = stripHTML(C.stripN);
  setTimeout(() => $("ps").classList.add("in"), 500);
  confetti();
  fireworks();
};

Pages.final = () => {
  $("s1").innerHTML = stripHTML(7);
  $("s2").innerHTML = stripHTML(7, 7);
  type($("lt"), C.letter, 70);
};

let fwStarted = false;
function fireworks() {
  if (fwStarted) return;
  fwStarted = true;
  const cv = $("fw"), x = cv.getContext("2d");
  let P = [];
  cv.width = innerWidth; cv.height = innerHeight;
  setInterval(() => {
    const cx = Math.random() * cv.width, cy = Math.random() * cv.height * 0.5, h = Math.random() * 360;
    for (let i = 0; i < 70; i++) {
      const a = i / 70 * Math.PI * 2, v = 2 + Math.random() * 3;
      P.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 60, h });
    }
  }, 650);
  (function frame() {
    x.clearRect(0, 0, cv.width, cv.height);
    P = P.filter(p => p.l-- > 0);
    P.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.04;
      x.fillStyle = `hsla(${p.h},90%,65%,${p.l / 60})`;
      x.fillRect(p.x, p.y, 3, 3);
    });
    requestAnimationFrame(frame);
  })();
}
