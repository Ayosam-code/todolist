const palette = document.getElementById("palette");
const generateBtn = document.getElementById("generate");
const saveBtn = document.getElementById("save");
const toggleBtn = document.getElementById("toggle");
const favoritesDiv = document.getElementById("favorites");

let currentPalette = [];

function randomColor() {
  return "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
}

function generatePalette() {
  palette.innerHTML = "";
  currentPalette = [];
  for (let i = 0; i < 5; i++) {
    let color = randomColor();
    currentPalette.push(color);

    let div = document.createElement("div");
    div.classList.add("color-box");
    div.style.background = color;

    let hex = document.createElement("span");
    hex.classList.add("hex");
    hex.innerText = color;

    div.appendChild(hex);
    div.addEventListener("click", () => {
      navigator.clipboard.writeText(color);
      alert(`Copied: ${color}`);
    });

    palette.appendChild(div);
  }
}

function savePalette() {
  let saved = JSON.parse(localStorage.getItem("favorites")) || [];
  saved.push(currentPalette);
  localStorage.setItem("favorites", JSON.stringify(saved));
  displayFavorites();
}

function displayFavorites() {
  favoritesDiv.innerHTML = "";
  let saved = JSON.parse(localStorage.getItem("favorites")) || [];
  saved.forEach(p => {
    let favDiv = document.createElement("div");
    favDiv.classList.add("favorite");
    p.forEach(c => {
      let cDiv = document.createElement("div");
      cDiv.classList.add("color");
      cDiv.style.background = c;
      favDiv.appendChild(cDiv);
    });
    favoritesDiv.appendChild(favDiv);
  });
}

generateBtn.addEventListener("click", generatePalette);
saveBtn.addEventListener("click", savePalette);
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// initial
generatePalette();
displayFavorites();
