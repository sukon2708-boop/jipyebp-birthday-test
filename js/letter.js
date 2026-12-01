const modalBackdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("closeModalBtn");
const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const letterText = document.getElementById("letterText");

// ✅ ข้อความจดหมาย
const MESSAGE = `
สุขสันต์วันครบรอบนะ ❤️ 
ขอบคุณที่เข้ามาเป็นส่วนหนึ่งในชีวิตกันนะ ขอบคุณสำหรับทุกช่วงเวลาที่มีให้กัน 
ไม่ว่าจะเจอเรื่องดีหรือเรื่องเหนื่อย ๆ ก็อยากมีเธออยู่ข้าง ๆ แบบนี้ไปเรื่อย ๆ นะ 
ขอให้เราจับมือกันไปนาน ๆ และสร้างความทรงจำดี ๆ ด้วยกันอีกเยอะ ๆ เลย รักนะ 🫶🏻
`;

// 🔓 เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ❌ ปิด modal
function closeModal(){
  modalBackdrop.style.display = "none";
}

// ===== EVENTS =====
if(openLetter){
  openLetter.addEventListener("click", openModal);
}

if(readBtn){
  readBtn.addEventListener("click", openModal);
}

if(closeBtn){
  closeBtn.addEventListener("click", closeModal);
}

// กดพื้นหลังเพื่อปิด
modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop){
    closeModal();
  }
});
