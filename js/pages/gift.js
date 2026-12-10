/* หน้า 5-7: ของขวัญ วิดีโอ ข้อความกลางคืน */
Pages.gift = async () => {
  $("gb").classList.add("hide");
  await type($("gm"), C.gift[0]);
  await wait(1200);
  await type($("gm"), C.gift[1]);
  $("gb").classList.remove("hide");
};

Pages.reel = () => {
  const v = $("vd");
  const next = () => { v.pause(); go("talk"); };
  v.currentTime = 0;
  v.play().catch(() => {});
  v.onended = next;
  v.onerror = next;   // ถ้ายังไม่ใส่ video.mp4 จะข้ามไปเลย
  v.onclick = next;   // แตะวิดีโอเพื่อข้าม
};

Pages.talk = async () => {
  $("tb").classList.add("hide");
  for (const line of C.talk) {
    await type($("tk"), line);
    await wait(1600);
  }
  $("tb").classList.remove("hide");
};
