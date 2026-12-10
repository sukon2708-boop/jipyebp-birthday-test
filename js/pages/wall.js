/* หน้า 11: ระบายจอดำ เผยกำแพงโพลารอยด์ */
Pages.wall = () => {
  const w = $("wall");
  w.onclick = null;
  w.querySelectorAll(".pol").forEach(p => p.remove());

  // วางรูปโพลารอยด์แบบเอียงๆ
  for (let i = 0; i < C.wallN; i++) {
    const d = document.createElement("div");
    d.className = "pol";
    d.style.left = ((i % 4) * 25 - 3 + (i * 7) % 6) + "%";
    d.style.top = (Math.floor(i / 4) * 32 - 6) + "%";
    d.style.transform = `rotate(${(i * 37) % 16 - 8}deg)`;
    d.innerHTML = `<img src="${IMG}wall${i + 1}.png" alt="">`;
    w.prepend(d);
  }

  // จอดำสำหรับระบาย
  const cv = $("scr"), x = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight; cv.style.display = "block";
  x.globalCompositeOperation = "source-over";
  x.fillStyle = "#000"; x.fillRect(0, 0, cv.width, cv.height);
  x.fillStyle = "#f7e9ff"; x.font = "20px Mali"; x.textAlign = "center";
  x.fillText("👆 เอานิ้วระบายที่หน้าจอ", cv.width / 2, cv.height / 2 - 14);
  x.fillText("แล้วดูว่าข้างใต้คืออะไร", cv.width / 2, cv.height / 2 + 18);
  x.globalCompositeOperation = "destination-out";

  let down = false, count = 0;
  cv.onpointerdown = () => down = true;
  window.addEventListener("pointerup", () => down = false);
  cv.onpointermove = e => {
    if (!down) return;
    x.beginPath(); x.arc(e.clientX, e.clientY, 40, 0, Math.PI * 2); x.fill();
    if (++count % 15) return;
    // เช็คว่าระบายไปกี่ %
    const d = x.getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 400) if (!d[i]) clear++;
    const p = clear / (d.length / 400);
    $("sb").style.width = Math.min(p / 0.6, 1) * 100 + "%";
    if (p > 0.6) {
      cv.style.display = "none";
      setTimeout(() => w.onclick = () => go("trip"), 300);   // แตะเพื่อไปหน้าตั๋ว
    }
  };
};
