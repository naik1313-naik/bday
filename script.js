const body = document.body;
const scene = document.getElementById("scene");
const openSurpriseButton = document.getElementById("openSurprise");
const wishCapsule = document.getElementById("wishCapsule");
const confettiCloud = document.getElementById("confettiCloud");
const sparkleField = document.querySelector(".sparkle-field");
const yearStamp = document.getElementById("yearStamp");

function createSparkles() {
  const sparkleCount = 28;

  for (let index = 0; index < sparkleCount; index += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${Math.random() * 100}%`;
    spark.style.setProperty("--delay", `${(Math.random() * 5).toFixed(2)}s`);
    spark.style.setProperty("--duration", `${(3 + Math.random() * 4).toFixed(2)}s`);
    sparkleField.appendChild(spark);
  }
}

function createConfetti() {
  const colors = ["#f5c97a", "#ff8e91", "#ffcfb7", "#fff5ea"];
  const count = 18;

  for (let index = 0; index < count; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--delay", `${(index * 0.03).toFixed(2)}s`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 220)}deg`);
    piece.style.setProperty("--x", `${Math.round((Math.random() - 0.5) * 420)}px`);
    piece.style.setProperty("--y", `${Math.round(-180 - Math.random() * 180)}px`);
    confettiCloud.appendChild(piece);
  }
}

function toggleSurprise() {
  const isOpen = body.classList.toggle("is-open");
  openSurpriseButton.textContent = isOpen ? "Keep smiling" : "Open your surprise";
  openSurpriseButton.setAttribute("aria-pressed", String(isOpen));
  wishCapsule.setAttribute("aria-pressed", String(isOpen));

  if (isOpen) {
    confettiCloud
      .querySelectorAll(".confetti")
      .forEach((piece) => {
        piece.style.animation = "none";
        // Force reflow so the burst animation can replay.
        void piece.offsetWidth;
        piece.style.animation = "";
      });
  }
}

function handlePointerMove(event) {
  const bounds = scene.getBoundingClientRect();
  const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
  const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;

  const rotateY = relativeX * 18;
  const rotateX = relativeY * -16;

  scene.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

function resetSceneTilt() {
  scene.style.transform = "rotateX(0deg) rotateY(0deg)";
}

function handleWishCapsuleKeydown(event) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleSurprise();
  }
}

createSparkles();
createConfetti();

openSurpriseButton.addEventListener("click", toggleSurprise);
wishCapsule.addEventListener("click", toggleSurprise);
wishCapsule.addEventListener("keydown", handleWishCapsuleKeydown);
scene.addEventListener("pointermove", handlePointerMove);
scene.addEventListener("pointerleave", resetSceneTilt);

yearStamp.textContent = new Date().getFullYear();
