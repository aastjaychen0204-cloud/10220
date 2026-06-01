let stars = [];
let bullets = [];
let arrowAngle = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // 初始化 10 顆星星
  for (let i = 0; i < 10; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      vx: random(-2, 2), // 水平速度
      vy: random(-2, 2), // 垂直速度
      size: random(60, 100) // 星星大小 (變大一點)
    });
  }
}

function draw() {
  background(0); // 黑色背景

  // 1. 更新並繪製箭頭 (砲塔)
  push();
  translate(width / 2, height / 2);
  rotate(arrowAngle);
  fill(255, 100, 100);
  noStroke();
  // 繪製箭頭形狀
  rect(-10, -5, 20, 10); 
  triangle(10, -15, 10, 15, 35, 0); 
  pop();
  
  arrowAngle += 0.03; // 順時針轉動速度

  // 2. 自動發射子彈
  if (frameCount % 15 === 0) { // 每 15 幀發射一顆
    bullets.push({
      x: width / 2,
      y: height / 2,
      vx: cos(arrowAngle) * 7,
      vy: sin(arrowAngle) * 7
    });
  }

  // 3. 更新子彈位置與碰撞檢查
  for (let i = bullets.length - 1; i >= 0; i--) {
    let b = bullets[i];
    b.x += b.vx;
    b.y += b.vy;
    
    fill(255);
    circle(b.x, b.y, 8); // 繪製白色小球

    // 檢查子彈是否打到星星
    for (let j = stars.length - 1; j >= 0; j--) {
      let s = stars[j];
      if (dist(b.x, b.y, s.x, s.y) < s.size / 2) {
        stars.splice(j, 1); // 星星消失
        bullets.splice(i, 1); // 子彈消失
        break;
      }
    }

    // 移除飛出螢幕的子彈，節省效能
    if (bullets[i] && (b.x < 0 || b.x > width || b.y < 0 || b.y > height)) {
      bullets.splice(i, 1);
    }
  }

  // 檢查星星之間的碰撞
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      let s1 = stars[i];
      let s2 = stars[j];
      
      let dx = s2.x - s1.x;
      let dy = s2.y - s1.y;
      let distance = sqrt(dx * dx + dy * dy);
      let minDistance = (s1.size + s2.size) / 2;

      if (distance < minDistance) {
        // 碰撞後的反應：簡單的速度交換
        [s1.vx, s2.vx] = [s2.vx, s1.vx];
        [s1.vy, s2.vy] = [s2.vy, s1.vy];

        // 防止星星重疊卡住，稍微將它們撥開
        let overlap = minDistance - distance;
        s1.x -= (dx / distance) * (overlap / 2);
        s1.y -= (dy / distance) * (overlap / 2);
        s2.x += (dx / distance) * (overlap / 2);
        s2.y += (dy / distance) * (overlap / 2);
      }
    }
  }

  for (let s of stars) {
    // 繪製星星身體
    fill(255, 255, 200); // 淺黃色
    noStroke();
    circle(s.x, s.y, s.size);

    // 繪製表情 - 眼睛
    fill(0); // 黑色眼睛
    circle(s.x - s.size * 0.2, s.y - s.size * 0.1, s.size * 0.12);
    circle(s.x + s.size * 0.2, s.y - s.size * 0.1, s.size * 0.12);

    // 繪製表情 - 嘴巴
    noFill();
    stroke(0);
    strokeWeight(s.size * 0.05);
    arc(s.x, s.y + s.size * 0.1, s.size * 0.4, s.size * 0.3, 0, PI);
    
    // 移動位置
    s.x += s.vx;
    s.y += s.vy;

    // 反彈螢幕邊界處理
    if (s.x + s.size / 2 > width || s.x - s.size / 2 < 0) {
      s.vx *= -1; // 水平速度反轉
      s.x = constrain(s.x, s.size / 2, width - s.size / 2); // 確保星星留在畫面內
    }
    if (s.y + s.size / 2 > height || s.y - s.size / 2 < 0) {
      s.vy *= -1; // 垂直速度反轉
      s.y = constrain(s.y, s.size / 2, height - s.size / 2); // 確保星星留在畫面內
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function mousePressed() {
  // 當滑鼠按下左鍵時，在滑鼠位置增加一顆新星星
  if (mouseButton === LEFT) {
    stars.push({
      x: mouseX,
      y: mouseY,
      vx: random(-2, 2),
      vy: random(-2, 2),
      size: random(60, 100)
    });
  }
}
