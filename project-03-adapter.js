// Offline Canvas renderer for the project's existing p5-style drawing calls.
const canvas = document.querySelector("#portrait");
const ctx = canvas.getContext("2d");
const CENTER = "center", PI = Math.PI, TWO_PI = 2 * PI;
let mouseX = -100, mouseY = -100, frameCount = 0;
const createCanvas = (w,h)=>{canvas.width=w;canvas.height=h;return {elt:canvas};};
const rectMode = () => {}, noStroke = () => {};
const textAlign = (x,y)=>{ctx.textAlign=x;ctx.textBaseline=y==="center"?"middle":y;};
const textSize = size=>{ctx.font=size+"px sans-serif";};
const fill = (r,g,b,a=255)=>{ctx.fillStyle=typeof r==="string"?r:`rgba(${r},${g},${b},${a/255})`;};
const background = value=>{ctx.save();ctx.fillStyle=value;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.restore();};
const text = (value,x,y)=>ctx.fillText(value,x,y);
function rect(x,y,w,h,r=0){ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,r);ctx.fill();}
function ellipse(x,y,w,h){ctx.beginPath();ctx.ellipse(x,y,w/2,h/2,0,0,TWO_PI);ctx.fill();}
function polygon(...points){ctx.beginPath();ctx.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);ctx.closePath();ctx.fill();}
const quad=polygon, triangle=polygon;
const push=()=>ctx.save(),pop=()=>ctx.restore(),translate=(x,y)=>ctx.translate(x,y),rotate=r=>ctx.rotate(r);
const random=max=>Math.random()*max,lerp=(a,b,t)=>a+(b-a)*t,ceil=Math.ceil,floor=Math.floor,sin=Math.sin,abs=Math.abs,dist=(x,y,a,b)=>Math.hypot(x-a,y-b),constrain=(v,a,b)=>Math.min(b,Math.max(a,v));
function point(event){const r=canvas.getBoundingClientRect();mouseX=(event.clientX-r.left)*canvas.width/r.width;mouseY=(event.clientY-r.top)*canvas.height/r.height;}
canvas.addEventListener("pointermove",point);
canvas.addEventListener("pointerdown",event=>{point(event);mousePressed();});
canvas.addEventListener("pointerleave",event=>{if(event.pointerType!=="touch"){mouseX=-100;mouseY=-100;}});

