(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const preview = window.localPreview = !!window.offlineMedia || location.protocol!=='https:' || !['peimicrochet.com','www.peimicrochet.com'].includes(location.hostname);
  const asset=window.studioMedia=source=>window.offlineMedia?.[source]||source;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let moving=!reduced.matches;
  const shelf=$('#groups');
  const previous=$('#groupPrev'),next=$('#groupNext');
  function checkBounds(){
    previous.disabled=shelf.scrollLeft<3;
    next.disabled=shelf.scrollWidth-shelf.scrollLeft-shelf.clientWidth<3;
  }
  function move(step){
    const w=shelf.children[1].offsetLeft-shelf.children[0].offsetLeft;
    const n=Math.max(1, Math.round(shelf.clientWidth/w));
    shelf.scrollBy({left:step*n*w,behavior:moving?'smooth':'instant'});
  }
  previous.onclick=()=>move(-1);next.onclick=()=>move(1);
  shelf.addEventListener('scroll',checkBounds,{passive:true});
  new ResizeObserver(checkBounds).observe(shelf);
  checkBounds();

  let day=0;
  // Prepare both flower pairs when the seasonal section is near the buyer.
  const seasonPhotos=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return;
    seasonPhotos.disconnect();
    all('#season .pair img').forEach(img=>{img.loading='eager'});
  },{rootMargin:'400px 0px'});
  seasonPhotos.observe($('#season'));
  const holidays=['Valentine’s Day','Mother’s Day'];
  const copy=['Pair deep red blooms with pink lilies. Choose your wrap and add a branded gift card for your stores.','Combine pink and lilac bouquets for Mother’s Day. Share your warehouse date so we can plan samples, wrapping and freight.'];
  all('[data-day]').forEach(button=>button.onclick=()=>{
    day=Number(button.dataset.day);
    all('[data-day]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    $('#seasonText').textContent=copy[day];
    $('#occasion0').hidden=!!day;$('#occasion1').hidden=!day;
  });
  let lastPlan='';
  $('#plan').onclick=()=>{
    const message=$('#quote-message');
    const plan='Please check sample and delivery dates for '+holidays[day]+' 2027 crochet bouquets.';
    if(lastPlan&&message.value.includes(lastPlan))message.value=message.value.replace(lastPlan,plan);
    else if(!message.value.includes(plan))message.value=[plan,message.value].filter(Boolean).join('\n');
    lastPlan=plan;
    const category=$('#productCategory');
    if(!$('#pm-list-details')&&!category.value){
      category.value='Flower Bouquets';category.dispatchEvent(new Event('change'));
    }
    if(Number($('#count').textContent)&&!$('#pm-list-details')){
      $('.tools [data-list]').click();
    }else{
      $('#contact').scrollIntoView({behavior:moving?'smooth':'instant'});
      $('#quote-delivery-window').focus({preventScroll:true});
    }
  };

  const films=[['flowers',2,'Flower bouquets','Crochet flowers and bouquet wrapping'],['thread',3,'Crochet bags','Yarn and crochet bag details'],['charms',0,'Bag charms','Handmade crochet bag charms']];
  const reel=$('#reel'),play=$('#filmPlay'),craft=$('#craftVideo');
  let active=0,isVisible=false,autoplay=moving&&!navigator.connection?.saveData;
  function playback(){
    play.setAttribute('aria-label',autoplay?'Pause films':'Play films');
    play.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true">'+(autoplay?'<path stroke-width="3" d="M6 4v12M14 4v12"/>':'<path fill="currentColor" d="M5 3 17 10 5 17Z"/>')+'</svg>';
  }
  function sync(){
    if(!isVisible||document.hidden||!autoplay||$('dialog[open],#discountModal.show')){reel.pause();return}
    if(!reel.getAttribute('src'))reel.src=asset('home/'+films[active][0]+'.mp4');
    reel.play().catch(e=>{if(e.name!=='AbortError'){autoplay=false;playback()}});
  }
  function change(n){
    active=(n+films.length)%films.length;
    const [file,group,title,desc]=films[active];
    reel.poster=asset('home/'+file+'.jpg');
    reel.src=asset('home/'+file+'.mp4');reel.setAttribute('aria-label',desc);
    $('#filmNo').textContent='0'+(active+1)+' / 03';
    $('#filmName').textContent=title;
    $('.film-name').dataset.open='group-'+group;
    $('.film-bar').style.transform='scaleX(0)';
    reel.load();sync();
  }
  reel.ontimeupdate=()=>$('.film-bar').style.transform='scaleX('+(reel.currentTime/reel.duration||0)+')';
  reel.onended=()=>{if(autoplay)change(active+1)};
  $('#filmNext').onclick=()=>change(active+1);
  $('#filmPrev').onclick=()=>change(active-1);
  play.onclick=()=>{autoplay=!autoplay;playback();sync()};
  playback();
  new IntersectionObserver(([e])=>{isVisible=e.isIntersecting;sync()},{threshold:.16}).observe(reel);
  new IntersectionObserver(([e])=>{
    if(e.isIntersecting||craft.paused)return;
    const rect=craft.getBoundingClientRect();
    if(rect.bottom<=0||rect.top>=innerHeight)craft.pause();
  }).observe(craft);
  document.addEventListener('visibilitychange',sync);
  all('dialog').forEach(el=>new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:['open']}));
  window.addEventListener('motionchange',e=>{
    moving=e.detail;autoplay=moving&&!navigator.connection?.saveData;
    if(!moving)craft.pause();
    playback();sync();
  });

  if(!preview)return;
  const form=$('#quoteForm');
  const status=$('#formStatus');
  $('button[type="submit"].submit-btn').textContent='Preview inquiry →';
  status.textContent='Local preview · No message will be sent.';
  const box=document.createElement('div');box.className='draft-box';box.hidden=true;
  box.innerHTML='<label for="draft">Inquiry draft</label><textarea id="draft" rows="9" readonly></textarea><button type="button" class="link">Copy inquiry</button>';
  status.after(box);
  for(const event of ['input','change','peimi:apply-styles'])form.addEventListener(event,()=>{box.hidden=true});
  const draft=$('#draft');
  window.previewQuote=()=>{
    const data=new FormData(form);
    const values=['Hello PEIMI,','Please send a wholesale quote for '+data.get('product')+'.',data.get('requested_product'),data.get('selected_styles'),data.get('quantity'),'Destination: '+data.get('country'),data.get('delivery_window')?'Target delivery: '+data.get('delivery_window'):'',data.get('message'),'Please confirm sample costs, production time and freight.',[data.get('name'),data.get('company'),data.get('email'),data.get('whatsapp')].filter(Boolean).join(' · ')];
    draft.value=values.filter(Boolean).join('\n');
    status.textContent='Draft prepared locally. Nothing was sent.';
    box.hidden=false;box.scrollIntoView({block:'center'});
  };
  box.querySelector('button').onclick=async()=>{
    try{await navigator.clipboard.writeText(draft.value);status.textContent='Copied. Nothing was sent.'}
    catch{draft.select();status.textContent='Select and copy your draft.'}
  };
  $('#discountForm').addEventListener('submit',e=>{
    e.preventDefault();e.stopImmediatePropagation();
    $('#discountStatus').textContent='Preview only. No email has been sent.';
  },true);
})();
