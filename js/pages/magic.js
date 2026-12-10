/* หน้า 8-10: คำถาม A/B ลูกแก้ว หีบ */
Pages.tot = () => {
  let k = 0;
  const show = () => {
    const T = C.tot[k];
    $("tt").textContent = `ข้อ ${k + 1} / ${C.tot.length}`;
    $("tq").textContent = `${C.her}ชอบอะไรระหว่าง...`;
    $("ti").textContent = T.i;
    $("to").innerHTML = T.c.map(c => `<button class="opt">${c}</button>`).join('<span class="sm">หรือ</span>');
    $("tn").disabled = true;
    $("to").querySelectorAll(".opt").forEach(b => b.onclick = () => {
      $("to").querySelectorAll(".opt").forEach(x => x.classList.remove("pk"));
      b.classList.add("pk");
      $("tn").disabled = false;
    });
  };
  $("tn").onclick = () => { k++; k < C.tot.length ? show() : go("orb"); };
  show();
};

Pages.orb = async () => {
  await type($("om"), `กำลังรวบรวมคำตอบของ${C.her}...`);
  await wait(1500);
  await type($("om"), "กำลังเสกของขวัญ ✨");
  await wait(1200);
  go("chest");
};

Pages.chest = () => {
  let n = 0;
  const c = $("ch");
  c.src = IMG + "chest.png";
  c.onclick = () => {
    c.classList.remove("shake");
    void c.offsetWidth;            // รีสตาร์ทแอนิเมชันสั่น
    c.classList.add("shake");
    if (++n === C.chestTaps) {
      c.src = IMG + "chest-open.png";
      confetti();
      setTimeout(() => go("wall"), 1500);
    }
  };
};
