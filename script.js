const game = document.getElementById('game');
const monkey = document.getElementById('monkey');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const messageEl = document.getElementById('message');

const gravity = 0.85;
const jumpVelocity = 14;
const groundY = 38;
const monkeySize = 46;
const barrelSize = 34;

let monkeyY = groundY;
let velocityY = 0;
let barrels = [];
let score = 0;
let best = Number(localStorage.getItem('jumpingMonkeyBest') || 0);
let started = false;
let gameOver = false;
let spawnTimer = 0;

bestEl.textContent = String(best);

function resetGame() {
  barrels.forEach((barrel) => barrel.el.remove());
  barrels = [];
  score = 0;
  monkeyY = groundY;
  velocityY = 0;
  gameOver = false;
  spawnTimer = 50;
  started = true;
  scoreEl.textContent = '0';
  monkey.style.bottom = `${groundY}px`;
  messageEl.textContent = '';
}

function endGame() {
  gameOver = true;
  started = false;
  messageEl.textContent = 'Perdiste. Presiona espacio o clic para reiniciar';
}

function spawnBarrel() {
  const el = document.createElement('div');
  el.className = 'barrel';
  el.textContent = '🛢️';
  game.appendChild(el);

  barrels.push({
    el,
    x: game.clientWidth + barrelSize,
    speed: 4 + Math.random() * 1.8,
    passed: false,
  });
}

function jump() {
  if (!started) {
    resetGame();
  }

  if (gameOver) {
    resetGame();
  }

  if (monkeyY <= groundY + 1) {
    velocityY = jumpVelocity;
  }
}

function updateMonkey() {
  velocityY -= gravity;
  monkeyY += velocityY;

  if (monkeyY < groundY) {
    monkeyY = groundY;
    velocityY = 0;
  }

  monkey.style.bottom = `${monkeyY}px`;
}

function intersects(a, b) {
  return !(
    a.right < b.left ||
    a.left > b.right ||
    a.bottom < b.top ||
    a.top > b.bottom
  );
}

function updateBarrels() {
  const monkeyRect = monkey.getBoundingClientRect();

  barrels.forEach((barrel) => {
    barrel.x -= barrel.speed;
    barrel.el.style.transform = `translateX(${barrel.x}px)`;

    if (!barrel.passed && barrel.x + barrelSize < 58) {
      barrel.passed = true;
      score += 1;
      scoreEl.textContent = String(score);

      if (score > best) {
        best = score;
        localStorage.setItem('jumpingMonkeyBest', String(best));
        bestEl.textContent = String(best);
      }
    }

    const barrelRect = barrel.el.getBoundingClientRect();
    if (intersects(monkeyRect, barrelRect)) {
      endGame();
    }
  });

  barrels = barrels.filter((barrel) => {
    if (barrel.x < -barrelSize * 2) {
      barrel.el.remove();
      return false;
    }
    return true;
  });
}

function gameLoop() {
  if (started && !gameOver) {
    updateMonkey();

    spawnTimer -= 1;
    if (spawnTimer <= 0) {
      spawnBarrel();
      spawnTimer = 60 + Math.floor(Math.random() * 45);
    }

    updateBarrels();
  }

  requestAnimationFrame(gameLoop);
}

window.addEventListener('keydown', (event) => {
  if (event.code === 'Space' || event.code === 'ArrowUp') {
    event.preventDefault();
    jump();
  }
});

game.addEventListener('click', jump);

gameLoop();
