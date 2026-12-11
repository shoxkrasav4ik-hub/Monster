(function(){
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('off'),700));
const nav=document.getElementById('nav'),can=document.getElementById('heroCan');
addEventListener('scroll',()=>{nav.classList.toggle('solid',scrollY>60);if(can&&scrollY<innerHeight)can.style.transform='translateY('+scrollY*.15+'px)'},{passive:true});
// Reveal & counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
const watch=()=>document.querySelectorAll('.reveal,.tl').forEach(el=>io.observe(el));watch();addEventListener('load',watch);
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,end=+el.dataset.count,d=+el.dataset.dec||0,t0=performance.now();
(function f(t){const k=Math.min(1,(t-t0)/1800),v=end*(1-Math.pow(1-k,3));el.textContent=(el.dataset.pre||'')+(d?v.toFixed(d):Math.round(v))+(el.dataset.suf||'');if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));
// Canvas particles
const cv=document.getElementById('fx'),cx=cv.getContext('2d');let W,H,ps=[],m={x:-999,y:-999};
const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;ps=Array.from({length:Math.min(70,Math.floor(W/18))},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,vy:-(Math.random()*.6+.2),vx:(Math.random()-.5)*.3}))};
rs();addEventListener('resize',rs);cv.parentElement.addEventListener('mousemove',e=>{const b=cv.getBoundingClientRect();m.x=e.clientX-b.left;m.y=e.clientY-b.top});
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
(function loop(){if(vis){cx.clearRect(0,0,W,H);for(const p of ps){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<110){p.x+=dx/d*2;p.y+=dy/d*2}p.x+=p.vx;p.y+=p.vy;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}
cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fillStyle='rgba(149,214,0,.8)';cx.shadowColor='#95D600';cx.shadowBlur=10;cx.fill()}}requestAnimationFrame(loop)})();
})();
