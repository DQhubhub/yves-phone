"use strict";
const canvas = document.querySelector("#clock-art");
const ctx = canvas.getContext("2d");
const random = (min,max) => min + Math.random()*(max-min);
const ashes=[];
let startTime = performance.now();
let ashStart=140, nextFall=random(1500,3000);
const backgroundCanvas=document.createElement("canvas");
backgroundCanvas.width=600;backgroundCanvas.height=600;
const bg=backgroundCanvas.getContext("2d");
for(let y=0;y<600;y++){
  let t=Math.min(1,Math.max(0,(y-150)/300));
  t=t*t*(3-2*t);
  bg.fillStyle=`rgb(${Math.round(100*(1-t))},${Math.round(15+165*t)},${Math.round(20+130*t)})`;
  bg.fillRect(0,y,600,1);
}
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
function ellipse(x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);ctx.fill();}
function draw(now){
  ctx.drawImage(backgroundCanvas,0,0);
  let elapsed=now-startTime;
  if(elapsed>=60000){
    startTime=now;
    elapsed=0;
    ashStart=140;
    nextFall=random(1500,3000);
  }
  const burnX=140+250*elapsed/60000;
  if(elapsed>=nextFall){
    ashes.push({x:ashStart,y:270,w:burnX-ashStart,speed:random(1,3),landed:false});
    ashStart=burnX;
    nextFall=elapsed+random(1500,3000);
  }
  rect(ashStart,270,burnX-ashStart,24,"#6e6e6e");
  rect(burnX,270,390-burnX,24,"#f5f5f5");
  rect(390,270,70,24,"#cd914b");
  rect(burnX,270,4,24,"#ff5023");
  for(let i=0;i<4;i++){
    const rise=((elapsed+i*1000)%4000)/20;
    ellipse(burnX+Math.sin(rise/40)*15,255-rise,40+rise*.4,50+rise*.5,`rgba(220,220,220,${75*(1-rise/200)/255})`);
  }
  for(const ash of ashes){
    if(!ash.landed){
      let floorY=600;
      for(const other of ashes){
        if(other.landed&&ash.x<other.x+other.w&&ash.x+ash.w>other.x)floorY=Math.min(floorY,other.y);
      }
      ash.y+=ash.speed;
      ash.speed+=.08;
      if(ash.y+24>=floorY){ash.y=floorY-24;ash.landed=true;}
    }
    rect(ash.x,ash.y,ash.w,24,"#6e6e6e");
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
