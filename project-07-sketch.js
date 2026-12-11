"use strict";
const canvas=document.querySelector("#park");
const ctx=canvas.getContext("2d");
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
function ellipse(x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);ctx.fill();}
function triangle(x1,y1,x2,y2,x3,y3,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineTo(x3,y3);ctx.closePath();ctx.fill();}
function line(x1,y1,x2,y2,color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function tree(x,y){rect(x-3,y-35,6,35,"#28302b");triangle(x-28,y-20,x,y-105,x+28,y-20,"#1d302d");}
function draw(){
  rect(0,0,400,400,"#354847");
  const stars=[[35,30,3],[110,20,3],[180,45,4],[250,25,3],[340,40,4],[375,125,3],[55,130,3],[220,115,3]];
  stars.forEach(([x,y,d])=>ellipse(x,y,d,d,"#ebe6c8"));
  ellipse(80,75,200,40,"#41504d");
  ellipse(300,90,210,45,"#41504d");
  [[50,70,3],[110,80,4],[270,85,3],[330,95,4]].forEach(([x,y,d])=>ellipse(x,y,d,d,"#ebe6c8"));
  const distant=[[0,180,40,100],[48,145,35,135],[92,165,48,115],[150,120,35,160],[158,110,19,10],[195,155,50,125],[255,135,32,145],[298,170,45,110],[355,150,45,130]];
  distant.forEach(b=>rect(...b,"#192320"));
  ctx.globalCompositeOperation="screen";
  for(let x=10;x<400;x+=50){rect(x,185,3,4,"#827d5f");rect(x+12,200,3,4,"#827d5f");}
  ctx.globalCompositeOperation="source-over";
  const closer=[[5,230,55,50],[70,210,45,70],[125,225,60,55],[195,195,48,85],[253,220,60,60],[323,205,70,75]];
  closer.forEach(b=>rect(...b,"#262f27"));
  ctx.globalCompositeOperation="screen";
  for(let x=15;x<390;x+=65){rect(x,240,4,6,"#dcc382");rect(x+15,255,4,6,"#dcc382");}
  ctx.globalCompositeOperation="source-over";
  rect(0,267,400,40,"#233728");
  ellipse(200,405,610,250,"#4f624f");
  [[105,290],[280,285],[55,325],[335,320]].forEach(p=>tree(...p));
  line(130,345,145,140,"#2e3731",5);
  line(245,345,235,140,"#2e3731",5);
  line(145,140,235,140,"#2e3731",5);
  ctx.save();ctx.translate(190,143);ctx.rotate(-.08);
  line(-17,0,-17,165,"#b4af9b",2);
  line(17,0,17,165,"#b4af9b",2);
  rect(-25,165,50,7,"#826c4e");
  ctx.restore();tree(25,390);tree(365,380);
}
draw();
