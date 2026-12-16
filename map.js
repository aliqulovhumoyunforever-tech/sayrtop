'use strict';
// Sayr's own map. Region outlines and markers are drawn as SVG from data shipped with the site,
// so the map makes no outside requests. The card list under the map stays the complete, keyboard-friendly list.
(()=>{
 const D=typeof mapData==='object'?mapData:null;
 if(!D||typeof document!=='object'||!document.createElementNS){
  window.SayrMap={locator:()=>'',language(){},show(){}};
  return;
 }
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
 const say=text=>typeof tr==='function'?tr(text):text.split('|')[0];
 const regionName=i=>typeof regions==='object'&&regions[i]?say(regions[i]):'';
 const project=(lat,lon)=>[(lon-D.west)*D.cos*D.k+D.pad,(D.north-lat)*D.k+D.pad];
 function spot(p){
  if(!p.coordinates)return null;
  const [lat,lon]=p.coordinates.split(',').map(Number);
  if(!Number.isFinite(lat)||!Number.isFinite(lon))return null;
  const [x,y]=project(lat,lon);
  return x<0||y<0||x>D.w||y>D.h?null:[x,y];
 }
 const round=v=>Math.round(v*100)/100;
 const shapes=mark=>D.regions.map((r,i)=>'<path d="'+r.d+'"'+mark(i)+'/>').join('');

 // A small locator for a place page: the country, the place's region and, when known, the place itself.
 function locator(p){
  const at=spot(p),region=regionName(p.region);
  const dot=at?'<circle class="locator-ring" cx="'+round(at[0])+'" cy="'+round(at[1])+'" r="34"/><circle class="locator-dot" cx="'+round(at[0])+'" cy="'+round(at[1])+'" r="13"/>':'';
  const caption=at?say('O‘zbekiston xaritasida|On the map of Uzbekistan|На карте Узбекистана')+' · '+region:
   region+' · '+say('aniq nuqtasi belgilanmagan|exact point not recorded|точка не указана');
  return '<figure class="locator"><svg viewBox="0 0 '+D.w+' '+D.h+'" role="img" aria-label="'+esc(caption)+'">'+
   shapes(i=>i===p.region?' class="here"':'')+dot+'</svg><figcaption>'+esc(caption)+'</figcaption></figure>';
 }

 const full={x:0,y:0,w:D.w,h:D.h},maxScale=64;
 let view={...full},items=null,host=null,svg=null,dragged=false,clusters=[];
 const scale=()=>D.w/view.w;
 const unit=()=>view.w/Math.max(svg.clientWidth,1); // map units per CSS pixel

 function build(){
  host=document.getElementById('placeMap');
  if(!host||svg)return;
  host.innerHTML='<div class="map-head"><p id="mapCount" aria-live="polite"></p><div class="map-zoom">'+
   '<button type="button" data-mapzoom="in">+</button><button type="button" data-mapzoom="out">−</button><button type="button" data-mapzoom="reset"></button></div></div>'+
   '<div class="map-stage"><svg id="mapSvg" viewBox="0 0 '+D.w+' '+D.h+'" tabindex="0" role="group"><g class="map-regions">'+
   shapes(i=>' data-mapregion="'+i+'"')+'</g><g class="map-labels" aria-hidden="true"></g><g class="map-dots"></g></svg></div>'+
   '<div id="mapPicked" hidden></div><p class="map-note"></p>';
  svg=host.querySelector('#mapSvg');
  const pointers=new Map();
  let start=null;
  const local=e=>{const box=svg.getBoundingClientRect();return [view.x+(e.clientX-box.left)/box.width*view.w,view.y+(e.clientY-box.top)/box.height*view.h]};
  svg.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse'&&e.button)return;
   pointers.set(e.pointerId,[e.clientX,e.clientY]);
   start={view:{...view},x:e.clientX,y:e.clientY,gap:0};
   dragged=false;
   if(pointers.size===2){const [a,b]=[...pointers.values()];start.gap=Math.hypot(a[0]-b[0],a[1]-b[1]);start.mid=[(a[0]+b[0])/2,(a[1]+b[1])/2]}
  });
  svg.addEventListener('pointermove',e=>{
   if(!pointers.has(e.pointerId)||!start)return;
   pointers.set(e.pointerId,[e.clientX,e.clientY]);
   const box=svg.getBoundingClientRect();
   if(pointers.size===2&&start.gap){
    const [a,b]=[...pointers.values()],gap=Math.hypot(a[0]-b[0],a[1]-b[1]);
    if(Math.abs(gap-start.gap)<4)return;
    dragged=true;
    const k=start.gap/gap,cx=start.view.x+(start.mid[0]-box.left)/box.width*start.view.w,cy=start.view.y+(start.mid[1]-box.top)/box.height*start.view.h;
    setView({x:cx-(cx-start.view.x)*k,y:cy-(cy-start.view.y)*k,w:start.view.w*k});
    return;
   }
   const dx=e.clientX-start.x,dy=e.clientY-start.y;
   if(!dragged&&Math.hypot(dx,dy)<6)return;
   // At the full view there is nothing to pan to; leave the gesture to the page.
   if(scale()<=1.01)return;
   if(!dragged){dragged=true;try{svg.setPointerCapture(e.pointerId)}catch{}}
   setView({x:start.view.x-dx/box.width*start.view.w,y:start.view.y-dy/box.height*start.view.h,w:start.view.w});
  });
  const release=e=>{pointers.delete(e.pointerId);if(!pointers.size)start=null;else start={view:{...view},x:[...pointers.values()][0][0],y:[...pointers.values()][0][1],gap:0}};
  svg.addEventListener('pointerup',release);
  svg.addEventListener('pointercancel',release);
  // Ctrl + wheel (and the trackpad pinch gesture) zooms the map; a plain wheel keeps scrolling the page.
  svg.addEventListener('wheel',e=>{
   if(!e.ctrlKey&&!e.metaKey)return;
   e.preventDefault();
   const [cx,cy]=local(e),k=e.deltaY<0?1/1.35:1.35;
   setView({x:cx-(cx-view.x)*k,y:cy-(cy-view.y)*k,w:view.w*k});
  },{passive:false});
  svg.addEventListener('dblclick',e=>{const [cx,cy]=local(e);setView({x:cx-view.w/4,y:cy-view.h/4,w:view.w/2})});
  svg.addEventListener('click',e=>{
   if(dragged){e.preventDefault();e.stopPropagation();dragged=false;return}
   const link=e.target.closest('a[data-place]');
   // The page's own click handler opens the place; the link is for opening it in a new tab.
   if(link){if(!(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))e.preventDefault();return}
   const group=e.target.closest('[data-mapcluster]');
   if(group){openCluster(clusters[+group.dataset.mapcluster]);return}
   const region=e.target.closest('[data-mapregion]');
   if(region)zoomTo(D.regions[+region.dataset.mapregion].box,60);
  },true);
  svg.addEventListener('keydown',e=>{
   const step=view.w/5;
   const moves={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};
   if(moves[e.key]){e.preventDefault();setView({x:view.x+moves[e.key][0],y:view.y+moves[e.key][1],w:view.w})}
   else if(e.key==='+'||e.key==='='){e.preventDefault();zoom(1/1.6)}
   else if(e.key==='-'){e.preventDefault();zoom(1.6)}
   else if(e.key==='0'||e.key==='Escape'){if(scale()>1.01){e.preventDefault();setView(full)}}
  });
  host.addEventListener('click',e=>{
   const button=e.target.closest('[data-mapzoom],[data-mapclose]');
   if(!button)return;
   if(button.dataset.mapclose!==undefined){pick(null);return}
   const how=button.dataset.mapzoom;
   if(how==='in')zoom(1/1.6);else if(how==='out')zoom(1.6);else setView(full);
  });
  if(window.ResizeObserver)new ResizeObserver(()=>{if(!host.hidden)draw()}).observe(svg);
  labels();
 }
 function zoom(k){
  const cx=view.x+view.w/2,cy=view.y+view.h/2;
  setView({x:cx-view.w*k/2,y:cy-view.h*k/2,w:view.w*k});
 }
 function zoomTo([x0,y0,x1,y1],pad){
  const w=Math.max((x1-x0)+2*pad,(y1-y0+2*pad)*D.w/D.h);
  setView({x:(x0+x1)/2-w/2,y:(y0+y1)/2-w*D.h/D.w/2,w});
 }
 function setView(next){
  const w=Math.min(D.w,Math.max(D.w/maxScale,next.w)),h=w*D.h/D.w;
  view={w,h,x:Math.min(D.w-w,Math.max(0,next.x)),y:Math.min(D.h-h,Math.max(0,next.y))};
  svg.setAttribute('viewBox',[view.x,view.y,view.w,view.h].map(round).join(' '));
  svg.classList.toggle('zoomed',scale()>1.01);
  draw();
 }
 function labels(){
  if(!svg)return;
  const u=unit(),size=(svg.clientWidth<520?10.5:12.5)*u,layer=svg.querySelector('.map-labels');
  layer.innerHTML=D.regions.map((r,i)=>{
   const name=regionName(i),width=name.length*size*.56;
   // Tashkent city sits inside its region: name it only once the map is zoomed in.
   if(!name||(i===3&&scale()<5)||width>(r.box[2]-r.box[0])*1.15&&scale()<2.2)return '';
   return '<text x="'+r.at[0]+'" y="'+r.at[1]+'" font-size="'+round(size)+'" stroke-width="'+round(3*u)+'">'+esc(name)+'</text>';
  }).join('');
  for(const path of svg.querySelectorAll('[data-mapregion]'))path.setAttribute('stroke-width',round(1.1*u));
 }
 function draw(){
  if(!svg||!items)return;
  labels();
  const u=unit(),small=svg.clientWidth<520,reach=(small?31:40)*u,cell=reach,grid=new Map();
  let hidden=0;
  clusters=[];
  // Markers closer than one marker width are drawn as one numbered circle. A coarse grid keeps the search local.
  for(const p of items){
   const at=spot(p);
   if(!at){hidden++;continue}
   const gx=Math.floor(at[0]/cell),gy=Math.floor(at[1]/cell);
   let best=null,near=reach;
   for(let i=gx-1;i<=gx+1;i++)for(let j=gy-1;j<=gy+1;j++)for(const g of grid.get(i+':'+j)||[]){
    const d=Math.hypot(g.cx-at[0],g.cy-at[1]);
    if(d<near){near=d;best=g}
   }
   if(best){best.x+=at[0];best.y+=at[1];best.list.push([p,at]);continue}
   const g={x:at[0],y:at[1],cx:at[0],cy:at[1],list:[[p,at]]};
   clusters.push(g);
   const key=gx+':'+gy;
   if(!grid.has(key))grid.set(key,[]);
   grid.get(key).push(g);
  }
  const inside=(x,y,r)=>x+r>view.x&&x-r<view.x+view.w&&y+r>view.y&&y-r<view.y+view.h;
  svg.querySelector('.map-dots').innerHTML=clusters.map((g,i)=>{
   const n=g.list.length,x=g.x/n,y=g.y/n;
   if(n===1){
    const [p,at]=g.list[0],name=say(p.name);
    if(!inside(at[0],at[1],8*u))return '';
    return '<a href="'+esc(placeHref(p.id))+'" data-place="'+p.id+'" tabindex="-1" aria-label="'+esc(name)+'"><title>'+esc(name)+'</title>'+
     '<circle class="map-hit" cx="'+round(at[0])+'" cy="'+round(at[1])+'" r="'+round(13*u)+'"/><circle class="map-dot" cx="'+round(at[0])+'" cy="'+round(at[1])+'" r="'+round(5.5*u)+'" stroke-width="'+round(1.6*u)+'"/></a>';
   }
   const r=((small?8:10)+Math.min(small?6:9,Math.sqrt(n)*(small?.9:1.5)))*u;
   if(!inside(x,y,r))return '';
   const label=n+' · '+say('manzil|places|мест');
   return '<g data-mapcluster="'+i+'" role="button" aria-label="'+esc(label)+'"><title>'+esc(label)+'</title><circle class="map-cluster" cx="'+round(x)+'" cy="'+round(y)+'" r="'+round(r)+'" stroke-width="'+round(2*u)+'"/>'+
    '<text x="'+round(x)+'" y="'+round(y)+'" dy=".36em" font-size="'+round((small?10:11.5)*u)+'">'+n+'</text></g>';
  }).join('');
  const shown=items.length-hidden;
  host.querySelector('#mapCount').textContent=say('Xaritada {n} ta manzil|{n} places on the map|На карте мест: {n}').replace('{n}',shown)+
   (hidden?' · '+say('koordinatasi yo‘q: {n}|without coordinates: {n}|без координат: {n}').replace('{n}',hidden):'');
 }
 const placeHref=id=>(typeof cardURL==='function'?cardURL('manzil',id).pathname:'/manzil/'+id);
 function openCluster(group){
  if(!group)return;
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for(const [,at] of group.list){x0=Math.min(x0,at[0]);x1=Math.max(x1,at[0]);y0=Math.min(y0,at[1]);y1=Math.max(y1,at[1])}
  const spread=Math.max(x1-x0,y1-y0),u=unit();
  // Markers that would still overlap at the closest zoom are listed by name instead.
  if(spread<40*D.w/maxScale/Math.max(svg.clientWidth,1)||scale()>=maxScale*.98||group.list.length<=3&&spread<60*u){pick(group.list.map(([p])=>p));return}
  pick(null);
  zoomTo([x0,y0,x1,y1],Math.max(spread*.35,24*D.w/maxScale/8));
 }
 function pick(list){
  const box=host.querySelector('#mapPicked');
  box.hidden=!list;
  if(!list){box.innerHTML='';return}
  box.innerHTML='<div class="map-picked-head"><strong>'+esc(say('Shu yerda|At this point|В этой точке'))+' · '+list.length+'</strong><button type="button" data-mapclose aria-label="'+esc(say('Yopish|Close|Закрыть'))+'">×</button></div><ul>'+
   list.map(p=>'<li><a href="'+esc(placeHref(p.id))+'" data-place="'+p.id+'">'+esc(say(p.name))+'</a></li>').join('')+'</ul>';
 }
 function texts(){
  if(!svg)return;
  svg.setAttribute('aria-label',say('O‘zbekiston xaritasi: manzillar|Map of Uzbekistan with places|Карта Узбекистана с местами'));
  const names={in:'Yaqinlashtirish|Zoom in|Приблизить',out:'Uzoqlashtirish|Zoom out|Отдалить',reset:'Butun xarita|Whole map|Вся карта'};
  for(const b of host.querySelectorAll('[data-mapzoom]')){b.setAttribute('aria-label',say(names[b.dataset.mapzoom]));b.title=say(names[b.dataset.mapzoom])}
  host.querySelector('[data-mapzoom=reset]').textContent=say(names.reset);
  host.querySelector('.map-note').textContent=say('Nuqtani bossangiz manzil ochiladi, raqamli doira esa yaqinlashtiradi. Hududni bosib ham yaqinlashtirish mumkin. Koordinatasi ma’lum bo‘lmagan manzillar faqat quyidagi ro‘yxatda.|Select a point to open the place; a numbered circle zooms in. You can also select a region to zoom. Places without known coordinates appear only in the list below.|Нажмите на точку, чтобы открыть место; круг с числом приближает карту. Регион тоже можно нажать для приближения. Места без известных координат есть только в списке ниже.');
  D.regions.forEach((r,i)=>{
   const path=svg.querySelector('[data-mapregion="'+i+'"]');
   path.innerHTML='<title>'+esc(regionName(i))+'</title>';
  });
 }
 window.SayrMap={
  locator,
  // Called with the filtered list when the map is switched on, and with null when it is off.
  show(list){
   build();
   if(!host)return;
   const opening=host.hidden&&!!list;
   host.hidden=!list;
   items=list;
   if(!list){pick(null);return}
   if(opening){view={...full};svg.setAttribute('viewBox','0 0 '+D.w+' '+D.h);svg.classList.remove('zoomed');texts()}
   pick(null);
   draw();
  },
  language(){
   if(!svg||!host||host.hidden)return;
   texts();pick(null);draw();
  }
 };
})();
