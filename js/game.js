const canvas = document.getElementById('game-board');
const ctx = canvas.getContext('2d');


canvas.width = 400;
canvas.height = 400;


let snake = [
  { x: 200, y: 200 },
  { x: 190, y: 200 },
  { x: 180, y: 200 },
];

let food = {
  x: Math.floor(Math.random() * 20) * 20,
  y: Math.floor(Math.random() * 20) * 20,
};


let score = 0;
let direction = 'right';
let speed = 100;


function drawBoard() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}


function drawSnake() {
  ctx.fillStyle = '#0f0';
  for (let i = 0; i < snake.length; i++) {
    ctx.fillRect(snake[i].x, snake[i].y, 20, 20);
  }
}


function drawFood() {
  ctx.fillStyle = '#f00';
  ctx.fillRect(food.x, food.y, 20, 20);
}


function update() {
 
  for (let i = snake.length - 1; i > 0; i--) {
    snake[i].x = snake[i - 1].x;
    snake[i].y = snake[i - 1].y;
  }

  
  if (direction === 'right') {
    snake[0].x += 20;
  } else if (direction === 'left') {
    snake[0].x -= 20;
  } else if (direction === 'up') {
    snake[0].y -= 20;
  } else if (direction === 'down') {
    snake[0].y += 20;
  }

 
  if (snake[0].x < 0 || snake[0].x >= canvas.width || snake[0].y < 0 || snake[0].y >= canvas.height) {
    alert('Game Over!');
    return;
  }

  for (let i = 1; i < snake.length; i++) {
    if (snake[0].x === snake[i].x && snake[0].y === snake[i].y) {
      alert('Game Over!');
      return;
    }
  }


  if (snake[0].x === food.x && snake[0].y === food.y) {
    score++;
    food = {
      x: Math.floor(Math.random() * 20) * 20,
      y: Math.floor(Math.random() * 20) * 20,
    };
    snake.push({ x: snake[snake.length - 1].x, y: snake[snake.length - 1].y });
  }
}


function draw() {
  drawBoard();
  drawSnake();
  drawFood();
  ctx.font = '24px Arial';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`Score: ${score}`, 10, 10);
}



setInterval(() => {
    update();
    draw(); 
  }, speed)




document.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowUp':
        direction = 'up';
        break;
      case 'ArrowDown':
        direction = 'down';
        break;
      case 'ArrowLeft':
        direction = 'left';
        break;
      case 'ArrowRight':
        direction = 'right';
        break;
    }
  });
  
