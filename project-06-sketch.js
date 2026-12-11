"use strict";
const canvas = document.querySelector("#face");
const ctx = canvas.getContext("2d");
const random = (min,max)=>min+Math.random()*(max-min);
let eyeSize,mouthSize,moveX=0,moveY=0;
function vary(){
  eyeSize=random(24,45);
  mouthSize=random(5,20);
}
function locate(event){
  const r=canvas.getBoundingClientRect();
  const scale=(value,min,size)=>Math.max(-6,Math.min(6,((value-min)/size)*12-6));
  moveX=scale(event.clientX,r.left,r.width);
  moveY=scale(event.clientY,r.top,r.height);
}
function ellipse(x,y,w,h,color){
  ctx.fillStyle=color;
  ctx.beginPath();
  ctx.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);
  ctx.fill();
}
function draw(){
  ctx.fillStyle="#fff";
  ctx.fillRect(0,0,400,400);
  ellipse(190,200,190,275,"#dc0000");
  ellipse(140,335,75,55,"#3700d2");
  ellipse(265,338,60,50,"#3700d2");
  ellipse(220+moveX,165+moveY,125,165,"#f2f3f3");
  ellipse(190+moveX,145+moveY,eyeSize,eyeSize*1.5,"#000");
  ellipse(250+moveX,145+moveY,eyeSize,eyeSize*1.5,"#000");
  ellipse(225,210,mouthSize,mouthSize,"#000");
}
canvas.addEventListener("pointermove",event=>{locate(event);draw();});
canvas.addEventListener("pointerdown",event=>{locate(event);vary();draw();canvas.setPointerCapture(event.pointerId);});
vary();draw();
