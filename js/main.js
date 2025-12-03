const block_content = document.querySelector(".block_content");
const scoreEl = document.getElementById("score");
const times = document.getElementById("times");
const btns = document.querySelector(".btn");
let score = 0;
let count = 12;
var time = 10;

// 12 ta box_inline yaratish
const boxes = [];
for (let i = 0; i < count; i++) {
  const box = document.createElement("div");
  box.className = "box";

  const box_inline = document.createElement("div");
  box_inline.className = "box_inline";

  box.appendChild(box_inline);
  block_content.appendChild(box);

  boxes.push(box_inline);
}

// rasm qo'yish funksiyasi
let currentPicture = null;
const placeRandomPicture = () => {
  // eski rasmni olib tashlash
  if (currentPicture) currentPicture.remove();

  // tasodifiy box_inline tanlash
  const randomIndex = Math.floor(Math.random() * count);
  const picture = document.createElement("img");
  picture.className = "picture";
  picture.src = "../imgs/emoji.png";

  boxes[randomIndex].appendChild(picture);
  currentPicture = picture;

  setTimeout(() => {
    picture.classList.add("show");
  }, 10);

  // rasmga click event qo'shish
  picture.addEventListener("click", () => {
    score++;
    scoreEl.textContent = score;
    picture.classList.remove("show");
    setTimeout(placeRandomPicture, 300);
  });
};


let intervalId = null;
let timerId = null;
btns.addEventListener("click", () => {
  // avvalgi interval va timerni to'xtatish
  if (intervalId) clearInterval(intervalId);
  if (timerId) clearInterval(timerId);

  // score va time reset
  score = 0;
  time = 10;
  scoreEl.textContent = score;
  times.textContent = time;

  // avvalgi rasmni olib tashlash
  if (currentPicture) currentPicture.remove();
  currentPicture = null;

  // o‘yin boshlanishi
  placeRandomPicture(); // dastlab rasm
  intervalId = setInterval(placeRandomPicture, 1000);

  timerId = setInterval(() => {
    if (time >= 0) {
      times.textContent = time--;
    } else {
      clearInterval(intervalId);
      clearInterval(timerId);
      if (currentPicture) currentPicture.remove();
      alert("O'yin tugadi! Score: " + score);
    }
  }, 1000);
});
