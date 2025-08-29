
let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(n) {
  slides.forEach(slide => slide.style.display = "none");
  slides[n].style.display = "block";
}

document.getElementById("next").addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

document.getElementById("prev").addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});

showSlide(index);


async function getJoke() {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  document.getElementById("joke").innerText = `${data.setup} - ${data.punchline}`;
}
