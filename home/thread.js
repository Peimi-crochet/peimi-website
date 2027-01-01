(() => {
  'use strict';
  const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const motion=matchMedia('(prefers-reduced-motion:reduce)');
  let still=motion.matches, tour=false, last=0, clock=0, start=0, goal=0, length=0, intro=0;
  let paths=[], layer, width, height, small, margin, mainBall, stopY, turn=0, cursorX=0,cursorY=0;
  const ns='http://www.w3.org/2000/svg';
  document.body.insertAdjacentHTML('beforeend',`
    <div class="stitch" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg"></svg><canvas width="224" height="224"></canvas></div>
    <div class="tourbar" role="group" aria-label="Animation preview">
      <button id="replay" type="button">▶ Play tour</button>
      <button id="tour" type="button">Auto scroll</button>
      <button id="freeze" type="button">Pause motion</button>
    </div>`);
  $('.switcher').append($('.tourbar'));
  const svg=$('.stitch svg'),ball=$('.stitch canvas'),ctx=ball.getContext('2d');
  // Wind parallel strands in bands around a sphere. Project their front arcs on each frame.
  const tau=Math.PI*2, bands=[];
  for(let k=0;k<9;k++){
    const a=k*2.4,b=k*1.32+.15,band=[];
    for(let j=-4;j<=4;j++){
      const line=[], d=j*.075+.055*Math.sin(k*5), r=Math.sqrt(1-d*d);
      for(let i=0;i<=80;i++){
        let t=i*tau/80,x=r*Math.cos(t),y=d,z=r*Math.sin(t);
        let v=y*Math.cos(a)-z*Math.sin(a);
        line.push([x*Math.cos(b)-v*Math.sin(b),x*Math.sin(b)+v*Math.cos(b),z*Math.cos(a)+y*Math.sin(a)]);
      }
      band.push(line);
    }
    bands.push(band);
  }
  let oldAngle=-10;
  function paint(angle){
    if(Math.abs(angle-oldAngle)<.006)return;
    oldAngle=angle;
    ctx.clearRect(0,0,224,224);ctx.save();ctx.translate(112,112);
    ctx.rotate(.32*Math.sin(angle*.7));ctx.lineCap='round';
    ctx.beginPath();ctx.arc(0,0,98,0,tau);ctx.fillStyle='#bd500c';ctx.fill();
    const c=Math.cos(angle),s=Math.sin(angle);
    for(const band of bands){
      ctx.beginPath();
      for(const line of band){
        let pen=false;
        for(const [x,y,z] of line){
          if(z*c-x*s<-.025){pen=false;continue}
          const X=(x*c+z*s)*98,Y=y*98;
          if(pen)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);
          pen=true;
        }
      }
      for(const [w,color] of [[9,'#ab450c'],[7,'#ec7619'],[4,'#ff9a32'],[1.6,'#ffd385']]){
        ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke();
      }
    }
    ctx.globalCompositeOperation='source-atop';
    const light=ctx.createRadialGradient(-35,-45,10,-15,-16,120);
    light.addColorStop(0,'#fff6be52');light.addColorStop(.55,'#ffb04210');light.addColorStop(.88,'#9b2f0059');light.addColorStop(1,'#531900bb');
    ctx.fillStyle=light;ctx.fillRect(-112,-112,224,224);ctx.restore();
  }
  const rect=s=>{let r=$(s).getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height,b:r.bottom+scrollY}};
  function build(){
    width=document.documentElement.clientWidth;height=document.body.offsetHeight;small=width<=720;
    svg.setAttribute('viewBox','0 0 '+width+' '+height);
    svg.setAttribute('width',width);svg.setAttribute('height',height);
    svg.replaceChildren();paths=[];
    const hero=rect('#hero'),mark=rect('.mark'),actions=rect('.hero-inner .actions'),left=rect('#categories').x;
    margin=Math.max(6,left*.44);
    let X=mark.x+mark.w*.5,Y=hero.y-hero.y+mark.h*.5+mark.y-scrollY;
    // Header stays pinned, but the start of the thread belongs to the page.
    Y=hero.y*.55;
    const add=(d,x,y)=>{
      const group=document.createElementNS(ns,'g');
      const p=document.createElementNS(ns,'path');
      p.setAttribute('d','M'+X+' '+Y+' '+d);
      group.append(p,p.cloneNode(),p.cloneNode());svg.append(group);
      const size=p.getTotalLength();
      for(const el of group.children)el.style.strokeDasharray=size+' '+(size+1);
      paths.push({p,group,size,begin:length,y0:Y,y,progress:-1});
      length+=size;X=x;Y=y;
    };
    length=0;
    const mx=margin,hy=hero.y;
    const controls=rect('.switcher');
    const by=small?rect('.scene').y+48:Math.min(controls.y-12,actions.b+47);
    const bx=small?width*.16:Math.max(controls.x+controls.w+clamp(width*.065,58,105)*.55+9, width*.38,Math.min(width*.44,actions.x+actions.w-18));
    const entry=small?by-25:by-23;
    add('C '+X+' '+(hy+42)+' '+mx+' '+(hy-13)+' '+mx+' '+(hy+67)+' S '+(mx*.22)+' '+(entry-28)+' '+mx+' '+entry,mx,entry);
    if(small) add('Q 19 '+(by+8)+' '+bx+' '+by,bx,by);
    else{
      const dx=bx-mx;
      add('c '+[dx*.14,44,dx*.43,-36,dx*.57,1]+' c 37 29 46 -25 19 -18 c -35 12 -11 66 '+(dx*.43-19)+' 40',bx,by);
    }
    intro=length;mainBall=small?52:clamp(width*.065,58,105);
    const end=hero.b-7;
    add('C '+(bx-12)+' '+(small?by+47:end+10)+' '+(mx+38)+' '+(end+8)+' '+mx+' '+end,mx,end);
    function travel(y){
      if(y<=Y)return;
      const dy=y-Y;
      add('c '+[-mx*.85,dy*.33,mx*.76,dy*.68,0,dy],mx,y);
    }
    function motif(y,shape){
      const size=small?26:44;
      travel(y-size*.55);
      let d='Q '+mx+' '+y+' '+(mx+size*.5)+' '+y+' ';
      const center=mx+size, unit=size/60;
      const commands={
        heart:'M-30 0 C-55 -39 -11 -45 0 -19 C12 -45 54 -35 29 0 Q21 11 0 28 Q-19 13 -30 0',
        flower:'M-30 0 C-50 -20 -19 -37 -10 -13 C-22 -50 22 -50 10 -13 C29 -43 53 -1 17 -2 C53 5 24 43 8 13 C16 49 -27 39 -9 11 C-38 36 -51 -5 -16 -6 Q2 -7 3 1 Q-1 13 -9 1 Q-14 -11 -30 0',
        bunny:'M-30 0 Q-31 -11 -19 -16 C-53 -83 -5 -70 -6 -22 L5 -22 C5 -75 51 -81 19 -14 C60 29 -31 38 -30 0'
      };
      let n=0;
      d+=commands[shape].slice(6).replace(/-?[0-9]+/g,v=>(n++%2?y:center)+unit*Number(v));
      d+=' Q '+(mx-2)+' '+y+' '+mx+' '+(y+size*.62);
      add(d,mx,y+size*.62);
    }
    motif(rect('#season').y+28,'flower');
    motif(rect('#picks').y,'heart');
    motif(rect('#buyer-feedback').y+32,'flower');
    motif(rect('#custom').y-(small?19:34),'bunny');
    motif(rect('#process').y-(small?20:38),'flower');
    motif(rect('#insights').y+24,'heart');
    motif(rect('#contact').y-12,'flower');
    const btn=rect('#quoteForm .submit-btn'),form=rect('.form-wrap'),target=form.b+8;
    if(!small){
      const mid=form.x-22;
      travel(form.y-52);
      add('C '+mx+' '+(form.y-46)+' '+mid+' '+(form.y-86)+' '+mid+' '+(form.y+24),mid,form.y+24);
      add('C '+(mid-26)+' '+(Y+140)+' '+(mid+38)+' '+(target-110)+' '+mid+' '+(target-35),mid,target-35);
    }else travel(target-25);
    const finish=btn.x+btn.w*.5;
    add('C '+X+' '+(target+44)+' '+(finish-52)+' '+target+' '+finish+' '+target,finish,target);
    stopY=target;
    oldAngle=-10;
  }
  let running=0;
  function draw(time){
    if(!still && (document.hidden || document.querySelector('dialog[open]'))){
      frame=0;
      return;
    }
    if(!still && small && time-last<30){frame=requestAnimationFrame(draw);return}
    const dt=Math.min(50,time-last||16);last=time;
    if(!still)clock+=dt;
    if(tour){
      const old=scrollY;
      window.scrollTo({top:old+dt*(small?.095:.165),behavior:'instant'});
      if(scrollY>=document.documentElement.scrollHeight-innerHeight-2)stopTour();
    }
    const top=scrollY;
    const y=paths[1].y+top*(1+(innerHeight*.69-paths[1].y)/Math.max(1,innerHeight));
    let anchor=top>innerHeight?top+innerHeight*.69:y;
    if(top>stopY-innerHeight*.8)anchor=Math.max(anchor,stopY);
    goal=intro;
    for(const part of paths.slice(2)){
      const f=clamp((anchor-part.y0)/Math.max(1,part.y-part.y0));
      goal=part.begin+part.size*f;
      if(f<1)break;
    }
    if(still)running=length;
    else if(clock<1850&&!top)running=intro*(1-Math.pow(1-clamp(clock/1850),2));
    else running+=(goal-running)*(1-Math.exp(-dt/88));
    if(Math.abs(goal-running)<.2)running=goal;
    let current=paths[0];
    for(const part of paths){
      const f=clamp(running-part.begin,0,part.size);
      if(f>0)current=part;
      if(part.progress===f)continue;
      part.progress=f;
      part.group.style.visibility=f?'visible':'hidden';
      for(const p of part.group.children)p.style.strokeDashoffset=part.size-f;
    }
    const pos=current.p.getPointAtLength(current.progress);
    const scale=clamp(1-Math.abs(running-intro)/(small?70:240));
    const size=(small?12:23)+(mainBall-(small?12:23))*scale;
    ball.style.width=size+'px';
    ball.style.transform='translate3d('+(pos.x-size/2)+'px,'+(pos.y-size/2+Math.sin(clock*.002)*scale*5)+'px,0)';
    if(pos.y>top-80&&pos.y<top+innerHeight+80)paint(running/62+clock*.00034+turn);
    if(!still&&top<innerHeight){
      $('#heroimg').style.transform='scale('+(1.025+.064*clamp(top/innerHeight)+.005*Math.sin(clock*.001))+') translate3d('+cursorX*8+'px,'+(cursorY*5+Math.sin(clock*.0012)*3)+'px,0)';
    }
    frame=still?0:requestAnimationFrame(draw);
  }
  function resumeThread(){
    if(!frame&&!still&&!document.hidden&&!document.querySelector('dialog[open]'))frame=requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange',resumeThread);
  document.addEventListener('close',resumeThread,true);
  let replayFrame=0;
  function stopTour(){tour=false;$('#tour').textContent='Auto scroll';cancelAnimationFrame(replayFrame);replayFrame=0}
  let frame=0;
  let resumeReviews=false;
  let lastMotion;
  function sync(){
    document.documentElement.classList.toggle('quiet',still);
    $('#freeze').textContent=still?'Enable motion':'Pause motion';
    const pause=$('#pause-feedback');
    if(still&&pause.textContent.includes('Pause')){resumeReviews=true;pause.click()}
    if(!still&&resumeReviews){if(pause.textContent.includes('Play'))pause.click();resumeReviews=false}
    if(lastMotion!==!still){
      lastMotion=!still;
      window.dispatchEvent(new CustomEvent('motionchange',{detail:lastMotion}));
    }
    if(still){stopTour();$('#heroimg').style.transform='none'}
    cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);
  }
  $('#freeze').onclick=()=>{still=!still;sync()};
  $('#tour').onclick=()=>{
    if(tour)return stopTour();
    stopTour();
    if(still){still=false;sync()}
    if(scrollY>height-innerHeight-10)window.scrollTo({top:0,behavior:'instant'});
    tour=true;$('#tour').textContent='Stop scroll';
  };
  for(const ev of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(ev,e=>{if(!e.target.closest?.('.tourbar'))stopTour()},{passive:true});
  $('#hero').addEventListener('pointermove',e=>{
    cursorX=e.clientX/width-.5;cursorY=e.clientY/innerHeight-.5;
    turn=cursorX*2.5;
  });
  for(const card of all('.card .photo,.group')){
    card.addEventListener('pointermove',e=>{
      if(still||e.pointerType==='touch')return;
      const r=card.getBoundingClientRect();
      card.style.transform='perspective(700px) rotateY('+((e.clientX-r.x)/r.width-.5)*19+'deg) rotateX('+( .5-(e.clientY-r.y)/r.height)*17+'deg) translateZ(12px)';
    });
    card.onpointerleave=()=>card.style.transform='';
  }
  const groups=['.groups','#rail','.bespoke','.story .shell','.fieldwork','#insights-library','.contact-grid'].map(s=>$(s)).filter(Boolean);
  const children=g=>[...g.children].filter(el=>el.matches('.category-tile,.card,.text,.fieldwork>div,.guide-links,.contact-grid>div'));
  function reveal(){
    for(const g of groups){
      for(const el of children(g)){
        const top=el.getBoundingClientRect().top;
        if(top>innerHeight+130)el.classList.remove('arrived');
        else if(top<innerHeight*.87||scrollY+innerHeight>=document.documentElement.scrollHeight-4)el.classList.add('arrived');
      }
    }
  }
  for(const g of groups)children(g).forEach((el,i)=>{
    const rank=g.matches('.groups')&&innerWidth<=720?i%2:i%6;
    el.style.setProperty('--delay',Math.min(rank,3)*115+'ms');el.classList.add('entering');
  });
  window.addEventListener('scroll',reveal,{passive:true});
  window.addEventListener('resize',reveal);
  reveal();
  $('#replay').onclick=()=>{
    stopTour();
    if(still){still=false;sync()}
    $('#replay').textContent='↻ Replay';
    window.scrollTo({top:0,behavior:'instant'});
    for(const g of groups)children(g).forEach(el=>el.classList.remove('arrived'));
    const first=rect('#season').y-85,second=rect('#categories').y-85;
    const t0=performance.now();
    function play(now){
      const elapsed=now-t0;
      const ease=t=>.5-.5*Math.cos(Math.PI*clamp(t));
      const y=first*ease((elapsed-480)/1480)+(second-first)*ease((elapsed-3950)/1520);
      window.scrollTo({top:y,behavior:'instant'});
      reveal();
      if(elapsed<6100)replayFrame=requestAnimationFrame(play);
    }
    replayFrame=requestAnimationFrame(play);
  };
  motion.addEventListener("change",()=>{still=motion.matches; sync()});
  build();sync();

  let handle;
  new ResizeObserver(()=>{clearTimeout(handle);handle=setTimeout(()=>{build();if(still)sync()},90)}).observe(document.body);
})();
