"use strict";
const canvas = document.querySelector("#figure");
const ctx = canvas.getContext("2d");
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
function ellipse(x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);ctx.fill();}
function polygon(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}
function drawHead(x,y,s,frame){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ellipse(0,125,134,134,"#af0000");
  rect(-50,18,100,55,"#000");rect(-101,73,202,17,"#000");
  ellipse(-39,119,8,43,"#000");ellipse(39,119,8,43,"#000");
  ctx.save();ctx.translate(-12,125);ctx.rotate(Math.sin(frame*.05)*.06);
  polygon([[0,0],[36,35],[-80,73]],"#000");ctx.restore();ctx.restore();
}
function drawUpperBody(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.translate(0,80);ctx.scale(1,4/3);
  ellipse(0,15,145,150,"#f591be");
  ctx.save();ctx.rotate(-.25);ellipse(-78,5,45,105,"#f591be");ctx.restore();
  ctx.save();ctx.rotate(.25);ellipse(78,5,45,105,"#f591be");ctx.restore();
  ellipse(-88,55,25,30,"#f8afcd");ellipse(88,55,25,30,"#f8afcd");ctx.restore();
}
function drawLowerBody(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ellipse(0,51,184,108,"#af0000");
  polygon([[32,0],[145,66],[166,50],[166,119],[0,106]],"#af0000");
  rect(-42,96,18,79,"#46784b");rect(24,100,18,75,"#46784b");
  ellipse(-38,178,50,15,"#282828");ellipse(38,178,50,15,"#282828");ctx.restore();
}
let frame=0;
function draw(){
  rect(0,0,400,600,"#fff");drawLowerBody(200,400,1);drawUpperBody(200,200,1);drawHead(200,0,1,frame++);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
