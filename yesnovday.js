const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");
const hint = document.getElementById("hint");

const copyBtn = document.getElementById("copyBtn");
const copyText = document.getElementById("copyText");

const openwhenBox = document.getElementById("openwhenBox");
const chips = document.querySelectorAll(".chip");

let noCount = 0;

/* Open-when notes */
const NOTES = {
  miss: "If you miss me: Close your eyes for 10 seconds and imagine I’m holding your hand. Then text me “I miss you” ❤️",
  sad: "If you’re having a hard day: I’m proud of you. Tell me what happened — I’m here for you 💗",
  smile: "If you want to smile: Remember this — Dhruv is yours, and he’s crazy about you 😄💞"
};

chips.forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-note");
    openwhenBox.textContent = NOTES[key] || "💌";
  });
});

/* ✅ FIXED: Move No button inside the buttons container (never disappears) */
function moveNoButton() {
  const container = document.getElementById("buttons"); // bounded area
  const cRect = container.getBoundingClientRect();

  // ensure absolute positioning relative to container
  noBtn.style.position = "absolute";
  noBtn.style.transform = "none";

  const bw = noBtn.offsetWidth;
  const bh = noBtn.offsetHeight;

  const padding = 8;

  // safe max values (never negative)
  const maxX = Math.max(padding, cRect.width - bw - padding);
  const maxY = Math.max(padding, cRect.height - bh - padding);

  const x = Math.random() * (maxX - padding) + padding;
  const y = Math.random() * (maxY - padding) + padding;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noCount++;
  if (noCount === 1) hint.textContent = "Hey Krupali 😄";
  else if (noCount === 2) hint.textContent = "Not so easy 😉";
  else if (noCount === 3) hint.textContent = "Just say YES 💖";
  else hint.textContent = "Okay okay… YES is right there 😅";
}

/* Works on desktop + phone */
noBtn.addEventListener("pointerenter", moveNoButton);
noBtn.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  moveNoButton();
});
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

/* Confetti */
function confettiBurst(count = 70) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";

    const w = 6 + Math.random() * 8;
    const h = 10 + Math.random() * 10;
    piece.style.width = `${w}px`;
    piece.style.height = `${h}px`;

    piece.style.background = `hsl(${Math.random() * 360}, 90%, 60%)`;

    const duration = 1.8 + Math.random() * 1.8;
    piece.style.animationDuration = `${duration}s`;
    piece.style.animationDelay = `${Math.random() * 0.2}s`;

    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

/* YES -> modal */
yesBtn.addEventListener("click", () => {
  confettiBurst();
  overlay.classList.remove("hidden");
});

/* Close modal */
closeBtn.addEventListener("click", () => overlay.classList.add("hidden"));
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) overlay.classList.add("hidden");
});

/* Copy message */
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyText.value);
    copyBtn.textContent = "Copied ✅";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
  } catch {
    copyBtn.textContent = "Copy failed";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
  }
});
