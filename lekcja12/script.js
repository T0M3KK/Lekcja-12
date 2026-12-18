"use strict";


const btn = document.getElementById("btn");
const game = document.getElementById("game");
const score = document.getElementById("score");

let clicks = 0;
const win = 3;

btn.addEventListener("click", function (){
    clicks = clicks + 1;
    score.textContent = "Kliknięcia: " + clicks;
    if (clicks >= win) {
      btn.removeEventListener("mouseover", moveButton);
      btn.textContent = "WYGRAŁEŚ"
    }
})


// Nasłuchiwanie najechania myszką na przycisk
btn.addEventListener("mouseenter", () => {
  // Pobieramy wymiary kontenera oraz przycisku
  const gameWidth = game.clientWidth;
  const gameHeight = game.clientHeight;
  const btnWidth = btn.offsetWidth;
  const btnHeight = btn.offsetHeight;

  // Obliczamy maksymalne współrzędne, aby przycisk nie wyjechał poza krawędzie
  const maxX = gameWidth - btnWidth;
  const maxY = gameHeight - btnHeight;

  // Losujemy nową pozycję w granicach kontenera
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  // Ustawiamy nową pozycję przycisku za pomocą stylów inline
  btn.style.position = "absolute";
  btn.style.left = randomX + "px";
  btn.style.top = randomY + "px";
});


btn.addEventListener("mouseover", function(){
  setTimeout(() =>{
    moveButton()
    }, 500)
  
})