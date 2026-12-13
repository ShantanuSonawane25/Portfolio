(()=>{
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* 1. Particle field: a ring of dashes that follows the cursor */
const c=document.getElementById('bg'),x=c.getContext('2d');
let W,H,D,pts=[],base=[0,0,0],hi=[0,0,0],pj=[0,0,0],k=1;
const root=document.documentElement,tc=document.getElementById('tc'),btn=document.getElementById('mode');
const eff=()=>root.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
function theme(){const s=getComputedStyle(root);base=s.getPropertyValue('--pb').split(',').map(Number);hi=s.getPropertyValue('--ph').split(',').map(Number);pj=s.getPropertyValue('--pj').split(',').map(Number);k=+s.getPropertyValue('--pk');
  const dk=eff()==='dark';btn.textContent=dk?'Light mode':'Dark mode';tc.content=s.getPropertyValue('--ink').trim();if(reduce)requestAnimationFrame(draw)}
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
btn.addEventListener('click',()=>{const n=eff()==='dark'?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}theme()});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);
const m={x:0,y:0,tx:0,ty:0,last:0};
function size(){
  D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
  c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);
  const g=W<700?30:36;pts=[];
  for(let i=0;i<W+g;i+=g)for(let j=0;j<H+g;j+=g)
    pts.push({hx:i+(Math.random()-.5)*g*.6,hy:j+(Math.random()-.5)*g*.6,x:i,y:j,s:Math.random(),p:Math.random()*6.28});
  m.x=m.tx=W*.62;m.y=m.ty=H*.4;
}
addEventListener('resize',size);size();
addEventListener('pointermove',e=>{m.tx=e.clientX;m.ty=e.clientY;m.last=performance.now()});
function draw(t){
  const idle=t-m.last>2500;
  if(idle){m.tx=W*(.62+.18*Math.sin(t/2600));m.ty=H*(.42+.2*Math.cos(t/3300))}
  m.x+=(m.tx-m.x)*.06;m.y+=(m.ty-m.y)*.06;
  x.clearRect(0,0,W,H);
  const R=Math.min(W,H)*.34;
  for(const p of pts){
    const dx=p.hx-m.x,dy=p.hy-m.y,d=Math.hypot(dx,dy)||1;
    const f=Math.max(0,1-d/(R*1.5));
    const push=f*f*R*.55;
    const wob=reduce?0:Math.sin(t/1400+p.p)*3;
    p.x+=(p.hx+dx/d*push+wob-p.x)*.12;
    p.y+=(p.hy+dy/d*push+wob-p.y)*.12;
    const ring=Math.exp(-Math.pow((d-R*.7)/(R*.4),2));
    const a=Math.min(1,(.12+ring*.85*(.4+p.s*.6))*k);
    const L=2.5+p.s*3+ring*4;
    x.save();x.translate(p.x,p.y);x.rotate(Math.atan2(dy,dx)+1.2);
    const q=ring*ring*ring,cc=[0,1,2].map(i=>{const v=base[i]+(hi[i]-base[i])*ring;return v+(pj[i]-v)*q|0});
    x.fillStyle=`rgba(${cc[0]},${cc[1]},${cc[2]},${a})`;
    x.beginPath();x.roundRect(-L,-1.1,L*2,2.2,1.1);x.fill();
    x.restore();
  }
  if(!reduce)requestAnimationFrame(draw);
}
theme();requestAnimationFrame(draw);

/* 2. Typewriter headline */
const tw=document.getElementById('tw'),roles=['full-stack products.','AI / ML applications.','things that ship.'];
if(reduce){tw.textContent='I build '+roles[0]}else{
  let r=0,i=0,del=false;
  (function step(){
    const w=roles[r];i+=del?-1:1;tw.textContent='I build '+w.slice(0,i);
    let d=del?35:70;
    if(!del&&i===w.length){del=true;d=1600}
    else if(del&&i===0){del=false;r=(r+1)%roles.length;d=350}
    setTimeout(step,d);
  })();
}

/* 3. Cursor spotlight on cards */
document.querySelectorAll('.card').forEach(el=>el.addEventListener('pointermove',e=>{
  const b=el.getBoundingClientRect();
  el.style.setProperty('--mx',e.clientX-b.left+'px');el.style.setProperty('--my',e.clientY-b.top+'px');
}));

/* 4. Magnetic buttons */
if(!reduce&&matchMedia('(hover:hover)').matches){
  const mags=[...document.querySelectorAll('.mag')];
  addEventListener('pointermove',e=>{
    for(const el of mags){
      const b=el.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2;
      const dx=e.clientX-cx,dy=e.clientY-cy;
      el.style.transform=Math.hypot(dx,dy)<110?`translate(${dx*.25}px,${dy*.25}px)`:'';
    }
  });
}
})();
