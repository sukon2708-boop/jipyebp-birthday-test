/* หน้า 1-4: หน้าแรก ควิซ ผลคะแนน โบนัส */
const N = () => C.quiz.length;

Pages.intro = () => {
  $("introTxt").innerHTML = `แต่ก่อนจะได้... ขอทดสอบความจำของบี๋นิดนึงก่อนนะ 😉<br>
    ${N()} ข้อ จากเรื่องราวของเราในปีนี้<br>
    <b>ต้องได้เต็ม ${N()} เท่านั้นนะ</b> ถึงจะได้ของขวัญ`;
};

Pages.quiz = () => {
  const Q = C.quiz[S.qi];
  $("qb").style.width = (S.qi / N() * 100) + "%";
  $("qt").textContent = `คำถามข้อที่ ${S.qi + 1} / ${N()}`;
  $("qq").textContent = `ข้อ ${S.qi + 1} — ${Q.q}`;
  $("qi").style.display = "none";
  $("qc").textContent = "";
  $("qo").innerHTML = Q.c.map((c, i) =>
    `<button class="opt" data-i="${i}"><b>${"ABCD"[i]}</b>${c}</button>`).join("");

  $("qo").querySelectorAll(".opt").forEach(b => b.onclick = async () => {
    const pick = +b.dataset.i, right = $("qo").children[Q.a];
    $("qo").querySelectorAll(".opt").forEach(x => x.disabled = true);
    right.classList.add("ok");
    right.querySelector("b").textContent = "✓";
    if (pick === Q.a) S.score++; else b.classList.add("no");
    $("qi").src = `${IMG}q${S.qi + 1}.png`;
    $("qi").style.display = "block";
    $("qc").textContent = Q.cap;
    await wait(1800);
    S.qi++;
    S.qi < N() ? Pages.quiz() : go("result");
  });
};

function ring(s) {
  $("sc").innerHTML = `${s}<small>/${N()}</small>`;
  $("rg").style.background = `conic-gradient(#f9a14a, var(--p) ${s / N() * 360}deg, #fde3ec 0)`;
}

/* วาดหน้าคะแนนเต็ม (ไม่เรียก go เอง เพื่อไม่ให้วนซ้ำไม่จบ) */
function perfect() {
  ring(N());
  $("tro").style.display = "block";
  $("rt").textContent = "สุดยอดดด! จำได้หมดเลย 😆";
  $("rb").innerHTML = `<p class="sm">จำได้ขนาดนี้ ไปรับของรางวัลกันเลย</p>
    <button class="btn gold" id="toGift">รับของขวัญ 🎁</button>`;
  $("toGift").onclick = () => go("gift");
  confetti();
}

Pages.result = () => {
  if (S.score >= N()) return perfect();
  ring(S.score);
  $("tro").style.display = "none";
  $("rt").textContent = "อ้าว... ยังไม่เต็มนี่นา 😏";
  $("rb").innerHTML = `<p class="sm">กติกาบอกว่าต้องเต็ม ${N()} นะ... แต่ถ้าใจดี มีตัวช่วยให้ 😉</p>
    <button class="btn gh" id="retry">ลองใหม่อีกรอบ 😤</button>
    <button class="btn gh" id="help">ไม่อยากทำใหม่แล้ว ขอให้ตัวช่วยหน่อย 😅</button>`;
  $("retry").onclick = () => { S.qi = 0; S.score = 0; go("quiz"); };
  $("help").onclick = () => go("bonus");
};

Pages.bonus = () => {
  $("bh").classList.remove("no");
  $("bm").classList.remove("ok");
  $("nh").textContent = C.her;
  $("nm").textContent = C.him;
  $("bh").onclick = () => $("bh").classList.add("no");          // เลือกแฟน = ผิด
  $("bm").onclick = async () => {                                // เลือกเรา = ถูก ได้เต็ม
    $("bm").classList.add("ok");
    S.score = N();
    await wait(700);
    go("result");                                                 // หน้าคะแนนจะเห็นว่าเต็มแล้ววาดหน้า perfect เอง
  };
};
