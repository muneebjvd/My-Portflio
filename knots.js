(() => {
  const section = document.querySelector('#view-knots-systems');
  const canvas = section.querySelector('canvas');
// Build the trefoil once. Each pointer update changes only the rotation uniforms.
function copperMesh(gl) {
  const vs = `#version 300 es
    in vec3 position;
    in vec3 normal;
    in float strand;
    uniform vec2 scale;
    uniform vec2 turn;
    out vec3 n;
    out float line;
    vec3 rotate(vec3 p) {
      vec2 c=cos(turn), s=sin(turn);
      p.xz=mat2(c.x,s.x,-s.x,c.x)*p.xz;
      p.yz=mat2(c.y,s.y,-s.y,c.y)*p.yz;
      p.xy=mat2(.986,-.167,.167,.986)*p.xy;
      return p;
    }
    void main(){
      vec3 p=rotate(position);
      n=rotate(normal);
      line=strand;
      gl_Position=vec4(p.xy*scale+vec2(0.,-.065),-p.z*.24,1.);
    }`;
  const fs = `#version 300 es
    precision highp float;
    in vec3 n;
    in float line;
    out vec4 color;
    void main(){
      vec3 N=normalize(n);
      float width=max(fwidth(line),.001);
      float coverage=1.-smoothstep(.13,.48,abs(fract(line)-.5));
      float wire=mix(coverage,.52,smoothstep(.32,.95,width));
      float light=clamp(dot(N,vec3(-.42,-.49,.76)),0.,1.);
      float shine=pow(max(0.,dot(N,normalize(vec3(-.28,-.38,1.)))),10.);
      float edge=pow(max(0.,dot(N,normalize(vec3(.8,.45,.32)))),6.);
      float depth=smoothstep(.26,.72,gl_FragCoord.z);
      vec3 metal=mix(vec3(.34,.075,.025),vec3(1.,.65,.39),light);
      metal+=vec3(.45,.35,.48)*shine+vec3(.62,.34,.21)*edge;
      metal*=1.04-.67*depth;
      color=vec4(mix(vec3(.048,.021,.016),metal,wire),1.);
    }`;
  const program=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const vertices=[],indices=[],steps=216,sides=32;
  const {sin,cos,PI,hypot}=Math;
  for(let i=0;i<=steps;i++){
    const t=2*PI*i/steps;
    const x=sin(t)+2*sin(2*t), y=cos(t)-2*cos(2*t), z=-sin(3*t);
    const dx=cos(t)+4*cos(2*t),dy=-sin(t)+4*sin(2*t),dz=-3*cos(3*t);
    const l=hypot(dx,dy),len=hypot(l,dz);
    const radius=.51+.068*z;
    for(let j=0;j<=sides;j++){
      const a=2*PI*j/sides;
      const nx=(-dy*cos(a)-dx*dz/len*sin(a))/l;
      const ny=(dx*cos(a)-dy*dz/len*sin(a))/l;
      const nz=l/len*sin(a);
      vertices.push(x+radius*nx,y+radius*ny,z+radius*nz,nx,ny,nz,68*j/sides);
      if(i<steps&&j<sides){
        const p=i*(sides+1)+j,q=p+sides+1;
        indices.push(p,q,p+1,q,q+1,p+1);
      }
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  for(const [name,size,offset] of [['position',3,0],['normal',3,12],['strand',1,24]]){
    const attr=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr,size,gl.FLOAT,false,28,offset);
  }
  const scale=gl.getUniformLocation(program,'scale'),turn=gl.getUniformLocation(program,'turn');
  gl.enable(gl.DEPTH_TEST);
  return (x,y)=>{
    const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
    const k=Math.min(w,h)/3.76;
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(scale,k/w,-k/h);
    gl.uniform2f(turn,x+.16,y-.18);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
  };
}

function fallback(canvas){
  const ctx=canvas.getContext('2d');
  const {PI,sin,cos}=Math;
  const time=0,tilt=0,pitch=0;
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

  let size='';
  return (x,y)=>{
    const key=canvas.width+'x'+canvas.height;
    if(key!==size){paint();size=key}
    canvas.style.transform='perspective(950px) rotateY('+(.4*sin(x))+'rad) rotateX('+(-.42*sin(y))+'rad) rotate('+(.24*x)+'rad)';
  };
}
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let gl,draw,frame=0,visible=false,previous=0,drag=null;
  let x=0,y=0,goalX=0,goalY=0,baseX=0,baseY=0;
  let rect,dirty=true,quality=1,slow=0;

  function render(now){
    frame=0;
    if(!visible||document.hidden)return;
    if(!draw){
      gl=canvas.getContext('webgl2',{antialias:false,alpha:true,powerPreference:'low-power'});
      if(gl)draw=copperMesh(gl);
      else draw=fallback(canvas);
    }
    const dt=previous?now-previous:16;
    previous=now;
    // Lower the pixel budget on sustained slow frames, never on idle gaps.
    if(gl && dt>26 && dt<110 && quality>.65){
      if(++slow>=7){quality*=.8;dirty=true;slow=0}
    }else slow=0;
    if(dirty){
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      const ratio=Math.min(devicePixelRatio,1.75,1000/Math.max(w,h))*quality;
      if(canvas.width!==Math.round(w*ratio))canvas.width=Math.round(w*ratio);
      if(canvas.height!==Math.round(h*ratio))canvas.height=Math.round(h*ratio);
      dirty=false;
    }
    const ease=motion.matches?1:1-Math.exp(-Math.min(dt,60)/(drag?30:62));
    x+=(goalX-x)*ease;y+=(goalY-y)*ease;
    const done=Math.abs(goalX-x)+Math.abs(goalY-y)<.00075;
    if(done){x=goalX;y=goalY;previous=0}
    draw(x,y);
    if(!done)request();
  }
  function request(){
    if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(render);
  }
  function reset(){
    goalX=baseX=0;goalY=baseY=0;request();
  }
  function hover(e){
    if(motion.matches||e.pointerType!=='mouse')return;
    if(!rect)rect=canvas.getBoundingClientRect();
    goalX=baseX+((e.clientX-rect.left)/rect.width-.5)*1.32;
    goalY=baseY+((e.clientY-rect.top)/rect.height-.5)*1.14;
    request();
  }
  canvas.addEventListener('pointerenter',e=>{rect=canvas.getBoundingClientRect();if(!drag)hover(e)});
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    rect=canvas.getBoundingClientRect();
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,left:e.clientX,top:e.clientY,x,y};
    canvas.classList.add('held');
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag){hover(e);return}
    if(e.pointerId!==drag.id)return;
    goalX=drag.x+(e.clientX-drag.left)*5/rect.width;
    goalY=drag.y+(e.clientY-drag.top)*4/rect.height;
    request();
  });
  canvas.addEventListener('lostpointercapture',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    drag=null;canvas.classList.remove('held');
    baseX=goalX;baseY=goalY;
    if(!motion.matches&&e.pointerType==='mouse'&&canvas.matches(':hover')){
      baseX-=((e.clientX-rect.left)/rect.width-.5)*1.32;
      baseY-=((e.clientY-rect.top)/rect.height-.5)*1.14;
    }
  });
  canvas.addEventListener('pointerleave',()=>{if(!drag&&!motion.matches){goalX=baseX;goalY=baseY;request()}});
  canvas.addEventListener('dblclick',reset);
  window.addEventListener('scroll',()=>{if(!drag)rect=null},{passive:true});
  canvas.addEventListener('keydown',e=>{
    const keys={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]};
    if(e.key==='Home'||e.key==='Enter'){e.preventDefault();reset();return}
    if(!keys[e.key])return;
    e.preventDefault();baseX=goalX+=keys[e.key][0];baseY=goalY+=keys[e.key][1];request();
  });
  canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
  canvas.addEventListener('webglcontextrestored',()=>{draw=null;dirty=true;request()});
  document.addEventListener('visibilitychange',request);
  motion.addEventListener('change',reset);
  new ResizeObserver(()=>{dirty=true;rect=canvas.getBoundingClientRect();request()}).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(canvas);


  const reveal = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      if(!motion.matches)entry.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:750,easing:'cubic-bezier(.2,.7,.2,1)'});
      reveal.unobserve(entry.target);
    }
  });
  section.querySelectorAll('.ks-stats,.ks-program,.ks-people,.ks-close').forEach(el=>reveal.observe(el));
})();
