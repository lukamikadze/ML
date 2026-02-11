const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");
const heartsContainer = document.querySelector(".hearts");

yesBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

let scale = 1;

noBtn.addEventListener("click", () => {
  scale -= 0.2;
  noBtn.style.transform = `scale(${scale})`;
  if (scale <= 0.2) {
    noBtn.style.display = "none";
  }
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
  heart.style.fontSize = (Math.random() * 20 + 20) + "px";
  heartsContainer.appendChild(heart);
  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);
