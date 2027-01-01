(() => {
'use strict';
const $=s=>document.querySelector(s);
const ico=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const categories=[["Keychains & Charms"], ["Crochet Dolls"], ["Flower Bouquets"], ["Crochet Bags"], ["Home Decor"], ["Comfort Gifts"], ["Baby & Nursery"], ["Micro Crochet Jewelry"], ["Pet Accessories"], ["Car Hangers"], ["Christmas"]];
const items=window.peimiStyles=[
  {
    "id": "woodland",
    "group": 1,
    "name": "Woodland Animal Trio",
    "desc": "Fox, bear and bunny designs for a coordinated gift collection. Ask about individual styles or boxed sets.",
    "image": "home/woodland.webp",
    "category": "Crochet Dolls / Amigurumi",
    "url": "/dolls.html",
    "detail": false
  },
  {
    "id": "cherries",
    "group": 0,
    "name": "Cherry Bag Charm",
    "desc": "A cherry pair with a green stem. Ask about hardware finishes and branded backing cards.",
    "image": "home/cherries.webp",
    "category": "Custom Mini Keychains & Charms / Gifts",
    "url": "/crochet-keychains.html",
    "detail": false
  },
  {
    "id": "bouquet_05_scene",
    "group": 2,
    "name": "Pink Lily Bouquet",
    "desc": "Pink blooms in a blush wrap. Specify the number of stems and preferred wrapping colors.",
    "image": "home/bouquet_05_scene.webp",
    "category": "Flower Bouquets",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "bag_5_model",
    "group": 3,
    "name": "Garden Square Tote",
    "desc": "A floral square tote with a patterned strap. Ask about a custom color mix and strap length.",
    "image": "home/bag_5_model.webp",
    "category": "Crochet Bags",
    "url": "/bags.html",
    "detail": false
  },
  {
    "id": "coasters",
    "group": 4,
    "name": "Scalloped Table Set",
    "desc": "Coordinate coasters and placemats. Include the diameter and number of pieces per set in your request.",
    "image": "home/coasters.webp",
    "category": "Crochet Home Decor",
    "url": "/crochet-home-decor.html",
    "detail": false
  },
  {
    "id": "frog",
    "group": 0,
    "name": "Little Frog Keychain",
    "desc": "A green frog charm with a loop for keys or a bag. Ask about a matching hangtag.",
    "image": "home/frog.webp",
    "category": "Custom Mini Keychains & Charms / Gifts",
    "url": "/crochet-keychains.html",
    "detail": false
  },
  {
    "id": "bouquet_02_scene",
    "group": 2,
    "name": "Sunflower Bouquet",
    "desc": "Yellow blooms in a tied crochet wrap. Tell us the stem count and preferred gift packaging.",
    "image": "home/bouquet_02_scene.webp",
    "category": "Flower Bouquets",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "bag_4_model",
    "group": 3,
    "name": "Daisy Market Tote",
    "desc": "An openwork shopper with daisy accents. Ask about colorways, bag size and label placement.",
    "image": "home/bag_4_model.webp",
    "category": "Crochet Bags",
    "url": "/bags.html",
    "detail": false
  },
  {
    "id": "bunny-rattle-scene",
    "group": 6,
    "name": "Bunny Ring Rattle",
    "desc": "Crochet bunny with a ring base. Specify your destination market to discuss applicable testing and labeling.",
    "image": "home/bunny-rattle-scene.webp",
    "category": "Crochet Baby & Nursery Gifts",
    "url": "/crochet-baby-gifts.html",
    "detail": false
  },
  {
    "id": "nursery-mobile-scene",
    "group": 6,
    "name": "Moon & Stars Mobile",
    "desc": "Hanging nursery decor with a moon, cloud and star. Ask about color themes and display dimensions.",
    "image": "home/nursery-mobile-scene.webp",
    "category": "Crochet Baby & Nursery Gifts",
    "url": "/crochet-baby-gifts.html",
    "detail": false
  },
  {
    "id": "baby-booties-scene",
    "group": 6,
    "name": "Rosebud Booties",
    "desc": "A two-tone pair with crocheted bows. Tell us the size range and packaging you need.",
    "image": "home/baby-booties-scene.webp",
    "category": "Crochet Baby & Nursery Gifts",
    "url": "/crochet-baby-gifts.html",
    "detail": false
  },
  {
    "id": "lion-lovey-scene",
    "group": 6,
    "name": "Little Lion Lovey",
    "desc": "A lion with a textured crochet blanket. Tell us your target market and product requirements.",
    "image": "home/lion-lovey-scene.webp",
    "category": "Crochet Baby & Nursery Gifts",
    "url": "/crochet-baby-gifts.html",
    "detail": false
  },
  {
    "id": "rainbow-wall-hanging-scene",
    "group": 4,
    "name": "Fringed Rainbow",
    "desc": "A tiered rainbow for a nursery wall. Request colors to match a coordinated gift line.",
    "image": "home/rainbow-wall-hanging-scene.webp",
    "category": "Crochet Home Decor",
    "url": "/crochet-home-decor.html",
    "detail": false
  },
  {
    "id": "wall-hanging-cushion",
    "group": 4,
    "name": "Botanical Home Set",
    "desc": "Floral wall art and a coordinating cushion design. Specify the pieces and sizes you need.",
    "image": "home/wall-hanging-cushion.webp",
    "category": "Crochet Home Decor",
    "url": "/crochet-home-decor.html",
    "detail": false
  },
  {
    "id": "storage-baskets",
    "group": 4,
    "name": "Nesting Baskets",
    "desc": "Round storage baskets with loop handles. Ask about sizes and color options for a set.",
    "image": "home/storage-baskets.webp",
    "category": "Crochet Home Decor",
    "url": "/crochet-home-decor.html",
    "detail": false
  },
  {
    "id": "whale",
    "group": 0,
    "name": "Blue Whale Charm",
    "desc": "A sea-inspired keyring. Combine it with other animal designs in a mixed-order inquiry.",
    "image": "home/whale.webp",
    "category": "Custom Mini Keychains & Charms / Gifts",
    "url": "/crochet-keychains.html",
    "detail": false
  },
  {
    "id": "strawberry-cow",
    "group": 0,
    "name": "Strawberry Cow Charm",
    "desc": "A miniature cow with strawberry details. Request a custom backing card for store display.",
    "image": "home/strawberry-cow.webp",
    "category": "Custom Mini Keychains & Charms / Gifts",
    "url": "/crochet-keychains.html",
    "detail": false
  },
  {
    "id": "daisy",
    "group": 0,
    "name": "Smiling Daisy Charm",
    "desc": "A cheerful floral keyring. Tell us your preferred petal colors and hardware.",
    "image": "home/daisy.webp",
    "category": "Custom Mini Keychains & Charms / Gifts",
    "url": "/crochet-keychains.html",
    "detail": false
  },
  {
    "id": "bag_1_model",
    "group": 3,
    "name": "Tassel Shoulder Bag",
    "desc": "A deep red openwork design. Ask about tassels, bag depth and strap drop.",
    "image": "home/bag_1_model.webp",
    "category": "Crochet Bags",
    "url": "/bags.html",
    "detail": false
  },
  {
    "id": "bag_2_model",
    "group": 3,
    "name": "Colorblock Crossbody",
    "desc": "A colorful flap bag with a chain strap. Ask about coordinated colors, closure and lining options.",
    "image": "home/bag_2_model.webp",
    "category": "Crochet Bags",
    "url": "/bags.html",
    "detail": false
  },
  {
    "id": "bouquet_03_scene",
    "group": 2,
    "name": "Peach Garden Bouquet",
    "desc": "Compact mixed flowers in a peach wrap. Specify quantities by color and bouquet size.",
    "image": "home/bouquet_03_scene.webp",
    "category": "Flower Bouquets",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "bouquet_01_scene",
    "group": 2,
    "name": "Sunflowers & Roses",
    "desc": "A mixed bouquet in warm tones. Tell us which flowers to feature in your assortment.",
    "image": "home/bouquet_01_scene.webp",
    "category": "Flower Bouquets",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "bunny.jpg",
    "group": 1,
    "name": "Classic Crochet Bunny",
    "desc": "A collection of slim bunny dolls. Request your preferred body color and ear details.",
    "image": "home/bunny.jpg",
    "category": "Crochet Dolls / Amigurumi",
    "url": "/dolls/classic-crochet-bunny.html",
    "detail": true
  },
  {
    "id": "turtle.jpg",
    "group": 5,
    "name": "Emotional Support Turtle",
    "desc": "A small green turtle holding a card. Ask about custom messages for your gift range.",
    "image": "home/turtle.jpg",
    "category": "Emotional Support Crochet Gifts",
    "url": "/emotional-support/crochet-turtle.html",
    "detail": true
  },
  {
    "id": "dolls.jpg",
    "group": 1,
    "name": "Character Dolls",
    "desc": "Crochet figures in colorful outfits. Share a front and side view for a custom project.",
    "image": "home/dolls.jpg",
    "category": "Crochet Dolls / Amigurumi",
    "url": "/dolls.html",
    "detail": false
  },
  {
    "id": "style-0-2",
    "name": "Lilac bouquet",
    "group": 2,
    "category": "Flower Bouquets",
    "desc": "Choose the stem count, wrapping paper and ribbon. Tell us if you need a gift card with your store logo.",
    "image": "assets/bouquets/scene/bouquet_07_scene.webp",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "style-0-3",
    "name": "Velvet red",
    "group": 2,
    "category": "Flower Bouquets",
    "desc": "Choose the stem count, wrapping paper and ribbon. Tell us if you need a gift card with your store logo.",
    "image": "assets/bouquets/scene/bouquet_17_scene.webp",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "style-0-5",
    "name": "Blush garden",
    "group": 2,
    "category": "Flower Bouquets",
    "desc": "Choose the stem count, wrapping paper and ribbon. Tell us if you need a gift card with your store logo.",
    "image": "assets/bouquets/scene/bouquet_12_scene.webp",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "style-0-6",
    "name": "Lilac blooms",
    "group": 2,
    "category": "Flower Bouquets",
    "desc": "Choose the stem count, wrapping paper and ribbon. Tell us if you need a gift card with your store logo.",
    "image": "assets/bouquets/scene/bouquet_19_scene.webp",
    "url": "/bouquets.html",
    "detail": false
  },
  {
    "id": "mixed-flower-bouquet",
    "name": "Mixed Crochet Flower Bouquet",
    "group": 2,
    "category": "Flower Bouquets",
    "desc": "Choose the stem count, wrapping paper and ribbon. Tell us if you need a gift card with your store logo.",
    "image": "assets/bouquet-new/product_16.jpg",
    "url": "/bouquets/mixed-flower.html",
    "detail": true
  },
  {
    "id": "style-1-0",
    "name": "Natural openwork bag",
    "group": 3,
    "category": "Crochet Bags",
    "desc": "Specify the finished width, strap length and lining. We can review yarn and label placement during sampling.",
    "image": "assets/bags/model/bag_14_model.webp",
    "url": "/bags.html",
    "detail": false
  },
  {
    "id": "style-1-1",
    "name": "Granny square shopper",
    "group": 3,
    "category": "Crochet Bags",
    "desc": "Specify the finished width, strap length and lining. We can review yarn and label placement during sampling.",
    "image": "assets/bags/model/bag_10_model.webp",
    "url": "/bags.html",
    "detail": false
  },
  {
    "id": "style-1-2",
    "name": "Olive mini tote",
    "group": 3,
    "category": "Crochet Bags",
    "desc": "Specify the finished width, strap length and lining. We can review yarn and label placement during sampling.",
    "image": "assets/bags/model/bag_16_model.webp",
    "url": "/bags.html",
    "detail": false
  },
  {
    "id": "style-3-2",
    "name": "Mini animals",
    "group": 1,
    "category": "Crochet Dolls / Amigurumi",
    "desc": "Share the finished height and intended retail market. We can review the yarn, details and packaging with you.",
    "image": "assets/dolls/scene/doll_09_scene.webp",
    "url": "/dolls.html",
    "detail": false
  },
  {
    "id": "style-4-1",
    "name": "Positive owl",
    "group": 5,
    "category": "Emotional Support Crochet Gifts",
    "desc": "Choose a card message for your audience and tell us about your counter display.",
    "image": "assets/emotional-support/scene/accessory_12_scene.webp",
    "url": "/accessories.html",
    "detail": false
  },
  {
    "id": "style-4-2",
    "name": "Pocket duck",
    "group": 5,
    "category": "Emotional Support Crochet Gifts",
    "desc": "Choose a card message for your audience and tell us about your counter display.",
    "image": "assets/emotional-support/scene/accessory_09_scene.webp",
    "url": "/accessories.html",
    "detail": false
  },
  {
    "id": "style-5-0",
    "name": "Sunflower drops",
    "group": 7,
    "category": "Micro Crochet Jewelry & Accessories",
    "desc": "Include the preferred drop length, hardware finish and backing card in your sample request.",
    "image": "assets/micro-accessories/scene/micro_02_scene.webp",
    "url": "/micro-accessories.html",
    "detail": false
  },
  {
    "id": "style-5-1",
    "name": "Lilac flower earrings",
    "group": 7,
    "category": "Micro Crochet Jewelry & Accessories",
    "desc": "Include the preferred drop length, hardware finish and backing card in your sample request.",
    "image": "assets/micro-accessories/scene/micro_03_scene.webp",
    "url": "/micro-accessories.html",
    "detail": false
  },
  {
    "id": "style-5-2",
    "name": "Yellow daisy earrings",
    "group": 7,
    "category": "Micro Crochet Jewelry & Accessories",
    "desc": "Include the preferred drop length, hardware finish and backing card in your sample request.",
    "image": "assets/micro-accessories/scene/micro_06_scene.webp",
    "url": "/micro-accessories.html",
    "detail": false
  },
  {
    "id": "style-8-0",
    "name": "Bunny ear hat",
    "group": 8,
    "category": "Crochet Pet Accessories",
    "desc": "Share the size range and fit measurements for your collection.",
    "image": "assets/pet-accessories/pet-scene-bunny-ear-dog-hat.webp",
    "url": "/crochet-pet-accessories.html",
    "detail": false
  },
  {
    "id": "style-8-1",
    "name": "Heart hat",
    "group": 8,
    "category": "Crochet Pet Accessories",
    "desc": "Share the size range and fit measurements for your collection.",
    "image": "assets/pet-accessories/pet-scene-animal-heart-pet-hat.webp",
    "url": "/crochet-pet-accessories.html",
    "detail": false
  },
  {
    "id": "style-8-2",
    "name": "Blue bandana",
    "group": 8,
    "category": "Crochet Pet Accessories",
    "desc": "Share the size range and fit measurements for your collection.",
    "image": "assets/pet-accessories/pet-scene-blue-wave-pet-bandana.webp",
    "url": "/crochet-pet-accessories.html",
    "detail": false
  },
  {
    "id": "style-9-0",
    "name": "Boho heart",
    "group": 9,
    "category": "Car Charms & Mirror Hangings",
    "desc": "Specify the hanging length, attachment and color palette for your sample.",
    "image": "assets/car-hangers/scene/boho-heart-scene.webp",
    "url": "/crochet-car-hangers.html",
    "detail": false
  },
  {
    "id": "style-9-1",
    "name": "Blue whale",
    "group": 9,
    "category": "Car Charms & Mirror Hangings",
    "desc": "Specify the hanging length, attachment and color palette for your sample.",
    "image": "assets/car-hangers/scene/blue-whale-scene.webp",
    "url": "/crochet-car-hangers.html",
    "detail": false
  },
  {
    "id": "style-9-2",
    "name": "Bumblebee",
    "group": 9,
    "category": "Car Charms & Mirror Hangings",
    "desc": "Specify the hanging length, attachment and color palette for your sample.",
    "image": "assets/car-hangers/scene/bumblebee-scene.webp",
    "url": "/crochet-car-hangers.html",
    "detail": false
  },
  {
    "id": "style-10-0",
    "name": "Tree ornaments",
    "group": 10,
    "category": "Christmas Crochet Ornaments",
    "desc": "Tell us your preferred ornament mix, packaging and warehouse deadline.",
    "image": "assets/christmas/scene/xmas_01_scene.webp",
    "url": "/christmas.html",
    "detail": false
  },
  {
    "id": "style-10-1",
    "name": "Holiday characters",
    "group": 10,
    "category": "Christmas Crochet Ornaments",
    "desc": "Tell us your preferred ornament mix, packaging and warehouse deadline.",
    "image": "assets/christmas/scene/xmas_02_scene.webp",
    "url": "/christmas.html",
    "detail": false
  },
  {
    "id": "style-10-2",
    "name": "Mini trees",
    "group": 10,
    "category": "Christmas Crochet Ornaments",
    "desc": "Tell us your preferred ornament mix, packaging and warehouse deadline.",
    "image": "assets/christmas/scene/xmas_03_scene.webp",
    "url": "/christmas.html",
    "detail": false
  }
];
const find=id=>items.find(x=>x.id===id);
const src=id=>window.studioMedia('home/'+(id.includes('.')?id:id+'.webp'));
items.forEach(x=>{x.image=window.studioMedia(x.image);});
function picture(id,name){
  const img = new Image();
  img.loading='lazy';img.src=find(id).image;img.alt=name;
  return img.outerHTML;
}
function refresh(){document.dispatchEvent(new Event('peimi:styles-rendered'))}
let slides=[
 ['nursery-hero','Factory Direct · OEM & ODM Manufacturer','','','','PEIMI makes crochet gifts, toys and bouquets in Yangjiang, China. Standard MOQ 200 pcs per style.','Explore Products','#featured-collections','Start a Custom Order','#custom','Crochet woodland animals, rainbow and nursery accessories on a sunlit shelf',[['bunny-rattle-scene',58.2,48],['woodland',88.6,58],['rainbow-wall-hanging-scene',49,68]]],
 ['decor-hero','Home & living','Crochet Details','for ','Every Room','Choose a palette, then mix wall hangings, cushions and table sets for your next home collection.','Explore Homeware','homeware','Wholesale FAQ','#wholesale','Handmade floral wall hanging and matching cushion',[['wall-hanging-cushion',80,56]]],
 ['hero.avif','Custom development','Your Ideas,','Our ','Handwork','Bring a sketch or a reference. We’ll help you plan the yarn, shape, sample and packaging.','Request a Quote','#contact','See the Process','#custom','Crocheting warm golden yarn by hand',[]]
];
// Keep the original picture, copy and product pins together until the next photo is ready.
const slideImages=[$('#heroimg')];
let slide=0, requested=0;
function prepareSlide(index){
 if(slideImages[index])return slideImages[index];
 const img=new Image();
 slideImages[index]=img;
 img.fetchPriority='low';
 img.onload=()=>{if(requested===index)display(index)};
 img.onerror=()=>{
  slideImages[index]=null;
  if(requested===index)requested=slide;
 };
 img.src=src(slides[index][0]);
 return img;
}
function display(i){
 requested=(i+slides.length)%slides.length;
 const img=prepareSlide(requested);
 const current=$('#heroimg');
 if(current!==img){
  if(!img.complete||!img.naturalWidth)return;
  img.id='heroimg';
  img.style.transform=current.style.transform;
  current.replaceWith(img);
 }
 slide=requested;
 let [,label,title,pre,accent,desc,cta,path,more,path2,alt,pins]=slides[slide];
 $('.hero').dataset.slide=slide;
 img.alt=alt;
 $('#intro').textContent=label;
 $('#headline').hidden=slide!==0;
 const altTitle=$('.slide-title');
 altTitle.hidden=slide===0;
 if(slide)altTitle.innerHTML=title+'<br>'+pre+'<em>'+accent+$('#underline').innerHTML+'</em>';
 else if(!$('#headline svg'))$('#headline em:last-child').append($('#underline').content.cloneNode(true));
 $('#pitch').textContent=desc;
 for(let [n,pathway,txt] of [[1,path,cta],[2,path2,more]]){
   let a=$('#cta'+n);a.innerHTML=txt+(n==1?ico('arrow'):'');
   a.href=pathway[0]=='#'?pathway:'#categories';
   a.onclick=pathway[0]=='#'?null:e=>{e.preventDefault();launch(pathway)};
 }
 $('#num').textContent='0'+(slide+1);$('#progress i').style.transform='translateX('+100*slide+'%)';
 $('#pins').innerHTML=pins.map(([id,x,y])=>'<button class="pin" data-product="'+id+'" aria-label="'+find(id).name+'" style="left:'+x+'%;top:'+y+'%">'+ico('plus')+'</button>').join('');
}
display(0);
function warmSlides(){
 if(navigator.connection?.saveData)return;
 // On phones, fetch the other slides on demand. The current slide stays usable while loading.
 if(!matchMedia('(max-width: 760px)').matches)slides.forEach((_,i)=>prepareSlide(i));
}
if(slideImages[0].complete)warmSlides();
else slideImages[0].addEventListener('load',warmSlides,{once:true});
$('#prev').onclick=()=>display(requested-1);$('#next').onclick=()=>display(requested+1);
let start;
$('.hero').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
$('.hero').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY))display(requested-Math.sign(dx))},{passive:true});
function menu(open){
  const toggle=$('#hamburger');
  $('#nav').classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);
  toggle.querySelector('use').setAttribute('href',open?'#x':'#menu');
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
function drop(open){$('#dropitems').hidden=!open;$('#browse').setAttribute('aria-expanded',open)}
$('#browse').onclick=()=>drop($('#dropitems').hidden);
$('#hamburger').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){drop(false);menu(false)}});
function card(x){
 return '<article class="card"><button class="photo" aria-label="View '+x.name+'" data-product="'+x.id+'">'+picture(x.id,x.name)+'</button><button class="fav icon" data-save="'+x.id+'" aria-label="Shortlist '+x.name+'" aria-pressed="false">'+ico('heart')+'</button><button class="name" data-product="'+x.id+'">'+x.name+'</button><small>'+categories[x.group][0]+'</small></article>';
}
const rail=$('#rail');
function move(sign){
 const max=rail.scrollWidth-rail.clientWidth;
 let pos=rail.scrollLeft+sign*(rail.children[1].offsetLeft-rail.children[0].offsetLeft);
 if(sign>0&&rail.scrollLeft>=max-2)pos=0;
 if(sign<0&&rail.scrollLeft<2)pos=max;
 rail.scrollTo({left:pos,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}
$('#left').onclick=()=>move(-1);$('#right').onclick=()=>move(1);
const modal=$('#modal'),body=$('#content');
let trail=[],current='',selected='all',query='';
function panel(view,title,h){
 current=view;modal.dataset.page=view;
 $('#mt').textContent=title;$('#back').hidden=!trail.length;body.innerHTML=h;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 $('#close').focus({preventScroll:true});
}
function route(render){
 const y=modal.scrollTop;
 if(modal.open&&current==='catalog')trail.push(()=>{catalog();modal.scrollTop=y});

 render();
}
$('#back').onclick=()=>trail.pop()?.();
$('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener('close',()=>{current='';trail=[];body.innerHTML=''});
function catalog(focus=false){
 panel('catalog','Product Catalog','<div class="filters"><input type="search" id="q" aria-label="Search products" placeholder="Search by name or category"><select id="sort" aria-label="Choose a category"><option value="all">All categories</option>'+categories.map(([n],i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select></div><div id="results"></div><div class="actions drawer"><button class="btn" data-list>Shortlist<span id="nSaved" data-count></span>'+ico('heart')+'</button><button class="btn outline" data-contact>Get a Quote</button></div>');
 $('#sort').value=selected;$('#q').value=query;
 function list(){
  selected=$('#sort').value;query=$('#q').value;
  let matches=items.filter(x=>(selected==='all'||x.group==selected)&&query.trim().toLowerCase().split(/\s+/).every(term=>('crochet '+x.name+' '+categories[x.group][0]+' '+x.desc+' '+x.id).toLowerCase().includes(term)));
  $('#results').innerHTML=matches.length?'<div class="catalog">'+matches.map(card).join('')+'</div>':'<div class="center"><p>No matching styles. Try a different search or share a custom idea.</p><button class="link" data-open="catalog">Clear filters</button></div>';
  refresh();
 }
 $('#q').oninput=list;$('#sort').onchange=list;list();
 refresh();if(focus)$('#q').focus();
}
// Bulk terms come from the linked collection or product sheets. Do not infer a fiber from a photo.
const materials={
  'mixed-flower-bouquet':'Premium milk cotton yarn',
  'turtle.jpg':'Milk cotton', 'style-4-2':'Milk cotton',
  'coasters':'Cotton blend',
  'bunny-rattle-scene':'Beech ring · yarn to confirm',
  'bag_1_model':'Organic cotton', 'bag_2_model':'T-shirt yarn',
  'bag_4_model':'Organic cotton', 'bag_5_model':'Organic cotton'
};
const options=[
  'Yarn colors, hardware, backing card', 'Yarn colors, size, details',
  'Flowers, colors, wrap, gift card', 'Colors, dimensions, label',
  'Palette, size, set mix', 'Yarn colors, message card',
  'Colors, gift packaging', 'Motif, colors, display card',
  'Size, colors, label', 'Motif, colors, loop length', 'Colors, hanging loop, gift pack'
];
function buyingTerms(x){
  const material=materials[x.id] || ([1,2,7].includes(x.group)?'Milk cotton':'Confirm with sample');
  const pet=x.group===8;
  const lead=pet||x.group===6?'Confirm with quote':'Typically 15–30 days¹';
  const rows=[['Bulk MOQ',pet?'By size & design':'200 pcs / style'],['Lead time',lead],
    ['Material',material],['Customization',x.id==='bunny.jpg'?'Body color, ear details':options[x.group]]];
  return '<dl class="buying-terms">'+rows.map(([name,value])=>'<div><dt>'+name+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>'+
    (lead.includes('¹')?'<small class="lead-note">¹ Production after sample and order approval. Shipping time is extra.</small>':'');
}
function detail(id) {
  const x=find(id);
  if(!x)return;
  panel('detail','Product details','<div class="detail">'+picture(id,x.name)+
    '<div><div class="eyebrow"></div><h3></h3><p></p>'+
    buyingTerms(x)+'<button type="button" class="btn" data-sample="'+id+'">Request a Sample '+ico('arrow')+'</button>'+
    '<div class="detail-actions"><button class="link" data-save="'+id+'">'+ico('heart')+
    '<span class="unsaved">Save to shortlist</span><span class="saved">Saved · Remove</span></button>'+
    '<button class="link" data-list>Review shortlist</button></div>'+
    '<a class="collection-link" href="'+x.url+'">'+(x.detail?'View full product details':'Explore the collection')+ico('up')+'</a></div></div>');
  $('.detail .eyebrow').textContent=categories[x.group][0];
  $('.detail h3').textContent=x.name;
  $('.detail p').textContent=x.desc;
  refresh();
}
function launch(action){
  selected=action==='homeware'?'4':/^group-\d+$/.test(action)?action.slice(6):'all';
  query='';
  route(()=>catalog(action==='search'));
}
let timer;
document.addEventListener('click',e=>{
  const a=e.target.closest('button,a');
  if(a?.id!=='browse')drop(false);
  if(a?.id!=='hamburger' && a?.id!=='browse' && !a?.closest('.peimi-language-item'))menu(false);
  if(!a)return;
  const v=a.dataset;
  if(v.open)launch(v.open);
  if(v.product)route(()=>detail(v.product));
  if(v.sample && find(v.sample)){
    modal.close();
    $('#quoteForm').dispatchEvent(new CustomEvent('peimi:sample',{detail:find(v.sample)}));
  }
  if(a.hasAttribute('data-contact')){
    modal.close();
    $('.tools .btn').click();
  }
  if(v.save && !modal.open){
    const on=a.getAttribute('aria-pressed')!=='true';
    $('#notice').textContent=on?'Added to shortlist':'Removed from shortlist';
    clearTimeout(timer);
    timer=setTimeout(()=>$('#notice').textContent='',1800);
  }
  if(v.film){
    const video=$('#craftVideo');
    video.src=window.studioMedia('video'+v.film+'.mp4');
    document.querySelectorAll('[data-film]').forEach(b=>b.setAttribute('aria-pressed',String(a===b)));
    video.play().catch(()=>{});
  }
});

// Let buyers pause to read a conversation or swipe through the original nine stories.
const viewport=$('.buyer-feedback-slides'), track=$('.buyer-feedback-track');
const group=$('.buyer-feedback-group'), pause=$('#pause-feedback');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
// Cloning lazy images at startup can make browsers download the entire gallery.
const prepareReviews=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return;
  prepareReviews.disconnect();
  const clone=group.cloneNode(true);
  clone.setAttribute('aria-hidden','true');
  track.append(clone);
},{rootMargin:'700px 0px'});
prepareReviews.observe(viewport);
let paused=reduced.matches, visible=false, dragging=false, hovering=false, prev=0, offset=0, frame=0;
function updatePlayback(){
  pause.textContent=paused?'Play carousel':'Pause carousel';
  cancelAnimationFrame(frame);
  if(visible && !paused && !dragging && !hovering && !document.hidden && !$('dialog[open]')){
    prev=performance.now(); offset=viewport.scrollLeft;
    frame=requestAnimationFrame(advance);
  }
}
function advance(now){
  const width=group.offsetWidth;
  if(width){
    offset=(offset+Math.min(70,now-prev)*width/92000)%width;
    viewport.scrollLeft=offset;
  }
  prev=now;
  frame=requestAnimationFrame(advance);
}
pause.onclick=()=>{paused=!paused;updatePlayback()};
$('#story a[href="#buyer-feedback"]').addEventListener('click',()=>{
  paused=true;
  updatePlayback();
  offset=0;
  viewport.scrollTo({left:0,behavior:'instant'});
});
viewport.onmouseenter=()=>{hovering=matchMedia('(hover:hover)').matches;updatePlayback()};
viewport.onmouseleave=()=>{hovering=false;updatePlayback()};
viewport.onpointerdown=()=>{dragging=true;updatePlayback()};
function release(){if(dragging){dragging=false;updatePlayback()}}
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',release);
viewport.addEventListener('touchmove',()=>{paused=true;updatePlayback()},{passive:true});
viewport.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')){paused=true;updatePlayback()}});
document.addEventListener('visibilitychange',updatePlayback);
document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(updatePlayback).observe(dialog,{attributes:true,attributeFilter:['open']}));
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updatePlayback()}).observe(viewport);
updatePlayback();

})();
