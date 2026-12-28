'use strict';
const $ = selector => document.querySelector(selector);
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const dialog = $('dialog'), list = $('#list'), panel = $('#mapPanel');
const storageKey = 'pie-road-trip-favorites';
let saved = new Set(), section = 'home', mapView = false;
try { saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]')); } catch {}
const colors = ['#ffbcae','#a9e0ea','#ffda79','#cbbcf1','#a8e2bd','#ffc08a','#f7b5d4','#9aded1'];
function youtube(value='') {
  let id = value.trim();
  if (/^https?:/.test(id)) {
    try {
      const url = new URL(id);
      const host = url.hostname.replace(/^(www\.|m\.)/,'');
      const parts = url.pathname.split('/');
      if (host==='youtu.be') id=parts[1];
      else if (host==='youtube.com' || host==='youtube-nocookie.com')
        id = url.searchParams.get('v') || (['embed','live','shorts'].includes(parts[1]) ? parts[2] : '');
    } catch { return ''; }
  }
  return /^[\w-]{11}$/.test(id||'') ? id : '';
}
pies.forEach((p,i)=>{
  p.index=i;
  p.bg=colors[(i+2*Math.floor(i/8))%colors.length];
  p.video=youtube(videos[p.id]);
  p.time=(Math.floor(p.minutes/60)+' hr '+(p.minutes%60 ? p.minutes%60+' min':'')).trim();
  p.key=p.state.toLowerCase().replaceAll(' ','-');
  p.search=[p.state,p.title,p.type,p.region,...p.ingredients].join(' ').toLowerCase();
});
for(const k of ['region','type']){
  [...new Set(pies.map(p=>p[k]))].sort().forEach(v=>$('#'+k).add(new Option(v,v)));
}
function slice(p){
  const i = p.index;
  return '<div class="slice" aria-hidden="true" style="background-image:url(pies'+(1+Math.floor(i/9))+'.webp);background-position:'+i%3*50+'% '+Math.floor(i%9/3)*50+'%"></div>';
}
function where(p){return '<div class="where">'+icon('pin')+p.state+'</div>'}
function saveButton(p,detail=false){
  const on=saved.has(p.id);
  return '<button data-save="'+p.id+'" class="'+(detail?'pill':'fav')+(on?' on':'')+'" aria-pressed="'+on+'" aria-label="'+(on?'Unsave ':'Save ')+p.title+'">'+icon('heart')+(detail?(on?'Saved':'Save pie'):'')+'</button>';
}
function card(p){
  return '<div class="tile" style="--bg:'+p.bg+'"><a href="#pie/'+p.key+'">'+where(p)+slice(p)+'<h3>'+p.title+'</h3><div class="meta">'+icon('clock')+p.time+(p.video?' <span class="play">▶</span>':'')+'<svg class="arrow"><use href="#down"/></svg></div></a>'+saveButton(p)+'</div>';
}
function renderMap(matches){
  const small = ['MA','RI','CT','NJ','DE','MD'];
  const shapes=mapShapes.map(([name,x,y,d],i)=>{
    const p=pies[i], j=small.indexOf(p.id);
    if(!matches.includes(p)) return '<path fill="#f4ead4" stroke="#a79982" stroke-width="1" d="'+d+'"/>';
    let line='';
    if(j>=0){
      const destY=162+28*j;
      line='<line x1="'+x+'" y1="'+y+'" x2="960" y2="'+destY+'" stroke-width="1.5"/>';
      x=978;y=destY;
    }
    if(p.id==='MI'){x=694;y=186}
    if(p.id==='HI'){x=318;y=590}
    if(p.id==='VT'){x=870;y=123}
    if(p.id==='NH'){x=893;y=148}
    return '<a class="state" href="#pie/'+p.key+'" data-state="'+i+'" aria-label="'+name+', '+p.title+'"><title>'+name+' — '+p.title+'</title><path fill="'+p.bg+'" d="'+d+'"/>'+line+'<text x="'+x+'" y="'+(y+5)+'">'+p.id+'</text></a>';
  });
  panel.innerHTML='<select aria-label="Choose a state"><option value="">Choose a state…</option>'+matches.map(p=>'<option value="'+p.key+'">'+p.state+'</option>').join('')+'</select><svg aria-label="Pie map of the United States" viewBox="-8 -5 1020 625">'+shapes.join('')+'</svg><div id="mapLabel">Pick a state to see its pie</div>';
  panel.querySelector('select').onchange=e=>{if(e.target.value){location.hash='pie/'+e.target.value;e.target.value=''}};
}
function mapLabel(e){
  const p=pies[e.target.closest('.state')?.dataset.state];
  if($('#mapLabel'))$('#mapLabel').textContent=p?p.state+' · '+p.title:'Pick a state to see its pie';
}
panel.onmouseover=panel.onfocusin=mapLabel;
panel.onmouseleave=()=>{if($('#mapLabel'))$('#mapLabel').textContent='Pick a state to see its pie'};
function render(){
  const favorites=section==='saved';
  $('#count').hidden=!saved.size;
  $('#count').textContent=saved.size;
  $('#heading').textContent=favorites?'Saved Pies':mapView?'Pie Map':'Explore the Pies';
  $('#cards').setAttribute('aria-pressed',!mapView);
  $('#atlas').setAttribute('aria-pressed',mapView);
  const query=$('#query').value.trim().toLowerCase(), type=$('#type').value, region=$('#region').value,
        withVideo=$('#videos').checked, sort=$('#sort').value;
  const codeSearch=pies.some(p=>p.id.toLowerCase()===query);
  const matches=pies.filter(p=>(!favorites||saved.has(p.id))&&(!type||type===p.type)&&(!region||region===p.region)&&(!withVideo||p.video)&&
     (codeSearch?p.id.toLowerCase()===query:query.split(/\s+/).every(w=>p.search.includes(w))));
  if(sort==='pie')matches.sort((a,b)=>a.title.localeCompare(b.title));
  if(sort==='time')matches.sort((a,b)=>a.minutes-b.minutes);
  const filtered=type||region||withVideo||sort!=='state';
  $('.filter').classList.toggle('used',!!filtered);
  $('.status').hidden=!(query||filtered);
  $('#result').textContent=matches.length+(matches.length===1?' pie':' pies');
  panel.hidden=!mapView||!matches.length;
  if(!panel.hidden)renderMap(matches);
  list.innerHTML=matches.map(card).join('');
  $('#empty').hidden=!!matches.length;
  if(!matches.length){
    const none=favorites&&!saved.size;
    $('#empty').innerHTML=none?'<h3>No saved pies yet</h3><p>Tap a heart to keep your favorites on this device.</p><a href="#pies" class="pill">Browse pies</a>':
      '<h3>'+(withVideo&&!pies.some(p=>p.video)?'Ayan’s first video is coming soon':'No pies found')+'</h3><button class="clear pill">Show all '+(favorites?'saved ':'')+'pies</button>';
  }
}
function reset(){
  $('#query').value=$('#type').value=$('#region').value='';
  $('#videos').checked=false;$('#sort').value='state';
}
function recipe(p){
  const video=p.video?'<div class="video"><strong><span class="play">▶</span> Bake with Ayan</strong><iframe loading="lazy" allowfullscreen title="'+p.title+' with Ayan" src="https://www.youtube-nocookie.com/embed/'+p.video+'"></iframe><a href="https://youtu.be/'+p.video+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></div>':
    '<div class="video"><strong><span class="play">▶</span> Video coming soon</strong><p>Ayan’s '+p.state+' bake will appear here. You can try the recipe now.</p></div>';
  return '<div class="summary" style="--bg:'+p.bg+'">'+slice(p)+'<div>'+where(p)+'<h2 id="title">'+p.title+'</h2><div class="meta">'+icon('clock')+p.time+' total · '+(p.id==='LA'?'8 hand pies':'8 slices')+'</div></div></div>'+
   '<div class="story"><p><b>'+p.honor+'</b> · '+p.about+'</p><div class="detailActions">'+saveButton(p,true)+'<button class="pill" id="printRecipe">'+icon('print')+'Print recipe</button></div>'+video+
   '<div class="recipe"><div><h3>Ingredients</h3>'+p.ingredients.map(s=>'<label class="step"><input type="checkbox"><span>'+s+'</span></label>').join('')+'</div>'+
   '<div><h3>Directions</h3><ol>'+p.steps.map(step=>'<li>'+step+'</li>').join('')+'</ol></div></div></div>';
}
function about(){
  return '<div class="summary" style="--bg:#a9e0ea"><img src="roadtrip.webp" alt=""><h2 id="title">About Pie Road Trip</h2></div><div class="story">'+
    '<p><b>Ayan Arora has a 50-pie baking challenge.</b> From a peanut butter pie in Alabama to a tart cherry crumble in Wyoming, he’ll make one pie for each state and share the bakes on YouTube.</p>'+
    '<h3>How the pies were picked</h3><p>Some states have an official pie or dessert. For the other stops, the recipes celebrate local ingredients and regional favorites. Look for the label in each recipe.</p>'+
    '<p>Each video will appear with its recipe as Ayan posts it. The recipes are starting points for the series and haven’t been kitchen-tested yet.</p>'+
    '<p class="links">Explore the <a href="https://www.ncsl.org/resources/map-monday-a-slice-of-america-one-pie-at-a-time" target="_blank" rel="noopener">state pie guide</a> or the <a href="https://www.foodnetwork.com/restaurants/photos/50-states-of-pie" target="_blank" rel="noopener">regional pie collection</a>.</p>'+
    '<p>Hearts save your picks in this browser. Check off ingredients as you go, or print a recipe for the kitchen.</p><a class="pill primary" href="#pies">Explore pies '+icon('down')+'</a></div>';
}
const homeTitle=document.title;
function route(initial=false){
  const hash=location.hash.slice(1)||'home', pie=pies.find(p=>'pie/'+p.key===hash);
  if(pie||hash==='about'){
    if(initial) render();
    document.title=(pie?pie.title+' • '+pie.state:'About')+' | Pie Road Trip';
    $('article').innerHTML=pie?recipe(pie):about();
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    return;
  }
  document.title=homeTitle;
  if(dialog.open){dialog.close();$('article').innerHTML='';if(hash===section)return}
  section=['saved','pies','map'].includes(hash)?hash:'home';
  mapView=section==='map';
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+section));
  reset();render();
  if(section==='home')window.scrollTo(0,0);
  else $('#collection').scrollIntoView({behavior:initial?'instant':motion()});
}
function motion(){return matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}
function dismiss(){
  dialog.close();$('article').innerHTML='';
  history.replaceState(null,'','#'+section);
  document.title=homeTitle;
}
$('#dismiss').onclick=dismiss;
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{if(e.target===dialog)dismiss()};
$('#surprise').onclick=()=>{location.hash='pie/'+pies[Math.floor(Math.random()*pies.length)].key};
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('.filter').onclick=()=>{
  $('#filters').hidden=!$('#filters').hidden;
  $('.filter').setAttribute('aria-expanded',!$('#filters').hidden);
};
$('#filters').onchange=render;
$('#query').oninput=render;
$('#atlas').onclick=()=>{mapView=true;render();$('#collection').scrollIntoView({behavior:motion()})};
$('#cards').onclick=()=>{mapView=false;render()};
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-save]');
  if(button){
    const id=button.dataset.save;
    if(saved.has(id))saved.delete(id);else saved.add(id);
    try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{}
    render();
    if(dialog.open)button.outerHTML=saveButton(pies.find(p=>p.id===id),true);
    document.querySelector((dialog.open?'article ':'')+'[data-save="'+id+'"]')?.focus({preventScroll:true});
  }
  if(e.target.closest('#printRecipe'))window.print();
  if(e.target.closest('.clear')){reset();render()}
  const link=e.target.closest('a');
  if(link){
    $('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded',false);
    if(link.getAttribute('href')===location.hash){e.preventDefault();route()}
  }
});
window.addEventListener('hashchange',()=>route());
route(true);
