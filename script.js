
    const canvas = document.querySelector(".canvas");
    const ctx = canvas.getContext("2d");
    const scoreElement = document.getElementById("score");
    const gameOverElement = document.getElementById("gameOver");

    // Take a look at the returned object on your console 
    console.log(ctx);

    // Lets divide our canvas into 10 by 10 small squares  
    const scale = 20;
    const rows = canvas.height / scale;
    const columns = canvas.width / scale;

    // Now we need an array to save the bodies of our snake 
    let score = 0; 
    let snake = [];

    // Just to give us a start we can initiate the initial head of the snake at (0,0) coordinate 
    snake[0] = {
      x : (Math.floor(Math.random() * columns)) * scale,
      y : (Math.floor(Math.random() * rows)) * scale
    };
    console.log(snake);

    let food = {
      x : (Math.floor(Math.random() * columns)) * scale, 
      y : (Math.floor(Math.random() * rows)) * scale
    }

    // call our draw function every 100 ms
    let playGame = setInterval(draw, 100);

    //control the snake direction
    // Let's initially make the snake move right  
    let d = "right";

    // Use the keyboard keys to control the direction of the snake 
    document.onkeydown = direction;

    function direction(event){
      let key = event.keyCode;
      if( key == 37 && d != "right"){
          d = "left";
      }else if(key == 38 && d != "down"){
          d = "up";
      }else if(key == 39 && d != "left"){
          d = "right";
      }else if(key == 40 && d != "up"){
          d = "down";
      }
    }

    // Mobile touch controls
    document.getElementById('up').addEventListener('touchstart', function(e) {
      e.preventDefault();
      if (d != "down") d = "up";
    });
    
    document.getElementById('down').addEventListener('touchstart', function(e) {
      e.preventDefault();
      if (d != "up") d = "down";
    });
    
    document.getElementById('left').addEventListener('touchstart', function(e) {
      e.preventDefault();
      if (d != "right") d = "left";
    });
    
    document.getElementById('right').addEventListener('touchstart', function(e) {
      e.preventDefault();
      if (d != "left") d = "right";
    });

    // Function to draw our snake and the food 
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Draw snake 
      for (let i=0; i<snake.length; i++) {
        ctx.fillStyle = "#fff";
        ctx.strokeStyle = "red";
        ctx.fillRect(snake[i].x, snake[i].y, scale, scale);
        ctx.strokeRect(snake[i].x, snake[i].y, scale, scale);  
      }
      console.log(snake);
      // Draw food 
      ctx.fillStyle = "#ff0";
      ctx.strokeStyle = "green";
      ctx.fillRect(food.x, food.y, scale, scale);
      ctx.strokeRect(food.x, food.y, scale, scale);
      
      // old head position
      let snakeX = snake[0].x;
      let snakeY = snake[0].y;
      console.log(snakeX);
      
      // which direction
      if( d == "left") snakeX -= scale;
      if( d == "up") snakeY -= scale;
      if( d == "right") snakeX += scale;
      if( d == "down") snakeY += scale;

      // Wrap around the canvas edges
      if (snakeX >= canvas.width) {
        snakeX = 0;
      }
      if (snakeY >= canvas.height) {
        snakeY = 0;
      }
      if (snakeX < 0) {
        snakeX = canvas.width - scale;
      }
      if (snakeY < 0) {
        snakeY = canvas.height - scale;
      }
      
      // if the snake eats the food, it grows 
      if(snakeX == food.x && snakeY == food.y){
        score++;
        scoreElement.textContent = score;
        food = {
          x : (Math.floor(Math.random() * columns)) * scale,
          y : (Math.floor(Math.random() * rows)) * scale
        }
        // we don't remove the tail
      } else {
        // remove the tail
        snake.pop();
      }
      
      console.log(snake);
      // New head position 
      let newHead = {
        x : snakeX,
        y : snakeY
      }
      
      console.log(snake);
      if(eatSelf(newHead, snake)){
        clearInterval(playGame);
        gameOverElement.style.display = "block";
      }
      snake.unshift(newHead);
    }

    // check if snake is eating itself 
    function eatSelf(head, array){
      for(let i = 0; i < array.length; i++){
        if(head.x == array[i].x && head.y == array[i].y){
          return true;
        }
      }
      return false;
    }

    // Restart game function
    function restartGame() {
      snake = [{
        x : (Math.floor(Math.random() * columns)) * scale,
        y : (Math.floor(Math.random() * rows)) * scale
      }];
      
      food = {
        x : (Math.floor(Math.random() * columns)) * scale, 
        y : (Math.floor(Math.random() * rows)) * scale
      };
      
      score = 0;
      scoreElement.textContent = score;
      d = "right";
      gameOverElement.style.display = "none";
      clearInterval(playGame);
      playGame = setInterval(draw, 100);
    }
 