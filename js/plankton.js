/* Slack Water: the weather. Small lights by default, which flash when you disturb them, as the real ones do;
   and snow, rain, embers, petals, moths and bubbles when the scene asks for them. */
(function(){const c=document.getElementById('sea'),x=c.getContext('2d');if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let W,H,P=[],mx=-999,my=-999,k=Math.min(2,devicePixelRatio||1),mode=null;const r=(a,b)=>a+Math.random()*(b-a);
const N={'':70,snow:130,upsnow:150,rain:150,bubbles:46,embers:52,petals:46,moths:22,stars:70,spawn:170};
const mk=()=>({x:r(0,W),y:r(0,H),r:r(.5,2),a:r(0,6.3),s:r(.04,.2),g:0,h:Math.floor(r(0,5))});
const size=()=>{W=innerWidth;H=innerHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0);mode=null};size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});let last=0;
const dot=(p,q,f)=>{x.fillStyle=f;x.beginPath();x.arc(p.x,p.y,q,0,7);x.fill()};
function f(t){requestAnimationFrame(f);if(document.hidden||t-last<33)return;last=t;const m=window.MOOD||'';if(m!==mode){mode=m;P=[...Array(Math.round((N[m]||60)*Math.min(1,W*H/9e5)))].map(mk)}x.clearRect(0,0,W,H);
 for(const p of P){p.a+=.02;let vx=0,vy=0;
  if(m==='snow'||m==='upsnow'){vy=(p.r*.7+.35)*(m==='snow'?1:-1);vx=Math.sin(p.a)*.4;dot(p,p.r*1.1,'rgba(255,255,255,.55)')}
  else if(m==='rain'){vy=11+p.r*3;vx=-2;x.strokeStyle='rgba(205,222,238,.24)';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-3,p.y+16);x.stroke()}
  else if(m==='bubbles'){vy=-(p.r*.6+.3);vx=Math.sin(p.a*1.5)*.4;x.strokeStyle='rgba(220,244,248,.38)';x.lineWidth=1;x.beginPath();x.arc(p.x,p.y,p.r*2.6,0,7);x.stroke()}
  else if(m==='embers'){vy=-(p.r*.3+.15);vx=Math.sin(p.a)*.35;const a=.4+.3*Math.sin(p.a*3);dot(p,p.r*4,`rgba(255,196,110,${a*.16})`);dot(p,p.r,`rgba(255,222,160,${a})`)}
  else if(m==='petals'){vy=p.r*.45+.3;vx=Math.sin(p.a)*.8;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=['rgba(247,195,204,.5)','rgba(255,255,255,.5)','rgba(255,233,184,.5)','rgba(233,183,208,.5)','rgba(201,230,201,.45)'][p.h];x.beginPath();x.ellipse(0,0,p.r*2.8+1.5,p.r*1.4+.8,0,0,7);x.fill();x.restore()}
  else if(m==='moths'){vx=Math.cos(p.a*.7+p.h)*1.1;vy=Math.sin(p.a*.9)*.8;const w=Math.abs(Math.sin(p.a*9))*6+2;x.fillStyle='rgba(214,180,130,.5)';x.beginPath();x.ellipse(p.x-w/2,p.y,w/2,4,-.4,0,7);x.ellipse(p.x+w/2,p.y,w/2,4,.4,0,7);x.fill()}
  else if(m==='stars'){dot(p,p.r*.8,`rgba(255,255,255,${.2+.3*Math.abs(Math.sin(p.a*.8))})`)}
  else if(m==='spawn'){vy=-(p.r*.35+.25);vx=Math.sin(p.a)*.25;dot(p,p.r*1.5+1,['rgba(247,183,176,.55)','rgba(244,154,166,.5)','rgba(255,211,200,.55)','rgba(247,183,176,.4)','rgba(255,225,215,.5)'][p.h])}
  else{vx=Math.cos(p.a*.3)*p.s;vy=-p.s*.7;if(Math.hypot(p.x-mx,p.y-my)<90)p.g=Math.min(1,p.g+.16);else p.g*=.965;if(p.g>.05)dot(p,p.r*7,`rgba(143,224,230,${p.g*.2})`);dot(p,p.r+p.g,`rgba(200,240,240,${.16+.12*Math.sin(p.a)+p.g*.75})`)}
  p.x+=vx;p.y+=vy;if(p.y<-20){p.y=H+15;p.x=r(0,W)}if(p.y>H+20){p.y=-15;p.x=r(0,W)}if(p.x<-20)p.x=W+15;if(p.x>W+20)p.x=-15}}requestAnimationFrame(f)})();
