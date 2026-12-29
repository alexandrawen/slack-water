/* Slack Water: the garden and the herbarium. Each plant is drawn by code. */
(function(){
const P = {
 sweetpea:{n:'Sweet pea',l:'Lathyrus odoratus',w:'land',c:'#c98aa6',g:'vine',m:'Thank you for a lovely time',f:'The more you pick them, the more they flower. If you let them set seed they think that they\u2019re finished.'},
 seaholly:{n:'Sea holly',l:'Eryngium maritimum',w:'land',c:'#7f9cc0',g:'star',m:'I\u2019m softer than I look',f:'It lives on bare dunes with a root that can go down more than a metre to find fresh water.'},
 thrift:{n:'Thrift',l:'Armeria maritima',w:'land',c:'#d892a4',g:'pom',m:'I can manage on very little',f:'Also called sea pink. It gets rid of salt through its leaves, and is happy on a cliff that would kill a rose.'},
 gorse:{n:'Gorse',l:'Ulex europaeus',w:'land',c:'#dfb64c',g:'spray',m:'Love in all seasons',f:'It smells of coconut. As the old saying has it, when gorse is out of bloom, kissing\u2019s out of season. There\u2019s nearly always some in flower.'},
 poppy:{n:'Yellow horned-poppy',l:'Glaucium flavum',w:'land',c:'#e3c25c',g:'cup',m:'I grow on stones',f:'It flowers on bare shingle beaches. Its seed pods can be a foot long, the longest of any British wild flower\u2019s.'},
 stock:{n:'Night-scented stock',l:'Matthiola longipetala',w:'land',c:'#a48fc0',g:'spike',m:'Meet me later',f:'Scruffy all day. At dusk it opens, and scents a whole street, for the moths.'},
 osmanthus:{n:'Osmanthus',l:'Osmanthus fragrans',w:'land',c:'#e6a45a',g:'cluster',m:'The autumn when we were all there',f:'The flowers are as small as grains of rice and smell of ripe apricots. In China they go into tea, jelly and wine at Mid-Autumn.'},
 tea:{n:'Tea',l:'Camellia sinensis',w:'land',c:'#f0e6d2',g:'cup',m:'Sit down a minute',f:'Green, black, white and oolong all come from this one plant. What makes the difference is what you do to the leaf.'},
 lemon:{n:'Lemon',l:'Citrus \u00d7 limon',w:'land',c:'#ead160',g:'fruit',m:'I kept this going all winter',f:'A lemon tree can carry flowers, green fruit and ripe fruit all at the same time.'},
 ghostorchid:{n:'Ghost orchid',l:'Dendrophylax lindenii',w:'land',c:'#e8efe6',g:'ghost',m:'I would wade through a swamp',f:'It has no leaves: its green roots do the work. It lives in the swamps of Florida and Cuba, and seems to float in mid-air.'},
 eelgrass:{n:'Eelgrass',l:'Zostera marina',w:'sea',c:'#6fa37c',g:'blades',m:'Shelter here',f:'A real flowering plant, which went back to live in the sea. Its pollen drifts through the water in long threads.'},
 turtlegrass:{n:'Turtlegrass',l:'Thalassia testudinum',w:'sea',c:'#5d9a6a',g:'blades',m:'Graze as long as you like',f:'Green turtles mow the same patches over and over, because the new growth is better. Seagrass meadows also bury carbon with great efficiency.'},
 mangrove:{n:'Red mangrove',l:'Rhizophora mangle',w:'sea',c:'#8c6a4a',g:'prop',m:'I\u2019ll stand in it with you',f:'Its seeds sprout while they\u2019re still on the tree, and drop off as ready-made seedlings, which can float at sea for months.'},
 kelp:{n:'Giant kelp',l:'Macrocystis pyrifera',w:'sea',c:'#8f8a4a',g:'kelp',m:'Up, up, up',f:'In good conditions it can grow a foot or more in a day. It isn\u2019t a plant, strictly: it is a brown alga, in quite another branch of life. Otters protect it by eating the urchins.'},
 dulse:{n:'Dulse',l:'Palmaria palmata',w:'sea',c:'#a4505a',g:'fan',m:'Something salty, for the road',f:'A red seaweed, eaten round the North Atlantic for well over a thousand years. It tastes a little like bacon if you fry it.'},
 wineglass:{n:'Mermaid\u2019s wineglass',l:'Acetabularia',w:'sea',c:'#a9d3b4',g:'umbrella',m:'There is more to me than you\u2019d think',f:'It\u2019s as tall as your finger, with a root, a stalk and a parasol; and the whole of it is one single cell.'},
 coralline:{n:'Coralline weed',l:'Corallina officinalis',w:'sea',c:'#d9a0b0',g:'fan',m:'I hold things together',f:'A red alga that builds itself out of chalk. Its crusty cousins cement reefs together, and baby corals choose them to settle on.'}
};
const rnd=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
function draw(id,stage){const p=P[id],R=rnd(id.split('').reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)&0x7ffffff||9),st=stage===undefined?3:stage,k=[.25,.5,.8,1][st],G=p.w==='sea'?'#5f8f7a':'#6d8a5a',D='#4a6248';let s='';
 const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,E=(x,y,rx,ry,c,a=0)=>`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
 const leaf=(x,y,l,a,c)=>`<path d="M0 0Q${l*.5} ${-l*.32} ${l} 0Q${l*.5} ${l*.32} 0 0Z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"/>`;
 const top=150-118*k;
 if(p.g==='blades'){for(let i=0;i<9;i++){const x=30+i*7.5,h=(60+R()*55)*k,b=(R()-.5)*26;s+=L(`M${x} 150Q${x+b*.2} ${150-h*.6} ${x+b} ${150-h}`,i%3?p.c:D,3.2)}s+=L('M20 150H100',D,2)}
 else if(p.g==='kelp'){for(const x of[44,74]){s+=L(`M${x} 150Q${x+12} 100 ${x} ${top+20}T${x+4} ${top}`,p.c,2.4);for(let y=140;y>top+4;y-=11){const d=(y/11|0)%2?1:-1;s+=E(x+4+d*5,y,2.4,3.4,'#b9ad5e');s+=leaf(x+4+d*6,y,22,d>0?-22:202,p.c)}}}
 else if(p.g==='fan'){const br=(x,y,l,a,w,d)=>{if(d>4)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;s+=L(`M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`,p.c,w);br(x2,y2,l*.8,a-.34-R()*.15,w*.82,d+1);br(x2,y2,l*.8,a+.34+R()*.15,w*.82,d+1)};br(60,150,34*k,-1.57,id==='dulse'?9:4.5,0)}
 else if(p.g==='umbrella'){for(const[x,h]of[[38,60],[60,100],[84,74]]){const y=150-h*k;s+=L(`M${x} 150V${y}`,'#8fb89a',2);s+=E(x,y,16*k,5*k,p.c);for(let i=-2;i<3;i++)s+=L(`M${x} ${y}L${x+i*7*k} ${y+(4-Math.abs(i))*k}`,'#6f9d80',.8)}}
 else if(p.g==='prop'){for(let i=-3;i<4;i++)s+=L(`M60 ${100}Q${60+i*9} 108 ${60+i*13} 150`,p.c,3);s+=L(`M60 104V${top+20}`,p.c,5);for(let i=0;i<16*k;i++)s+=leaf(60+(R()-.5)*50,top+14+R()*34,17,R()*360,i%2?'#6d9a68':'#557f58');for(const x of[42,78])s+=E(x,top+58,2.6,12*k,'#8fae6e')}
 else{const n=p.g==='vine'?5:p.g==='fruit'?6:4;
  if(p.g!=='ghost'){s+=L(`M60 150Q${54} 100 60 ${top}`,G,2.6);for(let i=0;i<n*2;i++){const y=146-i*(100*k/(n*2)),d=i%2?1:-1;s+=leaf(59,y,(p.g==='star'?18:24)*k,d>0?-28:208,i%3?G:D)}}
  const F=(x,y,r)=>{if(p.g==='star'){for(let i=0;i<8;i++)s+=leaf(x,y,r*1.9,i*45,'#a9bccd');s+=E(x,y,r*.8,r,p.c)}else if(p.g==='pom'){for(let i=0;i<16;i++)s+=E(x+(R()-.5)*r*1.7,y+(R()-.5)*r*1.4,r*.34,r*.34,p.c)}else if(p.g==='cup'){for(let i=0;i<5;i++)s+=E(x+Math.cos(i*1.257)*r*.62,y+Math.sin(i*1.257)*r*.62,r*.72,r*.6,p.c,i*72);s+=E(x,y,r*.3,r*.3,'#c9973a')}else if(p.g==='fruit'){s+=E(x,y,r*.7,r*.95,p.c,20)}else if(p.g==='vine'){s+=E(x-r*.4,y,r*.7,r*.8,p.c,-20);s+=E(x+r*.4,y,r*.7,r*.8,p.c,20);s+=E(x,y+r*.4,r*.34,r*.5,'#f3e3ea')}else s+=E(x,y,r*.42,r*.42,p.c)};
  if(st>=2){if(p.g==='spray'||p.g==='cluster'||p.g==='spike'){for(let i=0;i<34*k;i++)F(60+(R()-.5)*(p.g==='spike'?16:58),top+R()*(p.g==='spike'?60:66),7)}else if(p.g==='ghost'){}else{F(60,top,12*k);F(38,top+26,10*k);F(82,top+34,10*k);if(p.g==='vine'||p.g==='fruit')F(44,top+58,9*k)}}
  if(p.g==='ghost'){for(let i=0;i<8;i++)s+=L(`M60 60Q${60+(i-3.5)*12} ${90} ${60+(i-3.5)*15} ${100+40*k}`,'#7d9a80',2.6);s+=L('M60 60Q82 40 78 26',G,1.6);if(st>=2){s+=`<path d="M78 26C62 22 60 34 66 40C56 56 60 74 48 84C66 78 72 60 76 46C82 60 90 76 106 80C92 70 92 54 88 40C96 32 92 22 78 26Z" fill="${p.c}"/>`}}}
 return `<svg viewBox="0 0 120 160" role="img" aria-label="${p.n}">${s}</svg>`}
window.BOTANY={P,draw};
})();
