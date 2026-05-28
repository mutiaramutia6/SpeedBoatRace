const startBtn = document.getElementById("startBtn");

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");

const winScreen = document.getElementById("winScreen");
const loseScreen = document.getElementById("loseScreen");

const playerBoat = document.getElementById("playerBoat");
const enemyBoat = document.getElementById("enemyBoat");

let playerPosition = 30;
let enemyPosition = 30;

let playerSpeed = 0;
let enemySpeed = 1.5;

let gameRunning = false;

const finishLine = 100;

/* START GAME */
startBtn.addEventListener("click", startGame);

function startGame() {
  if (gameRunning) return;

  startScreen.classList.add("hidden");
  startScreen.classList.remove("active");
  gameScreen.classList.remove("hidden");

  playerPosition = 30;
  enemyPosition = 30;
  playerSpeed = 0;
  enemySpeed = 1.5;

  playerBoat.style.bottom = playerPosition + "px";
  enemyBoat.style.bottom = enemyPosition + "px";

  gameRunning = true;

  gameLoop();
}

/* PLAYER CLICK */
playerBoat.addEventListener("click", () => {

  if (!gameRunning) return;

  playerSpeed += 1.5;
});

/* GAME LOOP */
function gameLoop() {

  if (!gameRunning) return;

  // PLAYER MOVEMENT
  playerPosition += playerSpeed * 0.3;

  // SPEED DECAY
  playerSpeed *= 0.95;

  // ENEMY MOVEMENT
  enemyPosition += enemySpeed;

  // UPDATE POSITION
  playerBoat.style.bottom = playerPosition + "px";
  enemyBoat.style.bottom = enemyPosition + "px";

  // WIN CONDITION
  if (playerPosition >= window.innerHeight - 150) {
    endGame(true);
    return;
  }

  // LOSE CONDITION
  if (enemyPosition >= window.innerHeight - 150) {
    endGame(false);
    return;
  }

  requestAnimationFrame(gameLoop);
}

/* END GAME */
function endGame(playerWin) {

  gameRunning = false;

  gameScreen.classList.add("hidden");

  if (playerWin) {
    winScreen.classList.remove("hidden");
  } else {
    loseScreen.classList.remove("hidden");
  }
}

/* RESTART */
function restartGame() {
  location.reload();
}
