(() => {
  const section = document.querySelector('#view-knots-systems');
  const canvas = section.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const toggle = section.querySelector('.ks-art button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches, visible = false, frame, time = 0, last = 0;
  let tilt = 0, pitch = 0, aimX = 0, aimY = 0;
  const {PI, sin, cos} = Math;
  const segments = 360;
  const curve = Array.from({length:segments}, (_, i) => {
    const t = i * 2 * PI / segments;
    return [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -sin(3*t)];
  });
  // Project a trefoil, then weave parallel copper strands along its normals.
  function paint() {
    const w = canvas.width, h = canvas.height;
    const scale = Math.min(w/7.5,h/7.35);
    const a = .18+.12*sin(time*.33)+tilt, b = -.18+.18*sin(time*.42)+pitch;
    const c = -.22+.15*cos(time*.31);
    ctx.setTransform(scale,0,0,scale,w/2,h*.536);
    ctx.clearRect(-w/scale,-h/scale,2*w/scale,2*h/scale);
    const points = curve.map(([x,y,z]) => {
      const u = x*cos(a)-z*sin(a), v = x*sin(a)+z*cos(a);
      const r = y*cos(b)-v*sin(b);
      return {x:u*cos(c)-r*sin(c),y:u*sin(c)+r*cos(c),z:y*sin(b)+v*cos(b)};
    });
    points.forEach((p,i) => {
      const next=points[(i+1)%segments], prev=points[(i+segments-1)%segments];
      const dx=next.x-prev.x, dy=next.y-prev.y, len=Math.hypot(dx,dy);
      p.nx=-dy/len; p.ny=dx/len;
      p.width=.51+.095*p.z+.045*cos(i*PI/60+time*.5);
    });
    // Paint short sections back to front so each crossing has a clean edge.
    const arcs=[];
    for(let i=0;i<segments;i+=10) arcs.push({i,mid:points[i+5]});
    arcs.sort((a,b)=>a.mid.z-b.mid.z);
    function edge(i,d,reverse){
      for(let j=0;j<=10;j++){
        const p=points[(i+(reverse?10-j:j))%segments];
        ctx.lineTo(p.x+p.nx*p.width*d,p.y+p.ny*p.width*d);
      }
    }
    for(const {i,mid} of arcs){
      ctx.beginPath();edge(i,-1,false);edge(i,1,true);ctx.closePath();
      ctx.fillStyle=ctx.strokeStyle='#15100e';ctx.lineWidth=.014;ctx.fill();ctx.stroke();
      const start=points[i], end=points[(i+10)%segments];
      function shade(p,t,angle,d){
        const light=.36+.28*p.z+.18*p.ny;
        const highlight=Math.pow(Math.max(0,cos(angle+.6*p.nx+.32*sin(time*.6+t*PI/60))),6);
        const l=Math.max(.06,Math.min(1,.19+light*.54+highlight*.48+.22*d));
        return 'rgb('+Math.round(255*l)+','+Math.round(205*l*l+19*l)+','+Math.round(182*l*l)+')';
      }
      for(let k=0;k<=32;k++){
        const angle=(k/32-.5)*2.8, d=sin(angle);
        const thread=ctx.createLinearGradient(start.x+start.nx*start.width*d,start.y+start.ny*start.width*d,end.x+end.nx*end.width*d,end.y+end.ny*end.width*d);
        thread.addColorStop(0,shade(start,i,angle,d));
        thread.addColorStop(1,shade(end,i+10,angle,d));
        ctx.strokeStyle=thread;
        ctx.lineWidth=.018;ctx.lineCap='round';
        ctx.beginPath();edge(i,d,false);ctx.stroke();
      }
    }
  }
  function tick(now){
    if(now-last>32){
      time+=Math.min(.06,(now-last)/1000);last=now;
      tilt+=(aimX-tilt)*.08;pitch+=(aimY-pitch)*.08;paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    toggle.classList.toggle('paused',paused);
    toggle.setAttribute('aria-label',paused?'Play knot animation':'Pause knot animation');
    if(!visible || document.hidden)return;
    const ratio=Math.min(2,window.devicePixelRatio||1);
    canvas.width=Math.round(canvas.clientWidth*ratio);
    canvas.height=Math.round(canvas.clientHeight*ratio);
    paint();
    if(!paused){last=performance.now();frame=requestAnimationFrame(tick)}
  }
  toggle.addEventListener('click',()=>{paused=!paused;sync()});
  motion.addEventListener('change',()=>{paused=motion.matches;sync()});
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    aimX=(e.offsetX/canvas.clientWidth-.5)*.6;
    aimY=(e.offsetY/canvas.clientHeight-.5)*.55;
  });
  canvas.addEventListener('pointerleave',()=>{aimX=aimY=0});
  document.addEventListener('visibilitychange',sync);
  new ResizeObserver(sync).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  const reveal = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      if(!motion.matches)entry.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:750,easing:'cubic-bezier(.2,.7,.2,1)'});
      reveal.unobserve(entry.target);
    }
  });
  section.querySelectorAll('.ks-stats,.ks-program,.ks-people,.ks-close').forEach(el=>reveal.observe(el));
})();
