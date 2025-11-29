const canvas = document.getElementById('myCanvas');

// filled rectangle
const ctx = canvas.getContext('2d');
ctx.fillStyle = 'blue';
ctx.fillRect(50, 50, 200, 200); // fillRect(x, y, width, height)


// stroke rectangle
ctx.strokeStyle = 'red';
ctx.lineWidth = 3;
ctx.strokeRect(300, 50, 200, 100);

// both filled with stroke rectangle
ctx.fillStyle = 'green';
ctx.fillRect(550, 50, 200, 100);
ctx.strokeStyle = 'darkgreen';
ctx.strokeRect(550, 50, 200, 100);

ctx.beginPath(); // start a new path(start drawing)
ctx.moveTo(50, 200); // move the starting point
ctx.lineTo(250, 300); // draw line to this point
ctx.strokeStyle = 'purple';
ctx.lineWidth = 5;
ctx.stroke(); // actually draw the line

ctx.beginPath();
ctx.moveTo(0, 300);
ctx.lineTo(800, 300);
ctx.strokeStyle = 'black';
ctx.lineWidth = 2;
ctx.stroke();

// multiple connected lines 
ctx.beginPath();
ctx.moveTo(300, 200);
ctx.lineTo(400, 250);
ctx.lineTo(500, 200);
ctx.lineTo(400, 300);
ctx.closePath();
ctx.strokeStyle = 'red';
ctx.lineWidth = 3;
ctx.stroke();

// drawing circle - arc(x, y, radius, startAngle, endAngle, counterclockwise) 
// angles are in radians
ctx.beginPath();
ctx.arc(150, 450, 60, 0, 2 * Math.PI);
ctx.fillStyle = 'coral';
ctx.fill(); // fill the circle

// half circle 
ctx.beginPath();
ctx.arc(300, 550, 50, 0, Math.PI);
ctx.fillStyle = 'pink';
ctx.fill();


// with stroke 
ctx.beginPath();
ctx.arc(400, 550, 50, 0, 2 * Math.PI);
ctx.fillStyle = 'black';
ctx.fill();
ctx.strokeStyle = 'red';
ctx.lineWidth = 3;
ctx.stroke();

// drawing text
ctx.font = '30px Arial'; // font size and font family
ctx.fillStyle = 'black';
ctx.fillText("Hello Canvas!", 550, 450);

ctx.fillStyle = 'green';
ctx.strokeStyle = 'red';
ctx.lineWidth = 2;
ctx.strokeText("Outlined text", 550, 490);

ctx.fillStyle = 'lightblue';
ctx.fillRect(200, 300, 200, 300);
ctx.clearRect(250, 350, 100, 30);
ctx.fillStyle = 'black';
ctx.font = '12px Arial';
ctx.fillText("Cleared Area", 265, 370);