'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const shapes={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 3l-1 1m2 7a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21l1-1"/>',
 expand:'<path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/>',
 sliders:'<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',
 play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',
 imageFrame:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 5-6 4 5"/>',
 bed:'<path d="M3 19V5m18 14v-7a3 3 0 0 0-3-3h-7v6m-8 0h18"/><circle cx="7" cy="10" r="2"/>',
 meal:'<path d="M4 3v5a3 3 0 0 0 6 0V3M7 3v18m12 0V3c-4 2-5 6-5 10h5"/>',
 homeStay:'<path d="m2 11 10-8 10 8M5 9v12h14V9m-9 12v-8h4v8"/>',
 mountain:'<path d="m2 19 7-14 5 10 3-6 5 10H2ZM6.5 10l2.5 2 2.5-2"/>',
 leaf:'<path d="M20 3c-1 2-4 2-8 2a8 8 0 1 0 8 8c1-3 1-6 0-10ZM3 21l11-11"/>',
 bus:'<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 7h16M4 13h16M7 16h1m8 0h1M7 19v2m10-2v2"/>',
 wallet:'<path d="M4 7a2 2 0 0 1 0-4h13v4M2 5v13a2 2 0 0 0 2 2h17V7H4m17 4h-5a2.5 2.5 0 0 0 0 5h5"/>',
 bag:'<path d="M5 7h14l2 14H3L5 7Zm4 2V6a3 3 0 0 1 6 0v3"/>',
 people:'<circle cx="8" cy="8" r="3"/><path d="M2 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m2-15a3 3 0 1 1 0 6m1 3a5 5 0 0 1 5 5v1"/>',
 access:'<circle cx="12" cy="4" r="2"/><path d="m3 8 9 2 9-2m-9 2v5m-5 6 5-6 5 6"/>',
 external:'<path d="M14 4h6v6M20 4 9 15M10 5H4v15h15v-6"/>',
 history:'<path d="M3 11a9 9 0 1 1 2.1 7M3 5v6h6M12 7v5l3.5 2"/>',
 eye:'<path d="M2 12c1.6-3.9 5.5-7 10-7s8.4 3.1 10 7c-1.6 3.9-5.5 7-10 7S3.6 15.9 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 pin:'<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.7 7.3-3 6.4-6.4 3 3-6.4Z"/>',
 heart:'<path d="M12 21 3.6 12.7C-1.3 7.3 5.8-.8 12 5.9 18.2-.8 25.3 7.3 20.4 12.7Z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',
 left:'<path d="m14.8 5.7-6.3 6.3 6.3 6.3"/>',right:'<path d="m9.2 5.7 6.3 6.3-6.3 6.3"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 clock:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6v6l4 2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 check:'<path d="m4.5 12 5 5 10-10"/>',
 map:'<path d="m2.5 5 6-2 7 2 6-2v16l-6 2-7-2-6 2Zm6-2v16m7 2V5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M7.5 3v4m9-4v4"/>',
 moon:'<path d="M20.9 13.1a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z"/>',
 sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 train:'<rect x="5" y="2.5" width="14" height="16" rx="3.5"/><path d="M5 11h14M12 3v8M8 18.5l-2.8 3M16 18.5l2.8 3M9 15h.1M15 15h.1"/>',
 camera:'<path d="M3 6.5h4L9 4h6l2 2.5h4a1 1 0 011 1v11a1 1 0 01-1 1H3a1 1 0 01-1-1v-11a1 1 0 011-1Z"/><circle cx="12" cy="13" r="4"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>'
};
function icon(k,n=20){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[k]+'</svg>'}
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('sayr-'+k))??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem('sayr-'+k,JSON.stringify(v));return true}catch{return false}};
let lang=read('lang',0),saved=read('list',[]),slide=0,expanded=false,interest=0,selected=-1,returnView=null;
lang=preferredLanguage(lang,new URLSearchParams(location.search));
const lookup=new Map([...places,...(window.hiddenPlaces||[])].map(p=>[p.id,p]));
// Resolve previously stored group references without adding another directory card.
const canonicalId=id=>id===5?kalonIds[0]:(typeof mergedIds==='object'&&mergedIds[id])||id;
const byId=id=>lookup.get(canonicalId(id));
const savedPlaces=list=>Array.isArray(list)?[...new Set(list.flatMap(id=>id===5?kalonIds:[canonicalId(id)]).filter(id=>byId(id)&&window.sayrEdits?.place?.[id]!==null))]:[];
saved=savedPlaces(saved);
// Convert only displayed Uzbek text. Stored IDs, map searches and source URLs stay unchanged.
const newLetters={O:'Ö',o:'ö',G:'Ğ',g:'ğ',S:'Ş',s:'ş',C:'Ç',c:'ç'};
function newAlphabet(text){
 return text.replace(/Tashkent City Park|IT School|Eko fish|[og][‘’ʻʼ'\x60]|sh|ch|[‘’ʻʼ']/gi,part=>{
  if(part.length>2)return part; // Keep foreign trade names intact.
  return part.length===1?'ʼ':newLetters[part[0]];
 });
}
function tr(text){
 const parts=text.split('|');
 if(lang===NEW_UZ||lang===CYR_UZ)return uzDisplay(parts[0]);
 return dictionary()?translateUI(parts):(parts[lang>CYR_UZ?1:lang]??parts[0]);
}
// In the revised alphabet Ş and Ç follow S, before T. Ö and Ğ are distinct letters.
const alphabet='abcdefgğhijklmnoöpqrsşçtuvwxyz'; // Include C and W for foreign names.
const weights=new Map([...alphabet].map((letter,i)=>[letter,String.fromCharCode(65+i)]));
function alphabetKey(s){
 return [...newAlphabet(s).toLowerCase()].map(c=>weights.get(c)??(/[0-9]/.test(c)?c:'')).join('');
}
const compareKeys=(a,b)=>a===b?0:a<b?-1:1;
const sorters=languages.map(language=>new Intl.Collator(language,{numeric:true,sensitivity:'base',ignorePunctuation:true}));
const compareLabels=(a,b)=>lang===NEW_UZ?compareKeys(alphabetKey(a),alphabetKey(b)):sorters[lang].compare(a,b);
const txt={
 market:'Xizmatlar|Services|Услуги',home:'Bosh sahifa|Home|Главная',destinations:'Manzillar|Destinations|Места',routes:'Yo‘nalishlar|Itineraries|Маршруты',tips:'Maslahatlar|Travel tips|Советы',
 popular:'Mashhur manzillar|Popular destinations|Популярные места',all:'Barchasini ko‘rish|View all|Смотреть все',allHead:'Barcha manzillar|All destinations|Все места',
 travel:'Sayohat yo‘nalishlari|Suggested itineraries|Маршруты путешествий',help:'Sayohat uchun maslahatlar|Travel tips|Советы путешественникам',
 title:'O‘zbekiston bo‘ylab sayohat qo‘llanmasi|Travel guide to Uzbekistan|Путеводитель по Узбекистану',
 saved:'Saqlanganlar|Saved|Избранное',save:'Saqlash|Save|Сохранить',unsave:'Ro‘yxatdan olib tashlash|Remove from saved|Убрать из избранного',
 query:'Qayerga bormoqchisiz?|Where do you want to go?|Куда вы хотите поехать?',submit:'Qidirish|Search|Найти',region:'Barcha hududlar|All regions|Все регионы',
 close:'Yopish|Close|Закрыть',clear:'Tozalash|Reset|Сбросить',
 time:'Tavsiya etilgan vaqt|Suggested visit|Время на осмотр', hrs:'soat|h|ч', type:'Sayohat turi|Interest|Категория', 
 map:'Xaritada ko‘rish|View on map|На карте', source:'Manba|Source|Источник',
 illustration:'Bosh sahifada 14 hududdan 16 ta manzil namoyish etiladi. Surat manbasini ko‘rish uchun manzil nomini bosing.|The slideshow shows 16 places across all 14 regions. Select a place name for the photo credit.|В слайд-шоу представлены 16 мест из 14 регионов. Нажмите на название места, чтобы увидеть источник фотографии.',
 menu:'Menyu|Menu|Меню',back:'Ortga|Back|Назад',savedNow:'Saqlandi|Saved|Добавлено',removed:'Ro‘yxatdan olib tashlandi|Removed from saved|Удалено из избранного',
 none:'Manzil topilmadi|No places found|Ничего не найдено',hint:'Boshqa joy nomini kiriting yoki filtrlarni tozalang.|Try a different place name or reset the filters.|Измените название или сбросьте фильтры.',
 noSave:'Hali manzil saqlanmagan|No places saved yet|Пока нет избранных мест',start:'Manzilni sayohat rejangizga qo‘shish uchun yurakchani bosing.|Tap the heart on a place to add it to your itinerary.|Нажмите на сердечко, чтобы добавить место в маршрут.',
 day:'kun|day|день',days:'kun|days|дня',dn:'kun|Day|День',download:'Rejani yuklab olish|Download itinerary|Скачать план',
 plan:'Sayohat rejam|My itinerary|Мой маршрут', suggest:'Tavsiya etilgan reja|Suggested plan|Примерный план',addAll:'Manzillarni saqlash|Save these places|Сохранить места',
 listNote:'Manzillarni safar tartibida joylashtiring. Ro‘yxat shu brauzerda saqlanadi.|Arrange places in visiting order. This list is saved in this browser.|Расположите места по порядку посещения. Список сохраняется в этом браузере.',
 temporary:'Brauzer ro‘yxatni saqlay olmadi. Sahifani yopishdan oldin rejani yuklab oling.|Storage is unavailable. Download your plan before leaving this page.|Хранилище недоступно. Скачайте план перед закрытием страницы.'
};
const t=k=>tr(txt[k]);
const pinName=p=>p.entry?area(p):p.region===3?tr(regions[p.region]):tr(p.city)===tr(regions[p.region])?tr(p.city):tr(p.city)+', '+tr(regions[p.region]);
const mapDestination=p=>p.coordinates||p.map+', Uzbekistan';
const mapUrl=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapDestination(p));
const duration=p=>p.hours+' '+t('hrs');
const galleryOf=p=>[imageCatalog[p.id],...(imageSets[p.id]||[])].filter(row=>row[0]!=='n');
const photoCount=p=>imageCatalog[p.id][0]==='n'?0:1+(imageSets[p.id]?.length||0);
// The gallery, card and saved thumbnail share one logical order and credit.
const shotKey=(p,n=0)=>String(p.id)+(n?'-'+n:'');
function photo(p,n=0){
 if(n===0&&p.cmsPhoto)return p.cmsPhoto;
 const key=shotKey(p,n);
 if(p.extra?.photo&&n===p.extra.slot)return '/api/market?destination='+p.id+'&v='+p.extra.revision;
 return 'assets/d/'+(photoFiles[key]||key+'.webp');
}
// Published photos may have a 640 px card version (assets/t) and a hero version up to 1920 px (assets/h).
const sizedKey=(p,n)=>!p.cmsPhoto&&!(p.extra?.photo&&n===p.extra.slot)?shotKey(p,n):'';
const cardVersion=(p,n=0)=>typeof photoThumbs==='object'&&photoThumbs[sizedKey(p,n)]?'assets/t/'+photoFiles[shotKey(p,n)].replace(/\.\w+$/,'.webp'):'';
const wideVersion=(p,n=0)=>typeof photoWide==='object'&&photoWide[sizedKey(p,n)]?'assets/h/'+photoFiles[shotKey(p,n)].replace(/\.\w+$/,'.webp'):'';
// Card and strip pictures: the small version by default, the full one on large or dense screens.
function cardSource(p,n=0,sizes='(max-width:560px) calc(50vw - 22px), (max-width:1100px) 31vw, 340px'){
 const small=cardVersion(p,n),width=photoSize[shotKey(p,n)]?.[0];
 return small&&width>640?'src="'+small+'" srcset="'+small+' 640w, '+photo(p,n)+' '+width+'w" sizes="'+sizes+'"':'src="'+(small||photo(p,n))+'"';
}
function photoFormat(p){
 if(!photoCount(p))return 'none';
 if(imageCatalog[p.id][0]==='b')return 'register';
 return Math.min(...photoSize[p.id])>=360?'large':'compact';
}
function naturalBounds(p,n=0){
 const [width,height]=photoSize[shotKey(p,n)];
 return '--source-w:'+width+'px;--source-h:'+height+'px';
}
const photoNotes={
 1023:'Ziyoratgoh ichidagi yo‘l|Path through the pilgrimage site|Дорога на территории святыни',
 1059:'Ziyoratgohdagi masjid kirishi|Mosque entrance at the shrine|Вход в мечеть у святыни'
};
const escPhoto=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const photoLink=(url,label)=>'<a href="'+escPhoto(url)+'" target="_blank" rel="noopener noreferrer">'+escPhoto(label)+'</a>';
const photoSearch=p=>photoLink('https://www.google.com/search?tbm=isch&q='+encodeURIComponent([p.name.split('|')[0],p.district,regions[p.region].split('|')[0],'Uzbekistan'].filter(Boolean).join(' ')),tr('Suratlarni izlash|Search for photos|Найти фотографии'));
const photoName=(n,count)=>tr('Surat|Photo|Фото')+' '+(n+1)+' / '+count;
function imageCredit(p,n=0){
 const row=galleryOf(p)[n];
 if(!row)return '';
 const [kind,src,credit,license,rights]=row;
 let ref;
 if(kind==='b'){
  const no=webLanguage()==='uz'?credit+uzDisplay('-qator'):tr('|Row |Строка ')+credit;
  ref=photoLink(sourceLinks[0]+'#page='+src,tr('Turizm reyestri|Tourism register|Реестр туризма')+' · '+no+' · PDF');
 }else if(kind==='w'&&license){
  ref=escPhoto(credit)+' · '+photoLink(src,'Wikimedia Commons')+' · '+(rights?photoLink(rights,license):escPhoto(license));
 }else{
  const target=credit==='local'?photo(p,n):credit||src;
  ref=photoLink(target,new URL(src).hostname.replace(/^www\./,''));
  if(credit==='local')ref+=' · '+tr('Saytdagi nusxa|Local copy|Копия на сайте');
 }
 if(n===0&&photoNotes[p.id])ref=tr(photoNotes[p.id])+' · '+ref;
 return '<div class="image-source">'+photoName(n,photoCount(p))+' · '+ref+'</div>';
}
function imageHeader(p){
 const entries=galleryOf(p),total=entries.length;
 if(!total)return '<div class="place-media no-image">'+icon('camera',27)+'<div>'+tr('Bu manzilning tasdiqlangan surati hozircha yo‘q.|No verified photo of this place is available yet.|Проверенного фото этого места пока нет.')+' '+photoSearch(p)+'</div></div>';
 const name=escPhoto(tr(p.name));
 if(entries[0][0]==='b'){
  return '<figure class="place-media media-b"><img src="'+photo(p)+'" alt="'+name+'"><figcaption><strong>'+tr('Reyestrdagi surat|Register photo|Фото из реестра')+'</strong><span>'+photoSearch(p)+'</span></figcaption></figure>';
 }
 const expand=tr('Suratni to‘liq ko‘rish|Show full photo|Показать снимок целиком');
 const zoom='<button type="button" data-full-photo aria-label="'+expand+'" aria-expanded="false" class="full-photo" style="--fill:url('+photo(p)+')"><img src="'+photo(p)+'" alt="'+name+'" style="'+naturalBounds(p)+'" class="detailpic"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5"/></svg></span></button>';
 if(total===1)return zoom;
 const nav=(step,direction,label)=>'<button data-step="'+step+'" class="photo-step '+direction+'" aria-label="'+label+'">'+icon(direction,22)+'</button>';
 const strip=entries.map((item,j)=>'<button data-shot="'+j+'" aria-pressed="'+(j===0)+'" aria-label="'+photoName(j,total)+'"><img src="'+photo(p,j)+'" alt="" decoding="async"></button>').join('');
 return '<div class="gallery" data-gallery="'+p.id+'" data-index="0" role="group" aria-label="'+tr('Suratlar|Photos|Фотографии')+' · '+name+'"><div class="gallery-stage">'+zoom+
  nav(-1,'left',tr('Oldingi surat|Previous photo|Предыдущее фото'))+nav(1,'right',tr('Keyingi surat|Next photo|Следующее фото'))+
  '<span class="photo-meter" aria-live="polite" aria-atomic="true">1 / '+total+'</span></div><div class="photo-strip">'+strip+'</div></div>';
}
function pickPhoto(g,n){
 const p=byId(+g.dataset.gallery),total=photoCount(p);
 const j=(n+total)%total;
 if(j===+g.dataset.index)return;
 g.dataset.index=j;
 const img=g.querySelector('.detailpic');
 img.alt=tr(p.name)+' · '+photoName(j,total);
 const registry=galleryOf(p)[j][0]==='b';
 const zoom=g.querySelector('.full-photo');
 zoom.style.setProperty('--fill','url('+photo(p,j)+')');
 zoom.classList.toggle('small-photo',registry);
 zoom.setAttribute('aria-disabled',String(registry));
 if(registry){
  zoom.setAttribute('aria-expanded','false');
  zoom.setAttribute('aria-label',tr('Reyestrdagi surat|Register photo|Фото из реестра'));
 }else if(zoom.getAttribute('aria-expanded')==='false'){
  zoom.setAttribute('aria-label',tr('Suratni to‘liq ko‘rish|Show full photo|Показать снимок целиком'));
 }
 img.setAttribute('style',naturalBounds(p,j));
 img.src=photo(p,j);
 g.querySelector('.photo-meter').textContent=(j+1)+' / '+total;
 const strip=g.querySelector('.photo-strip');
 for(const el of strip.children)el.setAttribute('aria-pressed',String(+el.dataset.shot===j));
 const item=strip.children[j];
 strip.scrollLeft=item.offsetLeft+item.offsetWidth/2-strip.clientWidth/2;
 inside.querySelector('.image-source').outerHTML=imageCredit(p,j);
}
const galleryHosts=[$('#modal'),$('#placePage')];
for(const host of galleryHosts)host.addEventListener('keydown',e=>{
 if(e.target.closest?.('input,select,textarea'))return;
 const g=inside.querySelector('.gallery');
 if(!g||e.altKey||e.metaKey||e.ctrlKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 pickPhoto(g,+g.dataset.index+(e.key==='ArrowLeft'?-1:1));
 if(e.target.closest('[data-shot]'))g.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
});
let swipe;
for(const host of galleryHosts)host.addEventListener('touchstart',e=>{
 const g=e.target.closest('.gallery-stage')?.closest('.gallery');
 swipe=g&&e.touches.length===1?{g,x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
},{passive:true});
for(const host of galleryHosts)host.addEventListener('touchend',e=>{
 const s=swipe;swipe=null;
 if(!s||e.touches.length)return;
 const dx=e.changedTouches[0].clientX-s.x,dy=e.changedTouches[0].clientY-s.y;
 if(Math.abs(dx)>42&&Math.abs(dx)>1.4*Math.abs(dy))pickPhoto(s.g,+s.g.dataset.index+(dx<0?1:-1));
},{passive:true});
const phonetics={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ъ:'',ь:'',ы:'i',э:'e',ю:'yu',я:'ya',ў:'o',қ:'q',ғ:'g',ҳ:'h'};
const norm=s=>s.normalize('NFC').toLowerCase().replace(/(^|[\sаеёиоуўэюя])е/g,'$1ye').replace(/ş/g,'sh').replace(/ç/g,'ch')
 .replace(/[а-яёқўғҳ]/g,c=>phonetics[c]).normalize('NFKD').replace(/[^a-z0-9]/g,'');
const loose=s=>s.replace(/kh/g,'h').replace(/x/g,'h').replace(/q/g,'k');
// A qualifier such as “shahri” or “tumani” restricts the area even in a longer query.
const regionNames=new Map(),districtNames=new Map();
const geoKey=s=>loose(norm(s));
const geographicWords={shahar:'city',shahri:'city',shaxar:'city',shaxri:'city',city:'city',gorod:'city',
 tuman:'district',tumani:'district',district:'district',rayon:'district',
 viloyat:'region',viloyati:'region',region:'region',oblast:'region'};
function rememberArea(map,name,id){
 const key=geoKey(name);
 if(!map.has(key))map.set(key,new Set());
 map.get(key).add(id);
}
regions.forEach((names,i)=>{
 for(const value of names.split('|')){
  const base=value.replace(/\s+(viloyati|shahri|Region|City|область)$/i,'');
  rememberArea(regionNames,base,i);
  if(i===3)rememberArea(districtNames,'city '+base,'capital');
 }
});
for(const p of places){
 if(!p.district||p.district==='Toshkent shahri')continue;
 const base=p.district.replace(/ (tumani|shahri)$/,'');
 const kind=p.district.endsWith('shahri')?'city':'district';
 const aliases=regions[p.region].split('|');
 const choices=base===aliases[0]?aliases:[base];
 if(kind==='city'&&!p.entry&&geoKey(p.city.split('|')[0])===geoKey(base))choices.push(...p.city.split('|'));
 for(const v of choices)rememberArea(districtNames,kind+' '+v,p.district);
}
function parseSearch(q){
 const pieces=q.split(/[\s,;]+/).map(norm).filter(Boolean);
 const areas=[],used=new Set();
 for(let i=0;i<pieces.length;i++){
  const kind=geographicWords[pieces[i]];
  if(typeof kind!=='string')continue;
  const prefix=pieces[i]==='gorod'&&i===0;
  for(let size=3;size>0;size--){
   const start=prefix?i+1:i-size,end=start+size;
   if(start<0||end>pieces.length)continue;
   const name=pieces.slice(start,end).join('');
   const ids=kind==='region'?regionNames.get(geoKey(name)):districtNames.get(geoKey(kind+name));
   if(!ids){
    // Avoid matching an entire province when a district isn't listed.
    if(size===1&&kind==='district'&&regionNames.has(geoKey(name)))areas.push(p=>geoKey(p.district)===geoKey(name+' tumani'));
    continue;
   }
   // Tashkent Region and the capital have separate entries in the registry.
   if(kind==='region'&&ids.has(1))areas.push(p=>p.region===1);
   else if(kind==='region')areas.push(p=>ids.has(p.region));
   else if(ids.has('capital'))areas.push(p=>p.region===3);
   else areas.push(p=>ids.has(p.district));
   for(let j=start;j<end;j++)used.add(j);
   used.add(i);
   break;
  }
 }
 const words=pieces.filter((w,i)=>!used.has(i)&&!['uzbekistan','ozbekiston'].includes(w));
 return {areas,words};
}
// Keep event names, inflected names and branded sites searchable alongside their registry entries.
const localTerms={
 12:'Bobur bog‘ida gullar sayli|Gullar festivali|Gul bayrami|Gullar bayrami|Namangan xalqaro gullar festivali|Flower Festival at Bobur Park|Праздник цветов в парке Бабура|Namangan flower festival',
 2166400584:'Miraki Gardens|Miraki Garden|Miroqi Gardens|Miraki bog‘lari|Мираки Гарденс',
 3:'Ichanqal’a|Ichan kal’a|Itchan Kala',6:'Oq Saroy|Ak Saray|Aksaray',60:'Sangardak sharsharasi|Sangardak waterfall',
 6434:'Imom Buxoriy|Imom al Buxoriy ziyoratgohi',20260317:'Islom sivilizatsiya markazi|Islom tamadduni markazi'
};
function routeQuery(input){
 const clean=searchText(input).trim().replace(/[?.!]+$/,'').replace(/\s+/g,' ');
 const suffix=clean.match(/^(.+?)(?:dan|дан)\s+(.+?)(?:ga|ka|qa|га|ка|қа)(?:\s+(.+))?$/iu);
 const pair=clean.match(/^(.+?)\s*(?:→|->|—|–|\s-\s|\sto\s)\s*(.+)$/iu);
 const match=suffix||pair;
 if(!match)return null;
 const key=s=>{const word=geoKey(s);return ({samarkand:'samarkand',bukhara:'buhoro',buhara:'buhoro',tashkent:'toshkent',karshi:'karshi',hiva:'hiva',fergana:'fargona',urgench:'urganch',termez:'termiz',chimgan:'chimyon'})[word]||word};
 const from=key(match[1]),to=key(match[2]);
 return from&&to?{from,to,key,origin:match[1],destination:match[2],extra:norm(match[3]||'')}:null;
}
const index=places.map(p=>{
 const variants=p.name.split('|'),title=norm(variants[0]);
 const aliases=localTerms[p.id]||'';
 const cyrName=cyrillic(variants[0]);
 const names=[...variants,cyrName,p.alias,...aliases.split('|')].map(norm).join(' ');
 const fields=[p.name,cyrName,p.alias,aliases,p.city,p.district,regions[p.region],p.map,p.address,p.tags,...p.cats.map(c=>categories[c])].filter(Boolean);
 const hay=fields.flatMap(s=>s.split(/[|,\s]+/)).map(norm).join(' ');
 p.sortNames=[variants[0],variants[1]||variants[0],variants[2]||variants[0],alphabetKey(variants[0]),cyrName];
 return {p,title,names,hay,flex:loose(hay)};
});
// A full monument name should not match an unrelated address such as Bog‘chakalon.
const monumentNames=new Map(kalonIds.flatMap(id=>byId(id).name.split('|').map(name=>[norm(name),id])));
monumentNames.set(norm('Kalon masjidi'),kalonIds[1]);
monumentNames.set(norm('Kalon minorasi'),kalonIds[0]);
function match(q,cat=0,reg=-1,local=''){
 q=searchText(q);
 if(q.trim()&&!norm(q)&&/\p{L}/u.test(q))return [];
 const full=norm(q),monument=monumentNames.get(full);
 const {areas,words}=parseSearch(q);
 const preferred=regionNames.get(geoKey(full));
 const list=[];
 for(const {p,title,names,hay,flex} of index){
  if(monument&&p.id!==monument)continue;
  if(cat&&!p.cats.includes(cat)||reg>=0&&p.region!==reg||local&&local!==p.region+'-'+p.district)continue;
  if(!areas.every(test=>test(p)))continue;
  if(!words.every(w=>hay.includes(w)||(w.length>2&&flex.includes(loose(w)))||(w.length>5&&title.includes(w))))continue;
  const score=!full?0:title===full?6:preferred?.has(p.region)?5:title.startsWith(full)?4:title.includes(full)?3:names.includes(full)?2:words.length&&words.every(w=>names.includes(w))?1:0;
  list.push({p,score});
 }
 if(full)list.sort((a,b)=>b.score-a.score);
 return list.map(item=>item.p);
}

const heroSlides=[
 {id:kalonIds[0], photoIndex:5, position:'85% 12%'},
 {id:2, photoIndex:0, position:'64% 53%'},
 {id:3, photoIndex:7, position:'69% 19%'},
 {id:1, photoIndex:6, position:'56% 71%'},
 {id:4, photoIndex:5, position:'53% 58%'},
 {id:6, photoIndex:0, position:'50% 50%', frame:'palace'},
 {id:7, photoIndex:6, position:'33% 53%'},
 {id:41, photoIndex:6, position:'48% 69%'},
 {id:9, photoIndex:6, position:'59% 43%'},
 {id:10, photoIndex:6, position:'61% 51%'},
 {id:50, photoIndex:6, position:'68% 52%'},
 {id:12, photoIndex:0, position:'58% 56%', label:'Bobur bog‘ida gullar sayli|Flower Festival at Bobur Park|Праздник цветов в парке Бабура'},
 {id:13, photoIndex:5, position:'72% 23%'},
 {id:60, photoIndex:6, position:'80% 68%'},
 {id:6434, photoIndex:7, position:'54% 41%'},
 {id:20260317, photoIndex:4, position:'58% 18%'}
];
// Keep each saved identifier independent of the order of the cards on the page.
if(window.sayrEdits?.slides?.main)heroSlides.splice(0,heroSlides.length,...window.sayrEdits.slides.main.items);
const featured=(window.sayrEdits?.slides?.main?heroSlides.map(s=>s.id):[1,2,3,4,34,21,25,60,...kalonIds]).map(byId);
const query=$('#query'),term=$('#term'),region=$('#region'),type=$('#type'),modal=$('#modal'),dialogBody=$('#inside'),pageBody=$('#placePage');
// A place opened by its own address is drawn in the page. Dialog helpers write to whichever is active.
let inside=dialogBody,pageMode=false,pagePlace=null;
$$('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const slideDelay=(window.sayrEdits?.slides?.main?.seconds||5)*1000;
const reduceMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
let paused=!!reduceMotion?.matches,heroVisible=true,slideTimer,upcoming,requestedSlide=0;
const wrapSlide=i=>(i+heroSlides.length)%heroSlides.length;
const slideFile=i=>photo(byId(heroSlides[i].id),heroSlides[i].photoIndex);
const viewer=$('#slideViewer');
function heroCredit(p){
 const item=heroSlides.find(s=>p.id===s.id);
 if(!item)return '';
 const [kind,url,author,license,rights]=galleryOf(p)[item.photoIndex];
 if(kind==='w'){
  const note=tr('Bosh sahifadagi surat (veb uchun kichraytirilgan)|Cover photo (resized for the web)|Фото на главной (уменьшено для сайта)');
  return '<div class="image-source">'+note+' · '+photoLink(url,author)+' · '+photoLink(rights,license)+'</div>';
 }
 return '<div class="image-source">'+tr('Bosh sahifadagi surat|Cover photo|Фото на главной')+' · '+photoLink(url,new URL(url).hostname.replace(/^www\./,''))+'</div>';
}
const slideTitle=i=>tr(heroSlides[i].label||byId(heroSlides[i].id).name);
function updateSky(){
 const p=byId(heroSlides[slide].id);
 const pin=$('#pin'),progress=$('#progress'),play=$('#playSlides');
 pin.innerHTML=icon('pin',20)+'<span>'+slideTitle(slide)+'<small>'+tr(regions[p.region])+'</small></span>';
 pin.dataset.place=p.id;
 pin.setAttribute('aria-live',paused?'polite':'off');
 $('#slideNumber').innerHTML='<b>'+String(slide+1).padStart(2,'0')+'</b> / '+heroSlides.length;
 progress.setAttribute('aria-label',tr('Manzillar|Destinations|Места'));
 const zoom=tr('Suratni kattalashtirish|Enlarge photo|Увеличить фото');
 $('#expandSlide').setAttribute('aria-label',zoom+' · '+slideTitle(slide));
 if(viewer.open)updateViewer();
 const picker=$('#slideSelect');
 if(picker?.dataset){
  picker.setAttribute('aria-label',tr('Slaydni tanlang|Choose a slide|Выберите слайд'));
  if(picker.dataset.locale!==languageCode()){
   picker.innerHTML=heroSlides.map((_,i)=>'<option value="'+i+'">'+(i+1)+' / '+heroSlides.length+' · '+escPhoto(slideTitle(i))+'</option>').join('');
   picker.dataset.locale=languageCode();picker.onchange=()=>setSlide(+picker.value);
  }
  picker.value=String(slide);
 }
 if(!progress.firstElementChild)progress.innerHTML=heroSlides.map((_,i)=>'<button type="button" data-slide="'+i+'"></button>').join('');
 $$('#progress button').forEach((button,i)=>{
  const place=byId(heroSlides[i].id);
  button.title=slideTitle(i)+' · '+tr(regions[place.region]);
  button.setAttribute('aria-label',button.title);
  button.setAttribute('aria-pressed',String(i===slide));
 });
 play.title=paused?tr('Slaydlarni davom ettirish|Resume slideshow|Продолжить показ'):tr('Slaydlarni to‘xtatish|Pause slideshow|Приостановить показ');
 play.setAttribute('aria-label',play.title);
 play.innerHTML=icon(paused?'play':'pause',17);
}
// Keep the current scene visible until its successor has decoded, including on slow connections.
function loadScene(index){
 const img=new Image();
 img.alt='';
 const {frame,position}=heroSlides[index];
 if(frame!=='whole')img.style.objectPosition=position;
 const place=byId(heroSlides[index].id),wide=wideVersion(place,heroSlides[index].photoIndex);
 if(wide){img.sizes='100vw';img.srcset=slideFile(index)+' '+photoSize[shotKey(place,heroSlides[index].photoIndex)][0]+'w, '+wide+' 1920w'}
 img.src=slideFile(index);
 // Keep the full palace gate clear of the title, without changing the gallery image.
 const layer=frame?document.createElement('span'):img;
 layer.className=frame?'scene '+frame:'scene';
 if(frame){
  layer.style.setProperty('--landscape','url("'+img.src+'")');
  layer.append(img);
 }
 return {index,img,layer};
}
function scheduleSlide(){
 clearTimeout(slideTimer);
 if(pageMode||paused||viewer.open||!heroVisible||document.hidden)return;
 const next=wrapSlide(slide+1);
 if(upcoming?.index!==next)upcoming=loadScene(next);
 slideTimer=setTimeout(()=>{
  if(document.querySelector('dialog[open]'))scheduleSlide();
  else setSlide(next);
 },slideDelay);
}
async function setSlide(i){
 clearTimeout(slideTimer);
 const next=requestedSlide=wrapSlide(i);
 if(next===slide){scheduleSlide();return}
 const {img,layer}=upcoming?.index===next?upcoming:loadScene(next);
 try{await img.decode()}catch{
  if(requestedSlide===next){
   upcoming=null;
   if(!paused&&!viewer.open&&heroVisible&&!document.hidden)slideTimer=setTimeout(()=>setSlide(next+1),slideDelay);
  }
  return;
 }
 if(next!==requestedSlide||next===slide)return;
 upcoming=null;
 const holder=$('.panoramas');
 // Retain only the two layers used in the crossfade.
 holder.querySelector('.scene:not(.active)')?.remove();
 const previous=holder.querySelector('.active');
 holder.append(layer);
 layer.getBoundingClientRect();
 previous.classList.remove('active');
 layer.classList.add('active');
 slide=next;
 updateSky();
 scheduleSlide();
}
function updateViewer(){
 const img=$('#viewerPhoto');
 img.src=slideFile(slide);
 img.alt=slideTitle(slide);
 $('#viewerTitle').textContent=slideTitle(slide)+' · '+tr(regions[byId(heroSlides[slide].id).region])+'  ('+(slide+1)+' / '+heroSlides.length+')';
 $('#viewerPrev').setAttribute('aria-label',$('#prev').getAttribute('aria-label'));
 $('#viewerNext').setAttribute('aria-label',$('#next').getAttribute('aria-label'));
 $('#viewerClose').setAttribute('aria-label',t('close'));
}
function startSlideshow(){
 const openViewer=()=>{
  closeMenus();
  requestedSlide=slide;
  clearTimeout(slideTimer);
  updateViewer();
  viewer.showModal();
  document.body.classList.add('locked');
 };
 if(heroSlides[0].frame!=='whole')$('.scene').style.objectPosition=heroSlides[0].position;
 if(heroSlides[0].frame){
  const first=$('.scene'),layer=document.createElement('span');
  layer.className='scene active '+heroSlides[0].frame;
  layer.style.setProperty('--landscape','url("'+first.src+'")');
  first.replaceWith(layer);first.className='';layer.append(first);
 }
 $('#expandSlide').onclick=openViewer;
 $('#viewerPrev').onclick=()=>setSlide(requestedSlide-1);
 $('#viewerNext').onclick=()=>setSlide(requestedSlide+1);
 $('#viewerClose').onclick=()=>viewer.close();
 viewer.onclose=()=>{
  document.body.classList.remove('locked');
  scheduleSlide();
 };
 viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   setSlide(requestedSlide+(e.key==='ArrowLeft'?-1:1));
  }
 };
 let firstTouch;
 viewer.addEventListener('touchstart',e=>{firstTouch=e.touches.length===1?e.touches[0]:null},{passive:true});
 viewer.addEventListener('touchend',e=>{
  if(!firstTouch||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-firstTouch.clientX,dy=e.changedTouches[0].clientY-firstTouch.clientY;
  firstTouch=null;
  if(Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy))setSlide(requestedSlide+(dx<0?1:-1));
 },{passive:true});
 $('#playSlides').onclick=()=>{
  paused=!paused;
  if(paused)requestedSlide=slide;
  updateSky();scheduleSlide();
 };
 reduceMotion?.addEventListener('change',e=>{
  paused=e.matches;
  updateSky();scheduleSlide();
 });
 document.addEventListener('visibilitychange',scheduleSlide);
 if(window.IntersectionObserver){
  const observer=new IntersectionObserver(([entry])=>{
   heroVisible=entry.isIntersecting;
   scheduleSlide();
  });
  observer.observe($('#home'));
 }else scheduleSlide();
}
function updateSaved(){
 const el=$('#saved');el.setAttribute('aria-label',t('saved')+' ('+saved.length+')');
 el.innerHTML=icon('heart',19)+'<span>'+t('saved')+'</span>'+(saved.length?'<b>'+saved.length+'</b>':'');
}
function renderTypes(){
 $('#choose').classList.toggle('active',interest>0);
 $('#choose').setAttribute('aria-label',tr(categories[interest]));
 $('#choose').innerHTML=icon('compass',21)+'<span>'+tr(categories[interest])+'</span>'+icon('down',16);
 $('#options').innerHTML=categories.map((c,i)=>'<button type="button" data-cat="'+i+'" aria-pressed="'+(interest===i)+'">'+tr(c)+(i===interest?icon('check',17):'')+'</button>').join('');
}
const dayFormats=new Map();
function days(n){
 if(dictionary()){
  const locale=languageCode();
  try{
   if(!dayFormats.has(locale))dayFormats.set(locale,new Intl.NumberFormat(locale,{style:'unit',unit:'day',unitDisplay:'long'}));
   return dayFormats.get(locale).format(n);
  }catch{}
 }
 return n+' '+(n===1?t('day'):t('days'));
}
const journeys=routes.map((route,index)=>{
 const stops=route.days.flatMap(([ids])=>ids);
 return {...route,index,stops,areas:new Set(stops.map(id=>byId(id).region))};
});
const tripPageSize=6;
let tripArea=-1,tripLength=0,tripPage=1;
function tripInfo(r){
 const n=r.stops.length;
 return days(r.days.length)+' · '+n+' '+tr('ta manzil|stops|'+(n<5?'места':'мест'));
}
function renderRoutes(){
 const local=journeys.filter(r=>tripArea===-1||r.areas.has(tripArea));
 const durations=new Set(local.map(r=>r.days.length));
 if(!durations.has(tripLength))tripLength=0;
 $('#tripRegion').value=String(tripArea);
 $('#tripLength').setAttribute('aria-label',tr('Safar davomiyligi|Trip duration|Длительность поездки'));
 for(const button of $$('#tripLength button')){
  const length=+button.dataset.length;
  button.disabled=length>0&&!durations.has(length);
  button.setAttribute('aria-pressed',String(length===tripLength));
  button.textContent=length?days(length):tr('Barchasi|All|Все');
 }
 const list=local.filter(r=>!tripLength||r.days.length===tripLength);
 const count=list.length,max=Math.ceil(count/tripPageSize);
 tripPage=Math.max(1,Math.min(tripPage,max));
 const start=(tripPage-1)*tripPageSize;
 const ru=count%10===1&&count!==11?'маршрут':count%10>=2&&count%10<=4&&(count<12||count>14)?'маршрута':'маршрутов';
 $('#tripTotal').textContent=count+' '+tr('ta yo‘nalish|'+(count===1?'itinerary':'itineraries')+'|'+ru);
 $('#tripReset').hidden=tripArea===-1&&!tripLength;
 $('#journeys').innerHTML=list.slice(start,start+tripPageSize).map(r=>
  '<button class="route" data-route="'+r.index+'">'+(routePhoto(r)?'<img class="fill" aria-hidden="true" loading="lazy" src="'+photo(routePhoto(r))+'" alt=""><img loading="lazy" src="'+photo(routePhoto(r))+'" alt="">':'<span class="missing-pattern" aria-hidden="true"></span>')+'<span class="journeytext"><span>'+icon('calendar',16)+tripInfo(r)+'</span><strong>'+tr(r.title)+'</strong></span></button>'
 ).join('');
 const pager=$('#tripPager');
 pager.hidden=max<2;
 pager.setAttribute('aria-label',tr('Yo‘nalishlar sahifalari|Itinerary pages|Страницы маршрутов'));
 pager.innerHTML=pager.hidden?'':pageButtons(tripPage,max,'trip-page');
}
function changeTrips(area,length,page=1,push=false){
 tripArea=area;tripLength=length;tripPage=page;
 renderRoutes();recordView('routes',push);
 if(push){
  $('#routes h2').focus({preventScroll:true});
  $('#routes').scrollIntoView({block:'start',behavior:'instant'});
 }
}
$('#tripRegion').onchange=e=>changeTrips(+e.target.value,tripLength);
$('#tripReset').onclick=()=>{
 changeTrips(-1,0);
 $('#tripRegion').focus({preventScroll:true});
};
function setQueryHint(){
 if(district.options?.length)district.options[0].textContent=districtHint();
 query.placeholder=window.innerWidth<=480?tr('Manzil qidiring|Find a place|Найти место'):t('query');
}
// Keep expanded answers when switching topics or changing the language.
const initialTipCount=8;
let tipTopic='all',allTipsShown=false;
function tipResource(action){
 if(!action)return '';
 if(typeof action==='number'){
  if(window.sayrEdits?.place?.[action]===null)return '';
  return '<button type="button" class="tip-link" data-place="'+action+'">'+icon('pin',16)+escPhoto(tr(byId(action).name))+'</button>';
 }
 if(action==='saved')return '<button type="button" class="tip-link" data-tip-saved>'+icon('heart',16)+t('saved')+'</button>';
 const code=webLanguage();
 const resources={
  rail:['https://eticket.railway.uz/'+code+'/','Poyezd jadvali|Train timetable|Расписание поездов'],
  bus:['https://avtoticket.uz/','Avtobus qatnovlari|Bus departures|Автобусные рейсы'],
  atto:['https://www.atto.uz/'+code+'/passengers','ATTO tariflari|ATTO fares|Тарифы ATTO'],
  events:['https://uzbekistan.travel/'+code+'/c/'+(code==='uz'?'bayram-tadbirlar-taqvim-katalogi':'calendar-holidays-events')+'/','Tadbirlar taqvimi|Events calendar|Календарь событий']
 };
 const [url,title]=resources[action];
 return '<a class="tip-link" target="_blank" rel="noopener noreferrer" href="'+url+'">'+tr(title)+icon('external',16)+'</a>';
}
function tipVisible(group,index){
 return tipTopic==='all'?allTipsShown||index<initialTipCount:group===tipTopic;
}
function updateTipControls(){
 const more=$('#tipMore');
 more.hidden=tipTopic!=='all'||tips.length<=initialTipCount;
 more.setAttribute('aria-expanded',String(allTipsShown));
 const remaining=tips.length-initialTipCount;
 more.innerHTML=(allTipsShown?tr('Yig‘ish|Show less|Свернуть'):
  tr('Yana '+remaining+' ta maslahat|Show '+remaining+' more tips|Ещё '+remaining+' советов'))+icon(allTipsShown?'up':'down',18);
 const count=tips.filter(([group],i)=>tipVisible(group,i)).length;
 $('#tipStatus').textContent=tr('Ko‘rsatilgan maslahatlar|Tips shown|Показано советов')+' · '+count;
}
function renderTips(){
 const opened=new Set($$('#faq details[open]').map(el=>el.dataset.tip));
 const filters=$('#tipTopics');
 filters.setAttribute('aria-label',tr('Maslahat mavzusi|Tip topic|Тема советов'));
 filters.innerHTML=tipTopics.map(([key,sym,label])=>{
  const count=key==='all'?tips.length:tips.filter(([group])=>group===key).length;
  return '<button type="button" data-topic="'+key+'" aria-pressed="'+(key===tipTopic)+'" aria-controls="faq">'+icon(sym,19)+'<span>'+tr(label)+'</span><small>'+count+'</small></button>';
 }).join('');
 $('#faq').innerHTML=tips.map(([group,sym,q,a,action],i)=>
  '<details data-tip="'+i+'"'+(opened.has(String(i))?' open':'')+(tipVisible(group,i)?'':' hidden')+'>'+
  '<summary>'+icon(sym,22)+'<span>'+escPhoto(tr(q))+'</span>'+icon('down',19)+'</summary>'+
  '<p>'+escPhoto(tr(a))+tipResource(action)+'</p></details>'
 ).join('');
 updateTipControls();
}
function filterTips(){
 for(const el of $$('#tipTopics button'))el.setAttribute('aria-pressed',String(el.dataset.topic===tipTopic));
 for(const el of $$('#faq details')){
  const i=+el.dataset.tip;
  el.hidden=!tipVisible(tips[i][0],i);
 }
 updateTipControls();
}
function chooseTipTopic(group){
 if(tipTopic===group)return;
 tipTopic=group;
 filterTips();
 // A sticky topic list may be well below the top of the newly filtered answers.
 if($('#faq').getBoundingClientRect().top<0)$('#tips').scrollIntoView({block:'start'});
}
$('#tipMore').onclick=()=>{
 allTipsShown=!allTipsShown;
 filterTips();
 if(allTipsShown){
  const first=$('#faq [data-tip="'+initialTipCount+'"] summary');
  first.focus({preventScroll:true});
  first.scrollIntoView({block:'nearest'});
 }else{
  $('#tipMore').focus({preventScroll:true});
  $('#tips').scrollIntoView({block:'start'});
 }
};

const themeMedia=window.matchMedia?.('(prefers-color-scheme: dark)');
let themeChoice=read('theme',null);
function renderTheme(){
 const dark=themeChoice==='dark'||(themeChoice!=='light'&&!!themeMedia?.matches);
 document.documentElement.dataset.theme=dark?'dark':'light';
 $('meta[name="theme-color"]').content=dark?'#0b1824':'#162c42';
 const toggle=$('#theme');
 toggle.setAttribute('aria-label',tr('Tungi rejim|Dark mode|Тёмная тема'));
 toggle.setAttribute('aria-pressed',String(dark));
 toggle.title=dark?tr('Kunduzgi rejimga o‘tish|Switch to light mode|Включить светлую тему'):tr('Tungi rejimga o‘tish|Switch to dark mode|Включить тёмную тему');
 toggle.innerHTML=icon(dark?'sun':'moon',21);
}
$('#theme').onclick=()=>{
 themeChoice=document.documentElement.dataset.theme==='dark'?'light':'dark';
 write('theme',themeChoice);
 renderTheme();
};
themeMedia?.addEventListener?.('change',renderTheme);

function render(){
 moreTranslations.start();
 renderLanguage();
 renderTheme();
 document.title=window.sayrEdits?.site?.main?.title||(window.sayrEdits?.site?.main?.brand||'Sayr')+' — '+t('title');
 const nav=['home','destinations','routes','tips'].map(id=>'<a href="'+localPath('/')+'#'+id+'" data-section="'+id+'">'+t(id)+'</a>').join('');
 for(const a of $$('.brand')){a.href=localPath('/')+'#home';a.dataset.section='home'}
 $('#nav').innerHTML=$('#footnav').innerHTML=nav;
 if(window.document){
  const info={hamkorlik:'Hamkorlar uchun|For partners|Партнёрам',yordam:'Yordam|Help|Помощь',maxfiylik:'Maxfiylik|Privacy|Конфиденциальность',shartlar:'Foydalanish shartlari|Terms of use|Условия использования',nizolar:'Avvalgi buyurtmalar|Previous orders|Прежние заказы','suratlar.html':'Surat manbalari|Photo credits|Источники фото'};
  // Information pages exist in Uzbek, English and Russian. Other languages use the English page.
  const infoPrefix=lang===2?'/ru':lang===1||lang>CYR_UZ?'/en':'';
  for(const a of $$('#infoLinks a')){
   const u=new URL(a.href),key=splitPath(u.pathname).rest.slice(1);
   if(!info[key])continue;
   a.textContent=window.sayrEdits?.info?.[key]?.title||tr(info[key]);
   u.pathname=(key==='suratlar.html'?'':infoPrefix)+'/'+key;u.search='';a.href=u.href;
  }
 }
 // Like a marketplace’s “Become a seller”: a short way in for businesses that want to be listed.
 const partner=$('#partnerLink');
 if(partner){partner.textContent=tr('Hamkor bo‘lish|Become a partner|Стать партнёром');partner.href=(lang===2?'/ru':lang===1||lang>CYR_UZ?'/en':'')+'/hamkorlik'}
 renderRegionRow();
 renderStats();
 $('#menu').setAttribute('aria-label',t('menu'));$('#menu').innerHTML=icon('menu',25);
 $('h1').innerHTML=tr('O‘zbekistonni<em>kashf eting</em>|Discover<em>Uzbekistan</em>|Откройте для себя<em>Узбекистан</em>');
 $('#prev').setAttribute('aria-label',tr('Oldingi manzara|Previous view|Предыдущий вид'));
 $('#next').setAttribute('aria-label',tr('Keyingi manzara|Next view|Следующий вид'));
 [query,term].forEach(el=>{el.placeholder=t('query');el.setAttribute('aria-label',t('query'))});
 setQueryHint();
 $('#submit').innerHTML=icon('search',20)+'<span>'+t('submit')+'</span>';
 $('#submit').setAttribute('aria-label',t('submit'));
 const rid=region.value,tid=type.value;
 const ord=order.value;
 order.setAttribute('aria-label',tr('Saralash|Sort by|Сортировка'));
 order.innerHTML='<option value="default">'+tr('Tavsiya etilgan|Recommended|Рекомендуемые')+'</option><option value="az">A – Z</option><option value="za">Z – A</option>';
 order.value=ord||'default';
 $('#catalogInfo').textContent=tr('Manbalar|Sources|Источники');
 region.setAttribute('aria-label',t('region'));type.setAttribute('aria-label',t('type'));
 region.innerHTML='<option value="-1">'+t('region')+'</option>'+regions.map((r,i)=>[tr(r),i]).sort((a,b)=>compareLabels(a[0],b[0])).map(([v,i])=>'<option value="'+i+'">'+v+'</option>').join('');
 type.innerHTML=categories.map((c,i)=>'<option value="'+i+'">'+tr(c)+'</option>').join('');
 region.value=rid||'-1';type.value=tid||'0';renderDistricts();
 $('#clear').textContent=t('clear');
 $('#routes h2').textContent=t('travel');$('#tips h2').textContent=t('help');
 $('#tripRegion').innerHTML=region.innerHTML;
 $('#tripRegion').setAttribute('aria-label',tr('Sayohat hududi|Trip region|Регион поездки'));
 $('#tripReset').textContent=t('clear');
 renderRoutes();
 renderTips();
 const cfg=window.sayrEdits?.site?.main||{};
 if(cfg.brand)for(const a of $$('.brand'))a.lastChild.textContent=cfg.brand;
 if(cfg.headline)$('h1').firstChild.textContent=cfg.headline;
 if(cfg.accent)$('h1 em').textContent=cfg.accent;
 if(cfg.notice){$('#siteNotice').hidden=false;$('#siteNotice').textContent=cfg.notice}
 if(cfg.title)document.title=cfg.title;
 $('#strap').textContent=cfg.footer||t('title');$('#credit').textContent=window.sayrEdits?.slides?.main?tr('Surat manbasini ko‘rish uchun manzil nomini bosing.|Select the destination to see image credits.|Чтобы увидеть источник фотографии, выберите место.'):t('illustration');
 $('#source').href='https://uzbekistan.travel/'+webLanguage()+'/';
 renderTypes();updateSaved();updateSky();renderDestinations();window.SayrMarket?.language();
 if(window.document)fitHeading();
 if(pageMode&&pagePlace!==null)showPlacePage(pagePlace);
 window.SayrMap?.language();
 if(window.history)syncHead();
}
function heart(id,full=false){
 const on=saved.includes(id);
 return '<button class="'+(full?'action ':'fav ')+'" data-save="'+id+'" aria-pressed="'+on+'" aria-label="'+(on?t('unsave'):t('save'))+' · '+tr(byId(id).name)+'">'+icon('heart',19)+(full?(on?t('savedNow'):t('save')):'')+'</button>';
}
// Regions as round shortcuts above the destinations, each with a photo of one of its best-known places.
function renderRegionRow(){
 const row=$('#regionRow');if(!row)return;
 const open=p=>window.sayrEdits?.place?.[p.id]!==null;
 // Most places first; equal counts keep the usual region order.
 const groups=regions.map((name,i)=>({name,i,list:places.filter(p=>p.region===i&&open(p))})).filter(g=>g.list.length).sort((a,b)=>b.list.length-a.list.length||a.i-b.i);
 const items=groups.map(({name,i,list})=>{
  const face=featured.find(p=>p&&p.region===i&&photoCount(p))||list.find(p=>!p.entry&&photoCount(p))||list.find(p=>photoCount(p));
  const pic=face?'<img class="fill" alt="" aria-hidden="true" loading="lazy" decoding="async" '+cardSource(face,0,'120px')+'><img alt="" loading="lazy" decoding="async" '+cardSource(face,0,'120px')+'>':'<span class="missing-pattern" aria-hidden="true"></span>';
  return '<button type="button" class="region-chip" data-region="'+i+'" aria-pressed="'+(region.value===String(i))+'"><span class="region-pic">'+pic+'</span><span class="region-name">'+tr(name)+'</span><small>'+list.length+'</small></button>';
 });
 row.setAttribute('aria-label',tr('Hududlar|Regions|Регионы'));
 row.innerHTML=items.join('');
}
function markRegionRow(){for(const b of $$('#regionRow .region-chip'))b.setAttribute('aria-pressed',String(region.value===b.dataset.region))}
// A route shows its own photo, or else the first stop on the way that has one.
function routePhoto(r){
 const ids=[r.img,...r.days.flatMap(d=>d[0])];
 return ids.map(byId).find(p=>p&&photoCount(p)&&window.sayrEdits?.place?.[p.id]!==null)||null;
}
const goArrow='<span class="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>';
// The numbers strip under the hero: counts taken from the guide itself.
// The strip under the hero: what the guide offers, with its real counts.
function renderStats(){
 const box=$('#stats');if(!box)return;
 const open=places.filter(p=>window.sayrEdits?.place?.[p.id]!==null);
 const photos=open.reduce((n,p)=>n+photoCount(p),0);
 const items=[
  ['pin','#destinations',open.length+' '+tr('ta manzil|places|мест'),tr('14 hudud bo‘ylab|In 14 regions|В 14 регионах')],
  ['compass','#routes',routes.length+' '+tr('ta yo‘nalish|routes|маршрутов'),tr('1 kundan 3 kungacha|One to three days|От одного до трёх дней')],
  ['globe','#home',tr('3 tilda|In 3 languages|На 3 языках'),tr('O‘zbek, ingliz, rus|Uzbek, English, Russian|Узбекский, английский, русский')],
  ['map','#destinations',tr('Xarita|Map|Карта'),tr('Har bir joy xaritada|Every place on the map|Каждое место на карте')],
  ['camera','/suratlar.html',photos+' '+tr('ta surat|photos|фото'),tr('Muallif va litsenziyasi bilan|With author and licence|С автором и лицензией')]
 ];
 box.setAttribute('aria-label',tr('Sayr imkoniyatlari|What Sayr offers|Возможности Sayr'));
 box.innerHTML=items.map(([ic,href,title,note])=>'<a class="feature" href="'+href+'"><span class="feature-icon">'+icon(ic,20)+'</span><span><b>'+title+'</b><small>'+note+'</small></span></a>').join('');
 $('#eyebrow').textContent=tr('Sayohat qiling. Kashf eting. Eslab qoling.|Travel. Discover. Remember.|Путешествуйте. Открывайте. Запоминайте.');
 $('#intro').textContent=tr('Tarixiy shaharlar, tog‘lar, ko‘llar va ziyoratgohlar: 14 hudud bo‘yicha joylar, yo‘nalishlar va maslahatlar bir joyda.|Historic cities, mountains, lakes and shrines: places, routes and tips for all 14 regions in one guide.|Исторические города, горы, озёра и святыни: места, маршруты и советы по 14 регионам в одном путеводителе.');
 const tab=$('#tabbar');
 if(tab){
  const links=[['home','#home',tr('Bosh sahifa|Home|Главная')],['search','#destinations',tr('Manzillar|Places|Места')],['compass','#routes',tr('Yo‘nalishlar|Routes|Маршруты')],['heart','#saved-tab',tr('Saqlanganlar|Saved|Сохранённые')]];
  tab.setAttribute('aria-label',tr('Asosiy bo‘limlar|Main sections|Основные разделы'));
  tab.innerHTML=links.map(([ic,href,label])=>'<a href="'+href+'">'+icon(ic,20)+'<span>'+label+'</span></a>').join('');
  tab.onclick=e=>{const a=e.target.closest&&e.target.closest('a');if(a&&a.getAttribute('href')==='#saved-tab'){e.preventDefault();$('#saved').click()}};
 }
}
function card(p,note=''){
 // Array.map passes an index as the second argument; only a text note is shown.
 if(typeof note!=='string')note='';
 const name=tr(p.name),total=photoCount(p);
 const location=kalonIds.includes(p.id)?tr('Poyi Kalon, Buxoro|Poi Kalyan, Bukhara|Пои-Калян, Бухара'):p.entry?area(p):tr(p.city);
 const badge=total>1?'<span class="card-credit">'+icon('camera',16)+total+'</span>':'';
 const format=photoFormat(p);
 let picture='<span class="missing-pattern" aria-hidden="true"></span>';
 if(total){
  const img='<img alt="" loading="lazy" decoding="async" '+cardSource(p)+' style="'+naturalBounds(p)+'">';
  // The same picture, blurred, fills the card around the whole photo.
  const fill='<img class="fill" alt="" aria-hidden="true" loading="lazy" decoding="async" '+cardSource(p)+'>';
  picture=format==='register'?'<span class="archive-print">'+img+'</span>':format==='compact'?img:fill+img;
 }
 return '<article class="card"><a class="cardface" href="'+cardURL('manzil',p.id).pathname+'" data-photo="'+format+'" data-place="'+p.id+'" title="'+escPhoto(name+' · '+location)+'">'+picture+badge+
  '<span class="cardtext"><strong>'+name+'</strong><span>'+icon('pin',16)+'<span class="card-location">'+(note?note+' · ':'')+location+'</span></span></span></a>'+heart(p.id)+'</article>';
}
const district=$('#district'), order=$('#order');
const pageSize=16;
let galleryOnly=false,largeOnly=false,popularFiltersOpen=false,mapOpen=false;
let current=1;
function thumb(p){
 return '<span class="place-thumb">'+(photoCount(p)?'<img alt="" loading="lazy" decoding="async" src="'+(cardVersion(p)||photo(p))+'">':icon('camera',20))+'</span>';
}
const locality=(s='')=>lang===NEW_UZ||lang===CYR_UZ?uzDisplay(s):s.replace(/ tumani$/,tr(' tumani| District| (район)')).replace(/ shahri$/,tr(' shahri| City| (город)'));
function area(p){
 const district=locality(p.district);
 const region=tr(regions[p.region]);
 return !district||p.district==='Toshkent shahri'||p.district===regions[p.region].split('|')[0]+' shahri' ? region : district+', '+region;
}
function districtHint(){
 return window.innerWidth<=540?tr('Tuman / shahar|City / district|Район / город'):tr('Tuman yoki shahar|District or city|Район или город');
}
function renderDistricts(clear=false){
 const old=clear?'':district.value, r=+region.value;
 const label=tr('Tuman yoki shahar|District or city|Район или город');
 district.setAttribute('aria-label',label);
 const groups=regions.map((name,id)=>({id,name:tr(name),values:new Set()}));
 places.forEach(p=>{if(p.district)groups[p.region].values.add(p.district)});
 const rows=groups.filter(g=>r<0||g.id===r).sort((a,b)=>compareLabels(a.name,b.name));
 district.innerHTML='<option value="">'+districtHint()+'</option>'+rows.map(g=>{
  const options=Array.from(g.values).sort((a,b)=>lang===NEW_UZ?compareLabels(a,b):norm(a).localeCompare(norm(b))).map(d=>'<option value="'+g.id+'-'+d+'">'+locality(d)+'</option>').join('');
  return r<0?'<optgroup label="'+g.name+'">'+options+'</optgroup>':options;
 }).join('');
 district.value=old;
 if(district.selectedIndex<0)district.value='';
}
function sourceLink(url,counts){
 const host=new URL(url).hostname.replace(/^www\./,'');
 let label=host;
 if(url===sourceLinks[0])label=tr('Turistik yo‘nalishlar reyestri (PDF)|Tourist routes register (PDF)|Реестр туристических маршрутов (PDF)');
 else if(Object.keys(sourceLinks).some(n=>+n>=57&&+n<=70&&sourceLinks[n]===url))label=tr('Ziyorat turizmi reyestri|Pilgrimage register|Реестр паломнического туризма');
 else if(host.endsWith('uzbekistan.travel')){
  const path=new URL(url).pathname;
  label='Uzbekistan Travel';
  if(path.includes('/c/'))label+=' · '+tr('To‘plam|Collection|Подборка');
  if(path.includes('/i/'))label+=' · '+tr('Shahar|City|Город');
 }
 else if(host==='yandex.uz')label='Yandex Maps';
 else if(host==='visit.tashkent.uz')label='Visit Tashkent';
 else if(host==='lex.uz'&&url.includes('4543266'))label=tr('Milliy meros ro‘yxati|National heritage list|Реестр наследия');
 else if(host==='maskanlar.uz')label='Maskanlar';
 else if(host==='uza.uz')label='O‘zA';
 const order=(counts?.get(label)||0)+1;
 counts?.set(label,order);
 return photoLink(url,label+(order>1?' ('+order+')':''));
}
// One set of translated fields for cards opened from search, trips and saved places.
const profileFields=[
 ['history','Tarixi va kelib chiqishi|History and origins|История и происхождение'],
 ['compass','Sayyohlar nega kelishadi?|Why visit?|Зачем сюда приезжают?'],
 ['eye','Nimasi diqqatga sazovor?|What to look for|На что обратить внимание']
];
function profileOf(p){
 return profileFields.map(([symbol,label],n)=>({symbol,title:tr(label),text:tr(guideNotes[p.id][n]||'')})).filter(field=>field.text.trim());
}
function placeProfile(p){
 if(!guideNotes[p.id])return '<p data-loading-guide role="status">'+tr('Yuklanmoqda…|Loading…|Загрузка…')+'</p>';
 return '<dl class="place-profile">'+profileOf(p).map(({symbol,title,text})=>
  '<div><dt><span>'+icon(symbol,19)+'</span>'+escPhoto(title)+'</dt><dd>'+escPhoto(text)+'</dd></div>'
 ).join('')+'</dl>';
}
function placeLinks(p){
 return [...new Set([p.source,...p.links,...(guideNotes[p.id]||[]).slice(3),p.gpsSource,p.extra?.source].filter(Boolean))];
}
function sources(p){
 const list=placeLinks(p),counts=new Map();
 const refs=list.map(url=>sourceLink(url,counts));
 const label=refs.length>1?tr('Manbalar|Sources|Источники'):t('source');
 return '<div class="ref">'+label+' · '+refs.join(' · ')+imageCredit(p)+heroCredit(p)+'</div>';
}
function aboutCatalog(){
 const heading=tr('Katalog haqida|About the directory|О каталоге');
 const copy=tr('Katalogda O‘zbekistonning 14 hududidan suratli manzillar jamlangan. Ma’lumotlar turistik reyestrlar va sayohat qo‘llanmalaridan olindi.|The directory features photographed places across all 14 regions of Uzbekistan, based on tourism registers and travel guides.|В каталоге собраны места с фотографиями из 14 регионов Узбекистана по туристическим реестрам и путеводителям.');
 const note=tr('Ayrim joylar ochiq ro‘yxatlarga kirmagan bo‘lishi mumkin. Mahalliy nom va manzillar lotin yozuvida berilgan. Xaritada koordinatasi bor obyektlar belgilangan. Boshqalari nomi va manzili bo‘yicha qidiriladi. Borishdan oldin manzil va tashrif shartlarini tekshiring.|Public registers may omit some places. Local names and addresses use the Latin alphabet. Maps use coordinates where available, otherwise the place name and address. Check the location and access arrangements before you go.|В открытых реестрах могут отсутствовать некоторые места. Местные названия и адреса указаны латиницей. Карты используют координаты, при их отсутствии — название и адрес. Перед поездкой уточните адрес и условия посещения.');
 const dates=tr('Manzilni ochib, uning tarixi, sayyohlar nega kelishi va diqqatga sazovor jihatlari haqida o‘qing. Qurilish, qayta ta’mirlash va turizm maqomi berilgan sanalar matnda alohida izohlangan. Rivoyatlar va taxminiy sanalar matnda belgilangan.|Open a place to read its history, reasons to visit and highlights. The guide distinguishes construction, restoration and official tourism designations and identifies local legends.|Откройте карточку, чтобы узнать об истории места, причинах поездки и достопримечательностях. Даты строительства, реставрации и присвоения туристического статуса указаны отдельно. Местные легенды отмечены в тексте.');
 const links=[sourceLink(sourceLinks[0]),'<a href="https://uzbekistan.travel/uz/c/ziyorat-turizm-obyektlari-reestri/" target="_blank" rel="noopener">'+tr('Ziyorat turizmi reyestri|Pilgrimage register|Реестр паломнического туризма')+'</a>',sourceLink('https://uzbekistan.travel/uz/')];
 openView=aboutCatalog;
 dialog('catalog','<div class="detail list"><h2 id="modalTitle">'+heading+'</h2><p>'+copy+'</p><p>'+dates+'</p><p>'+note+'</p><div class="ref">'+links.join('<br>')+'</div></div>');
}
function pageButtons(active,max,key){
 const page=tr('Sahifa|Page|Страница');
 const arrow=(delta,label,ico)=>'<button data-'+key+'="'+(active+delta)+'" aria-label="'+tr(label)+'" '+(active+delta<1||active+delta>max?'disabled':'')+'>'+icon(ico)+'</button>';
 const start=Math.max(1,Math.min(active-2,max-4));
 let html=arrow(-1,'Oldingi sahifa|Previous page|Предыдущая страница','left');
 for(let i=start;i<=Math.min(max,start+4);i++){
  html+='<button data-'+key+'="'+i+'" aria-label="'+page+' '+i+'"'+(i===active?' aria-current="page"':'')+'>'+i+'</button>';
 }
 return html+arrow(1,'Keyingi sahifa|Next page|Следующая страница','right');
}
// Destination and service directories share the same controls and keep separate page state.
function directoryPager(active,max,jumpId){
 if(max<2)return '';
 const first=Math.max(1,Math.min(active-2,max-4));
 const pageLabel=tr('Sahifa|Page|Страница');
 const button=(n,label,attrs='')=>{
  const target=jumpId==='jump'?'data-page="'+n+'"':'data-m="marketpage" data-key="'+n+'"';
  return '<button type="button" class="m-btn" '+target+attrs+(n<1||n>max?' disabled':'')+'>'+label+'</button>';
 };
 let html=button(active-1,t('back'));
 for(let n=first;n<=Math.min(max,first+4);n++){
  html+=button(n,n,' aria-label="'+pageLabel+' '+n+'"'+(n===active?' aria-current="page"':''));
 }
 html+=button(active+1,tr('Keyingi|Next|Далее'));
 const jumpLabel=tr('Sahifaga o‘tish|Jump to page|К странице');
 const options=Array.from({length:max},(_,i)=>'<option value="'+(i+1)+'"'+(i+1===active?' selected':'')+'>'+(i+1)+' / '+max+'</option>').join('');
 return html+'<select id="'+jumpId+'" aria-label="'+jumpLabel+'">'+options+'</select>';
}
function pagination(total){
 const max=Math.ceil(total/pageSize);
 const bar=$('#pager');
 bar.hidden=max<2;
 bar.setAttribute('aria-label',tr('Manzillar sahifalari|Directory pages|Страницы каталога'));
 bar.innerHTML=directoryPager(current,max,'jump');
 if(!bar.hidden)$('#jump').onchange=e=>turnPage(+e.target.value);
}
function turnPage(n){
 current=n;
 renderDestinations();recordView('destinations',true);
 $('#destinations h2').focus({preventScroll:true});
 $('#destinations').scrollIntoView({block:'start',behavior:'instant'});
}
const placesWithPhotosFirst=list=>list.sort((a,b)=>Number(photoCount(b)>0)-Number(photoCount(a)>0));
function ordered(list,q,sort=order.value){
 const compare=lang===NEW_UZ?compareKeys:sorters[lang].compare;
 const slot=dictionary()?1:lang;
 const labels=locationLabels[languageCode()];
 const label=p=>labels?.[p.sortNames[slot]]||p.sortNames[slot];
 const az=(a,b)=>compare(label(a),label(b));
 if(sort==='az')return list.sort(az);
 if(sort==='za')return list.sort((a,b)=>az(b,a));
 if(q.trim())return list;
 const guides=[...featured.filter(p=>list.includes(p)),...list.filter(p=>!p.entry&&!featured.includes(p))];
 const priority=[2166400584,3975736445,1029,6434,20260317,146914463,2423839343,4014636375,1271,3362171792,548378559,274402372,2715267257,31864173,802847617,1333,272168468,1317603837,2966062814];
 const rank=id=>priority.includes(id)?priority.indexOf(id):priority.length;
 // A better cover should not move a register entry away from its neighbours.
 const group=p=>photoCount(p)===0?3:(registerOrigins[p.id]||imageCatalog[p.id][0]==='b')?2:photoCount(p)===1?1:0;
 const records=list.filter(p=>p.entry&&!featured.includes(p)).sort((a,b)=>rank(a.id)-rank(b.id)||group(a)-group(b)||az(a,b));
 const result=[];
 while(guides.length||records.length){
  const first=guides.splice(0,result.length?4:featured.length);
  const next=records.splice(0,pageSize-first.length);
  result.push(...first,...next,...guides.splice(0,pageSize-first.length-next.length));
 }
 return result;
}
function renderDestinations(){
 markRegionRow();
 const results=match(term.value,+type.value,+region.value,district.value);
 const filtered=results.filter(p=>(!galleryOnly||photoCount(p)>1)&&(!largeOnly||photoFormat(p)==='large'));
 const sizeFilter=$('#largeOnly');
 sizeFilter.innerHTML=icon('imageFrame',17)+tr('Katta suratlar|Large photos|Крупные фото');
 sizeFilter.setAttribute('aria-pressed',String(largeOnly));
 sizeFilter.title=tr('Ikkala tomoni ham kamida 360 piksel bo‘lgan muqovalar|Covers at least 360 pixels on both sides|Обложки не менее 360 пикселей по каждой стороне');
 const items=placesWithPhotosFirst(ordered(filtered,term.value,order.value));
 const filter=$('#galleryOnly');
 filter.innerHTML=icon('camera',17)+tr('2+ surat|2+ photos|2+ фото');
 filter.setAttribute('aria-pressed',String(galleryOnly));
 filter.setAttribute('aria-label',tr('Kamida 2 ta suratli manzillar|Places with at least 2 photos|Места с двумя и более фото'));
 // The site's own map shows every place of the current selection that has coordinates.
 const mapButton=$('#mapToggle');
 if(mapButton){
  mapButton.hidden=!window.SayrMap?.show;
  mapButton.innerHTML=icon('map',18)+tr('Xarita|Map|Карта');
  mapButton.setAttribute('aria-pressed',String(mapOpen));
  window.SayrMap?.show?.(mapOpen?items:null);
 }
 current=Math.max(1,Math.min(current,Math.ceil(items.length/pageSize)));
 const start=(current-1)*pageSize;
 const shown=items.slice(start,start+pageSize);
 const toggle=$('#popularFilters');
 const active=Object.keys(catalogSelection()).length;
 toggle.hidden=expanded;
 toggle.setAttribute('aria-expanded',String(popularFiltersOpen));
 toggle.innerHTML=icon('sliders',18)+tr('Filtrlar|Filters|Фильтры')+(active?'<b>'+active+'</b>':'');
 $('#filters').hidden=$('#resultbar').hidden=!(expanded||popularFiltersOpen);
 $('#destinations h2').textContent=expanded?t('allHead'):t('popular');
 $('#all').innerHTML=(expanded?icon('close',18)+tr('Yig‘ish|Show less|Свернуть'):icon('grid',17)+tr('Barchasi|View all|Все места')+' ('+places.length+')');
 $('#all').setAttribute('aria-expanded',String(expanded));
 $('#total').textContent=tr('Topilgan manzillar|Places found|Найдено мест')+' · '+items.length+(items.length>pageSize?'  ('+(start+1)+'–'+(start+shown.length)+')':'');
 $('#grid').innerHTML=shown.length?shown.map(card).join(''):
  '<div class="blank">'+icon('search',34)+'<h3>'+(largeOnly&&results.length?tr('Bu tanlovda katta suratli manzil yo‘q|No large photos for these filters|Нет крупных фото для этого набора фильтров'):galleryOnly&&results.length?tr('Bu tanlovda galereyali manzil yo‘q|No galleries for these filters|По этим фильтрам нет мест с галереей'):t('none'))+'</h3><p>'+t('hint')+'</p><button class="action" id="reset">'+t('clear')+'</button></div>';
 if(!items.length&&term.value.trim()&&!galleryOnly&&!largeOnly){
  if(window.SayrMarket&&(routeQuery(term.value)||window.SayrMarket.has(term.value))){
   $('#grid .blank').insertAdjacentHTML('beforeend','<button class="action" data-m="lookup">'+icon('bag',17)+tr('Xizmatlardan izlash|Search services|Искать услуги')+'</button>');
  }
  const regionText=+region.value>=0?regions[+region.value].split('|')[0]:'';
  const where=district.value.slice(district.value.indexOf('-')+1);
  const url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([term.value.trim(),where,regionText,'Uzbekistan'].filter(Boolean).join(', '));
  $('#grid .blank').insertAdjacentHTML('beforeend','<a class="action light search-map" target="_blank" rel="noopener" href="'+url+'">'+icon('map',18)+tr('Xaritada izlash|Find on map|Искать на карте')+'</a>');
 }
 pagination(items.length);
}
// Keep the current selection on refresh, and keep pagination in the browser history.
const catalogFields=['suratlar','katta','q','hudud','tuman','tur','tartib','sahifa','mashhur','filtr'];
function catalogSelection(){
 const values={katta:largeOnly?'1':'',suratlar:galleryOnly?'2':'',q:term.value.trim(),hudud:+region.value>=0?region.value:'',tuman:district.value,
  tur:+type.value?type.value:'',tartib:order.value!=='default'?order.value:''};
 return Object.fromEntries(Object.entries(values).filter(([,v])=>v));
}
function recordView(section,push=false){
 if(!window.history)return;
 const url=new URL(location.href);
 for(const key of catalogFields)url.searchParams.delete(key);
 for(const key of ['y_hudud','y_kun','y_sahifa'])url.searchParams.delete(key);
 if(tripArea>=0)url.searchParams.set('y_hudud',tripArea);
 if(tripLength)url.searchParams.set('y_kun',tripLength);
 if(tripPage>1)url.searchParams.set('y_sahifa',tripPage);
 url.hash=section;
 if(!modal.open)url.pathname=localPath('/');
 const selection=catalogSelection();
 for(const [key,value] of Object.entries(selection))url.searchParams.set(key,value);
 if(!expanded){
  if(section==='destinations'||current>1||popularFiltersOpen||Object.keys(selection).length)url.searchParams.set('mashhur','1');
  if(popularFiltersOpen)url.searchParams.set('filtr','1');
 }
 if(current>1)url.searchParams.set('sahifa',current);
 if(location.href!==url.href)history[push?'pushState':'replaceState']({catalog:expanded},'',url);
 markSection();syncHead();
}
function markSection(){
 const at=pageMode?'':location.hash||'#home';
 for(const a of $$('#nav a,#footnav a')){
  if('#'+a.dataset.section===at)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 }
}
function restoreView(){
 const params=new URLSearchParams(location.search);
 const areaIndex=Number(params.get('y_hudud')||-1),pageIndex=Number(params.get('y_sahifa'));
 tripArea=Number.isInteger(areaIndex)&&regions[areaIndex]?areaIndex:-1;
 tripLength=Number(params.get('y_kun'));
 tripPage=Number.isSafeInteger(pageIndex)&&pageIndex>0?pageIndex:1;
 renderRoutes();
 popularFiltersOpen=params.get('filtr')==='1';
 expanded=params.get('mashhur')!=='1'&&!popularFiltersOpen&&(location.hash==='#destinations'||
  !!window.history?.state?.catalog||catalogFields.some(k=>k!=='mashhur'&&params.has(k)));
 reset();
 galleryOnly=params.get('suratlar')==='2';
 largeOnly=params.get('katta')==='1';
 const setOption=(el,key)=>{
  const value=params.get(key);
  if(value&&Array.from(el.options).some(opt=>opt.value===value))el.value=value;
 };
 query.value=term.value=(params.get('q')||'').slice(0,80);
 setOption(region,'hudud');renderDistricts(true);setOption(district,'tuman');
 setOption(type,'tur');setOption(order,'tartib');interest=+type.value;renderTypes();
 const page=Number(params.get('sahifa'));
 if(Number.isSafeInteger(page)&&page>0)current=page;
 renderDestinations();markSection();
}
function reset(){galleryOnly=largeOnly=false;query.value=term.value=district.value='';region.value='-1';type.value='0';interest=0;order.value='default';current=1;renderTypes();renderDistricts(true)}
function goPlaces(all,keepPage=false){
 closeMenus();expanded=all;if(!keepPage)current=1;renderDestinations();recordView('destinations',true);
 $('#destinations h2').focus({preventScroll:true});$('#destinations').scrollIntoView({block:'start'});
}
function search(){
 const value=query.value.trim();
 if(!interest&&window.SayrMarket?.search&&(routeQuery(value)||(!match(value).length&&window.SayrMarket.has(value)))){
  closeMenus();window.SayrMarket.search(value);return;
 }
 galleryOnly=largeOnly=false;term.value=query.value.trim();region.value='-1';type.value=String(interest);order.value='default';renderDistricts(true);goPlaces(true);
}


function closeMenus(){
 for (const id of ['options','languages','suggestions'])$('#'+id).hidden=true;
 for(const id of ['choose','lang','query','menu'])$('#'+id).setAttribute('aria-expanded','false');
 $('#nav').classList.remove('open');$('#menu').innerHTML=icon('menu',25);selected=-1;query.removeAttribute('aria-activedescendant');
}
function toggleMenu(id,btn){
 const menu=$('#'+id),open=menu.hidden;closeMenus();menu.hidden=!open;$('#'+btn).setAttribute('aria-expanded',String(open));
}
function suggest(){
 closeMenus();const q=query.value.trim();if(!q)return;
 if(!interest&&routeQuery(q)&&window.SayrMarket){
  $('#suggestions').innerHTML='<button type="submit" class="searchall">'+icon('bus',18)+tr('Transport izlash|Search transport|Искать транспорт')+' · '+escPhoto(q)+'</button>';
  $('#suggestions').hidden=false;query.setAttribute('aria-expanded','true');return;
 }
 const options=placesWithPhotosFirst(match(q,interest));
 const items=options.slice(0,4);
 if(!items.length)return;
 $('#suggestions').innerHTML=items.map((p,i)=>'<button type="button" role="option" id="suggest'+i+'" aria-selected="false" data-suggest="'+p.id+'">'+thumb(p)+'<span>'+tr(p.name)+'<small>'+pinName(p)+'</small></span></button>').join('');
 if(options.length>items.length)$('#suggestions').insertAdjacentHTML('beforeend','<button type="submit" class="searchall">'+icon('search',17)+t('all')+' ('+options.length+')</button>');
 $('#suggestions').hidden=false;query.setAttribute('aria-expanded','true');
}
query.addEventListener('input',suggest);
query.addEventListener('focus',suggest);
query.addEventListener('keydown',e=>{
 const list=$$('[data-suggest]');if($('#suggestions').hidden||!list.length)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();selected=selected<0?(e.key==='ArrowDown'?0:list.length-1):(selected+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;
  list.forEach((el,i)=>el.setAttribute('aria-selected',String(i===selected)));
  query.setAttribute('aria-activedescendant',list[selected].id);
  list[selected].scrollIntoView({block:'nearest',behavior:'instant'});
 }else if(e.key==='Enter'&&selected>=0){e.preventDefault();list[selected].click()}
});
$('#search').onsubmit=e=>{e.preventDefault();search()};
function refresh(){current=1;renderDestinations();recordView('destinations')}
term.oninput=()=>{query.value=term.value;refresh()};
region.onchange=()=>{renderDistricts(true);refresh()};
$('#regionRow')?.addEventListener('click',e=>{
 const b=e.target.closest('.region-chip');if(!b)return;
 const same=region.value===b.dataset.region;
 galleryOnly=largeOnly=false;query.value=term.value=district.value='';type.value='0';interest=0;
 region.value=same?'-1':b.dataset.region;renderDistricts(true);goPlaces(true);
});
district.onchange=()=>{
 if(district.value&&+region.value<0){region.value=district.value.split('-')[0];renderDistricts()}
 refresh();
};
order.onchange=refresh;
$('#largeOnly').onclick=()=>{largeOnly=!largeOnly;refresh()};
$('#galleryOnly').onclick=()=>{galleryOnly=!galleryOnly;refresh()};
type.onchange=()=>{interest=+type.value;renderTypes();refresh()};
$('#catalogInfo').onclick=aboutCatalog;
$('#popularFilters').onclick=()=>{
 popularFiltersOpen=!popularFiltersOpen;
 renderDestinations();recordView('destinations',true);
};
$('#all').onclick=()=>{
 const resetList=expanded||Object.keys(catalogSelection()).length>0;
 if(resetList)reset();
 popularFiltersOpen=false;
 goPlaces(!expanded,true);
};
$('#clear').onclick=()=>{reset();refresh();term.focus()};
$('#prev').onclick=()=>setSlide(requestedSlide-1);
$('#next').onclick=()=>setSlide(requestedSlide+1);
setupLanguagePicker();
$('#choose').onclick=()=>toggleMenu('options','choose');
$('#menu').onclick=e=>{
 e.stopPropagation();
 const open=!$('#nav').classList.contains('open');closeMenus();
 $('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open));$('#menu').innerHTML=icon(open?'close':'menu',25);
};
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||modal.open||viewer.open)return;
 const trigger=!$('#suggestions').hidden?query:!$('#languages').hidden?$('#lang'):!$('#options').hidden?$('#choose'):$('#nav').classList.contains('open')?$('#menu'):null;
 if(trigger){e.preventDefault();trigger.focus({preventScroll:true});closeMenus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('#search,.tools,#nav'))closeMenus()});
let timer,stored=true;
function feedback(message){
 const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2400);
}
function persist(){stored=window.SayrMarket?.signed()?window.SayrMarket.sync():write('list',saved);updateSaved()}
function syncHearts(id){
 const selected=new Set(saved);
 for(const el of $$(id?'[data-save="'+id+'"]':'[data-save]')){
  if(el.classList.contains('move'))continue;
  const place=+el.dataset.save,on=selected.has(place);
  el.setAttribute('aria-pressed',String(on));
  el.setAttribute('aria-label',(on?t('unsave'):t('save'))+' · '+tr(byId(place).name));
  if(el.classList.contains('action'))el.innerHTML=icon('heart',19)+(on?t('savedNow'):t('save'));
 }
}
function savePlace(id){
 const on=saved.includes(id);
 saved=on?saved.filter(x=>x!==id):saved.concat(id);
 persist();syncHearts(id);
 if(modal.open&&modal.dataset.view==='saved'){
  const next=inside.querySelector('[data-save="'+id+'"]')?.closest('.row');
  const focusId=(next?.nextElementSibling||next?.previousElementSibling)?.querySelector('[data-save]')?.dataset.save;
  showSaved(true);
  if(focusId)inside.querySelector('[data-save="'+focusId+'"]')?.focus({preventScroll:true});
  return;
 }
 if(modal.open&&modal.dataset.view==='place'){
  let notice=inside.querySelector('.storage-warning');
  if(!stored&&!notice){
   notice=document.createElement('p');notice.className='storage-warning';notice.setAttribute('role','status');
   inside.querySelector('.actions').after(notice);
  }
  if(notice)notice.textContent=stored?'':t('temporary');
 }
 if(!modal.open)feedback(!stored?t('temporary'):on?t('removed'):t('savedNow'));
}
function dialog(view,html,back=false){
 closeMenus();
 modal.dataset.view=view;
 inside=dialogBody;
 inside.innerHTML='<div class="windowtools">'+(back?'<button id="back">'+icon('left',16)+t('back')+'</button>':'')+'<button id="close" aria-label="'+t('close')+'">'+icon('close',21)+'</button></div>'+html;
 if(!modal.open){modal.showModal();document.body.classList.add('locked')}
 modal.scrollTop=0;$('#close').focus({preventScroll:true});
}
let openView=null;
// Redraw the open dialog in the current language without moving the reader.
function refreshDialog(){
 if(!modal.open||!openView)return;
 const offset=modal.scrollTop;
 openView();modal.scrollTop=offset;
}
modal.onclose=()=>{if(modal.open)return;openView=null;inside=pageMode?pageBody:dialogBody;clearCard();document.body.classList.remove('locked');returnView=null};
modal.addEventListener('click',e=>{if(e.target===modal){
 const rect=modal.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close()
}});
function monumentLinks(p){
 if(!kalonIds.includes(p.id))return '';
 const label=tr('Poyi Kalon majmuasi|Poi Kalyan ensemble|Ансамбль Пои-Калян');
 const buttons=kalonIds.filter(id=>window.sayrEdits?.place?.[id]!==null).map(id=>{
  const place=byId(id);
  const photoTag=photoCount(place)?'<img src="'+photo(place)+'" alt="">':'';
  const contents=photoTag+'<span>'+tr(place.name)+'</span>';
  return id===p.id?'<span aria-current="true">'+contents+'</span>':'<button type="button" data-monument="'+id+'">'+contents+'</button>';
 });
 return '<div class="monument-links" role="group" aria-label="'+label+'">'+buttons.join('')+'</div>';
}
const cardURL=(kind,id)=>new URL(localPath('/'+kind+'/'+encodeURIComponent(id)),location.origin);
let restoringLocation=false;
function currentCard(){
 const u=new URL(location.href),match=splitPath(u.pathname).rest.match(/^\/(manzil|xizmat)\/([a-zA-Z0-9_-]+)\/?$/);
 return match?{kind:match[1],id:match[2]}:u.searchParams.get('xizmat')?{kind:'xizmat',id:u.searchParams.get('xizmat')}:null;
}
function trackCard(kind,id,name){
 if($('#cabinet')?.dataset.mode)return;
 if(!window.history)return;
 document.title=name+' · '+(window.sayrEdits?.site?.main?.brand||'Sayr');
 if(restoringLocation)return;
 const url=new URL(location.href),old=currentCard();
 if(old?.kind===kind&&old.id===String(id))return;
 url.pathname=cardURL(kind,id).pathname;
 for(const k of ['xizmat','resume','help','taklif'])url.searchParams.delete(k);
 history.pushState({...history.state,detail:true},'',url);
 syncHead();
}
const homeTitle=()=>window.sayrEdits?.site?.main?.title||(window.sayrEdits?.site?.main?.brand||'Sayr')+' — '+t('title');
const placeTitle=p=>tr(p.name)+' · '+tr(regions[p.region])+' | '+(window.sayrEdits?.site?.main?.brand||'Sayr');
function clearCard(){
 if(modal.open||restoringLocation)return;
 if(pageMode){document.title=placeTitle(byId(pagePlace));return} // The place page keeps its own address.
 const url=new URL(location.href);
 if(currentCard()||url.searchParams.has('taklif')||url.searchParams.has('help')||url.searchParams.has('resume')){
  url.pathname=localPath('/');
  for(const k of ['xizmat','resume','help','taklif'])url.searchParams.delete(k);
  history.replaceState({catalog:expanded},'',url);
  document.title=homeTitle();
  syncHead();
 }
}
async function copyPlace(button,id){
 const link=cardURL('manzil',id);
 if(lang>CYR_UZ)link.searchParams.set('lang',languageCode());
 else if(lang===NEW_UZ||lang===CYR_UZ)link.searchParams.set('alifbo',lang===NEW_UZ?'yangi':'kiril');
 const url=link.href;
 try{
  await navigator.clipboard.writeText(url);
  button.textContent=tr('Havola nusxalandi|Link copied|Ссылка скопирована');
 }catch{
  const input=document.createElement('input');input.readOnly=true;input.value=url;
  input.setAttribute('aria-label',button.textContent);button.replaceWith(input);input.select();
 }
}

// Opening hours, admission and season come from the source linked below them.
const visitFields=[['hours','clock','Ish vaqti|Opening hours|Часы работы'],['admission','wallet','Kirish narxi|Admission|Стоимость входа'],['season','calendar','Qachon borish kerak|When to go|Когда ехать']];
function visitFacts(p){
 const info=p.visit;
 if(!info)return '';
 const rows=visitFields.filter(([key])=>info[key]).map(([key,symbol,label])=>'<div><dt>'+icon(symbol,17)+tr(label)+'</dt><dd>'+escPhoto(tr(info[key]))+'</dd></div>').join('');
 if(!rows)return '';
 const checked=info.checked?' · '+tr('tekshirilgan|checked|проверено')+' '+escPhoto(info.checked):'';
 const source=info.url?'<p class="visit-source">'+photoLink(info.url,tr('Rasmiy manbada tekshirish|Check the official source|Проверить в официальном источнике'))+checked+'</p>':'';
 return '<dl class="visit-facts">'+rows+'</dl>'+source;
}
function placeView(p,page=false){
 const id=p.id;
 const header=imageHeader(p);
 const tags=p.cats.map(c=>tr(categories[c])).join(' · ');
 const facts='<span>'+icon('compass',17)+tags+'</span>'+(p.hours?'<span>'+icon('clock',17)+t('time')+' · '+duration(p)+'</span>':'');
 const note=tr('Borishdan oldin manzilni, kirish tartibini va ish vaqtini aniqlashtiring.|Check the location, access rules and opening hours before travelling.|Перед поездкой уточните адрес, правила посещения и время работы.');
 const address=p.address?'<p class="address">'+icon('pin',16)+'<span>'+tr(p.address)+'</span></p>':'';
 const tip=p.entry?'<p class="visit-note">'+note+'</p>':'<details class="visit-tip"><summary>'+tr('Sayohat tavsiyasi|Travel tip|Совет путешественнику')+icon('down',17)+'</summary><p>'+escPhoto(tr(p.story))+'</p></details>';
 // Place texts exist in Uzbek, English and Russian. Say so when the menus use another language.
 const partial=lang>CYR_UZ?'<p class="lang-note">'+icon('globe',15)+'<span>'+escPhoto(tr('Qisman tarjima|Partial translation|Частичный перевод'))+' · English</span></p>':'';
 const body=(window.SayrMarket?.facts?.(p)||visitFacts(p))+placeProfile(p)+tip+address;
 const layout=photoCount(p)&&galleryOf(p)[0][0]!=='b'?'place-layout with-photo':'place-layout';
 const mapLabel=!p.coordinates?tr('Xaritada izlash|Find on map|Искать на карте'):t('map');
 const buttons='<div class="actions place-actions">'+heart(id,true)+'<button class="action light" data-copyplace="'+id+'">'+icon('link',17)+tr('Havolani nusxalash|Copy link|Копировать ссылку')+'</button>'+'<a class="action light" href="'+mapUrl(p)+'" target="_blank" rel="noopener">'+icon('map',18)+mapLabel+'</a></div>';
 const title=page?'<h1 id="pageTitle">'+tr(p.name)+'</h1>':'<h2 id="modalTitle">'+tr(p.name)+'</h2>';
 return '<div class="'+layout+'"><div class="place-visual">'+header+'</div><div class="detail"><div class="location">'+icon('pin',17)+(p.entry?area(p):pinName(p))+'</div>'+title+'<div class="facts">'+facts+'</div>'+partial+monumentLinks(p)+(window.SayrMarket?.link(p)||'')+body+buttons+(window.SayrMap?.locator(p)||'')+(window.SayrMarket?.nearby(p)||'')+sources(p)+'</div></div>';
}
// The three guide texts are loaded once per place and kept for the session.
function loadGuide(p){
 const id=p.id,host=inside;
 const target=!guideNotes[id]&&host.querySelector('[data-loading-guide]');
 if(!target)return;
 const load=async()=>{
  try{
   const res=await fetch('/api/guide/'+id+'.json');
   if(!res.ok)throw Error();
   const notes=await res.json();
   if(!Array.isArray(notes)||notes.length<3)throw Error();
   guideNotes[id]=notes;
   if(!target.isConnected)return;
   target.outerHTML=placeProfile(p);
   const ref=host.querySelector('.detail > .ref');if(ref)ref.outerHTML=sources(p);
  }catch{
   target.innerHTML='<button class="action light">'+tr('Qayta yuklash|Retry|Повторить')+'</button>';
   target.firstElementChild.onclick=load;
  }
 };
 load();
}
function showPlace(id,restoring=false){
 id=canonicalId(id);
 const p=byId(id);
 if(!p||window.sayrEdits?.place?.[id]===null)return;
 if(pageMode){if(modal.open)modal.close();showPlacePage(id,true);return}
 openView=()=>showPlace(id,true);
 trackCard('manzil',id,tr(p.name));
 if(!modal.open)returnView=null;
 else if(returnView&&!restoring){
  const previous=returnView,offset=modal.scrollTop;
  returnView=()=>{
   previous();modal.scrollTop=offset;
   inside.querySelector('[data-place="'+id+'"]')?.focus({preventScroll:true});
  };
 }
 dialog('place',placeView(p),!!returnView);
 loadGuide(p);
}
// Straight-line distance in kilometres between two "lat,lon" strings.
function kmBetween(a,b){
 const [lat1,lon1]=a.split(',').map(Number),[lat2,lon2]=b.split(',').map(Number),rad=Math.PI/180;
 return Math.hypot((lon2-lon1)*rad*Math.cos((lat1+lat2)/2*rad),(lat2-lat1)*rad)*6371;
}
function nearbyPlaces(p,limit=8){
 const open=q=>q.id!==p.id&&window.sayrEdits?.place?.[q.id]!==null;
 const far=tr('km|km|км'),near=tr('m|m|м');
 const label=km=>km<1?Math.max(50,Math.round(km*20)*50)+' '+near:(km<10?km.toFixed(1):Math.round(km))+' '+far;
 const list=p.coordinates?
  places.filter(q=>open(q)&&q.coordinates).map(q=>[kmBetween(p.coordinates,q.coordinates),q]).filter(([km])=>km<=60).sort((a,b)=>a[0]-b[0]).slice(0,limit).map(([km,q])=>card(q,label(km))):
  places.filter(q=>open(q)&&q.region===p.region&&(q.district||'')===(p.district||'')).slice(0,limit).map(q=>card(q));
 if(!list.length)return '';
 return '<section class="nearby" aria-labelledby="nearbyTitle"><h2 id="nearbyTitle">'+tr('Yaqin atrofdagi manzillar|Nearby places|Места поблизости')+'</h2><div class="grid">'+list.join('')+'</div></section>';
}
function showPlacePage(id,push=false){
 id=canonicalId(id);
 const p=byId(id);
 if(!p||window.sayrEdits?.place?.[id]===null)return false;
 closeMenus();
 pageMode=true;pagePlace=id;inside=pageBody;
 document.body.classList.add('place-mode');
 const home=localPath('/');
 const crumbs='<nav class="crumbs" aria-label="'+tr('Sayt bo‘limlari|Breadcrumb|Навигация')+'"><a href="'+home+'#home" data-section="home">'+(window.sayrEdits?.site?.main?.brand||'Sayr')+'</a>'+icon('right',14)+'<a href="'+home+'#destinations" data-section="destinations">'+t('destinations')+'</a>'+icon('right',14)+'<span>'+tr(regions[p.region])+'</span></nav>';
 pageBody.hidden=false;pageBody.dataset.view='place';
 pageBody.innerHTML=crumbs+'<article class="place-sheet">'+placeView(p,true)+'</article>'+nearbyPlaces(p);
 document.title=placeTitle(p);
 if(window.history){
  const url=new URL(location.href);
  url.pathname=cardURL('manzil',id).pathname;url.hash='';
  for(const key of [...catalogFields,'y_hudud','y_kun','y_sahifa','xizmat','resume','help','taklif'])url.searchParams.delete(key);
  if(push&&url.href!==location.href)history.pushState({page:true},'',url);
  else history.replaceState({page:true},'',url);
  syncHead();
  if(push)window.scrollTo?.(0,0);
 }
 loadGuide(p);
 markSection();
 return true;
}
// Return to the home page without reloading. The caller records the new address.
function leavePage(){
 if(!pageMode)return;
 pageMode=false;pagePlace=null;inside=dialogBody;
 document.body.classList.remove('place-mode');
 pageBody.hidden=true;pageBody.innerHTML='';
 const scene=$('.scene');
 if(scene?.dataset?.src&&!scene.getAttribute('src')){
  if(scene.dataset.srcset){scene.srcset=scene.dataset.srcset;scene.sizes='100vw'}
  scene.src=scene.dataset.src;
 }
 document.title=homeTitle();
 scheduleSlide();
}
// Offer the reader's browser language once. The page never switches by itself: each address keeps its language.
function suggestLanguage(){
 if(!window.navigator||!document.body?.insertAdjacentHTML||read('lang',null)!==null||read('langhint',0))return;
 const params=new URLSearchParams(location.search);
 if(params.has('lang')||params.has('alifbo'))return;
 const wanted=(navigator.languages?.length?navigator.languages:[navigator.language||'']).map(code=>String(code).toLowerCase().split('-')[0]).filter(Boolean);
 const known=wanted.find(code=>['uz','en','ru'].includes(code));
 if(!wanted.length)return;
 const target=known?['uz','en','ru'].indexOf(known):1; // Readers of other languages are offered English.
 if(target===lang)return;
 const text=['Sayt o‘zbek tilida ham bor.','This guide is also available in English.','Путеводитель доступен и на русском языке.'][target];
 const name=['O‘zbekcha','English','Русский'][target],close=['Yopish','Close','Закрыть'][target];
 document.body.insertAdjacentHTML('beforeend','<div id="langHint" role="region" aria-label="'+name+'" lang="'+['uz','en','ru'][target]+'">'+icon('globe',19)+'<span>'+text+'</span><button type="button" class="action" data-lang="'+target+'">'+name+'</button><button type="button" id="langHintClose" aria-label="'+close+'">'+icon('close',17)+'</button></div>');
}
// Keep the canonical and alternate links in step with in-page navigation and language changes.
function syncHead(){
 const canonical=document.querySelector?.('link[rel="canonical"]');
 if(!canonical?.href)return;
 const origin=new URL(canonical.href).origin,rest=splitPath(location.pathname).rest.replace(/(.)\/$/,'$1');
 const href=prefix=>origin+(prefix&&rest==='/'?prefix:prefix+rest);
 canonical.href=href(lang===2?'/ru':lang===1||lang>CYR_UZ?'/en':'');
 for(const link of document.querySelectorAll('link[rel="alternate"][hreflang]')){
  link.href=href(link.hreflang==='en'?'/en':link.hreflang==='ru'?'/ru':'');
 }
 document.querySelector('meta[property="og:url"]')?.setAttribute('content',canonical.href);
}
// Show the address that matches the language on screen, for example after an old ?lang=en link.
function syncAddress(){
 const url=new URL(location.href),wanted=localPath(splitPath(url.pathname).rest);
 if(lang<=CYR_UZ)url.searchParams.delete('lang');
 url.pathname=wanted;
 if(url.href!==location.href)history.replaceState(history.state,'',url);
 syncHead();
}

function row(id,i=-1){
 const p=byId(id);
 let html='<div class="row"><button class="rowmain" data-place="'+id+'">'+thumb(p)+'<span><strong>'+tr(p.name)+'</strong><small>'+(p.entry?area(p):tr(p.city)+' · '+duration(p))+'</small></span></button>';
 if(i>=0){
  const button=(dir,sym,label,disabled)=>'<button class="move" data-move="'+dir+'" data-index="'+i+'" aria-label="'+tr(label)+' · '+tr(p.name)+'" '+(disabled?'disabled':'')+'>'+icon(sym,17)+'</button>';
  html+=button(-1,'up','Yuqoriga|Move up|Выше',i===0)+button(1,'down','Pastga|Move down|Ниже',i===saved.length-1)+'<button class="move" data-save="'+id+'" aria-label="'+t('unsave')+' · '+tr(p.name)+'">'+icon('close',18)+'</button>';
 }else html+=heart(id);
 return html+'</div>';
}
function showSaved(keep=false){
 const old=modal.scrollTop;
 returnView=()=>showSaved();
 openView=()=>showSaved(true);
 dialog('saved','<div class="detail list"><h2 id="modalTitle">'+t('saved')+'</h2>'+(saved.length?'<p>'+(window.SayrMarket?.signed()?'<span data-sync>'+window.SayrMarket.syncLabel()+'</span>':t(stored?'listNote':'temporary'))+'</p><div class="rows">'+saved.map(row).join('')+'</div><button id="download" class="action">'+icon('download',19)+t('download')+'</button>':'<div class="blank">'+icon('heart',39)+'<h3>'+t('noSave')+'</h3><p>'+t('start')+'</p><button class="action" id="find">'+t('allHead')+'</button></div>')+'</div>');
 if(keep)modal.scrollTop=old;
}
function showRoute(i){
 returnView=()=>showRoute(i);
 openView=()=>showRoute(i);
 const r=journeys[i];
 const itinerary=r.days.map(([ids,text],j)=>{
  const day=webLanguage()==='uz'?(j+1)+uzDisplay('-kun'):t('dn')+' '+(j+1);
  const areas=[...new Set(ids.map(id=>tr(regions[byId(id).region])))].join(' → ');
  return '<div class="day"><strong>'+day+' · '+areas+'</strong><p>'+tr(text)+'</p>'+ids.map(id=>row(id)).join('')+'</div>';
 }).join('');
 dialog('route',(routePhoto(r)?'<img class="detailpic" alt="" src="'+photo(routePhoto(r))+'">':'')+'<div class="detail"><div class="location">'+icon('calendar',17)+tripInfo(r)+' · '+t('suggest')+'</div><h2 id="modalTitle">'+tr(r.title)+'</h2>'+itinerary+'<button class="action" data-add="'+i+'">'+icon('heart',18)+t('addAll')+'</button></div>');
}
function download(){
 const lines=['Sayr · '+t('plan'),''];
 saved.forEach((id,i)=>{const p=byId(id);lines.push((i+1)+'. '+tr(p.name)+' — '+pinName(p));
  if(p.entry)lines.push(p.cats.map(c=>tr(categories[c])).join(' · '));
  else lines.push(t('time')+' · '+duration(p),tr(p.story));
  for(const field of profileOf(p))lines.push(field.title+' — '+field.text);
  if(p.address)lines.push(tr(p.address));
  lines.push(mapUrl(p),...placeLinks(p),'')});
 const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='Sayr-'+tr('sayohat-rejam|my-itinerary|marshrut')+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000)
}
$('#saved').onclick=()=>showSaved();
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button');
 if(!e.target.closest('#search,.language,#menu,#nav'))closeMenus();
 if(!el)return;
 const d=el.dataset;
 // Place cards are links. A plain click opens the place here; a modified click follows the link.
 if(el.tagName==='A'&&d.place){
  if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
 }
 if(el.id==='langHintClose'){write('langhint',1);el.parentElement.remove();return}
 if(el.id==='mapToggle'){
  mapOpen=!mapOpen;
  // The map is a view of the whole catalogue, not of the short popular list.
  if(mapOpen&&!expanded){expanded=true;current=1}
  renderDestinations();
  if(mapOpen)$('#placeMap').scrollIntoView({block:'nearest'});
  return;
 }
 if(d.step!==undefined||d.shot!==undefined){
  const g=el.closest('.gallery');
  pickPhoto(g,d.step!==undefined?+g.dataset.index+Number(d.step):Number(d.shot));
  return;
 }
 if(d.fullPhoto!==undefined){
  if(el.getAttribute('aria-disabled')==='true')return;
  const open=el.getAttribute('aria-expanded')!=='true';
  el.setAttribute('aria-expanded',String(open));
  el.setAttribute('aria-label',open?tr('Suratni kichraytirish|Show smaller photo|Уменьшить снимок'):tr('Suratni to‘liq ko‘rish|Show full photo|Показать снимок целиком'));
  modal.scrollTop=0;
  return;
 }
 if(d.lang!==undefined){
  document.getElementById?.('langHint')?.remove?.();
  if(+d.lang>CYR_UZ&&!sayrLocales[languages[+d.lang]].Home){
   loadLanguage(languages[+d.lang]).then(ok=>{if(ok){persistLanguage(+d.lang);closeMenus();render();markSection();$('#lang').focus({preventScroll:true})}});
   return;
  }
  persistLanguage(+d.lang);
  closeMenus();render();markSection();$('#lang').focus({preventScroll:true});
 }
 if(d.topic!==undefined){chooseTipTopic(d.topic);return}
 if(d.tipSaved!==undefined){showSaved();return}
 if(d.cat!==undefined){interest=+d.cat;closeMenus();renderTypes();$('#choose').focus()}
 if(d.page)turnPage(+d.page);
 if(d.length!==undefined)changeTrips(tripArea,+d.length);
 if(d.tripPage)changeTrips(tripArea,tripLength,+d.tripPage,true);
 if(d.copyplace)copyPlace(el,+d.copyplace);
 if(d.slide!==undefined)setSlide(+d.slide);
 if(d.suggest){query.value=tr(byId(+d.suggest).name);query.focus({preventScroll:true});closeMenus();showPlace(+d.suggest)}
 if(d.monument){showPlace(+d.monument,true);return}
 if(d.place)showPlace(+d.place);
 if(d.save)savePlace(+d.save);
 if(d.route!==undefined)showRoute(+d.route);
 if(d.add!==undefined){
  saved=[...new Set(saved.concat(journeys[+d.add].stops))];persist();syncHearts();showSaved()
 }
 if(d.move){
  const from=+d.index,to=from+Number(d.move);
  if(to>=0&&to<saved.length){
   [saved[to],saved[from]]=[saved[from],saved[to]];persist();showSaved(true);
   const move=inside.querySelector('[data-index="'+to+'"][data-move="'+d.move+'"]');
   (move.disabled?move.closest('.row').querySelector('.rowmain'):move).focus({preventScroll:true});
  }
 }
 if(el.id==='close')modal.close();
 if(el.id==='back'&&returnView)returnView();
 if(el.id==='find'){if($('#cabinet')?.dataset.mode){location.assign('/#destinations');return}modal.close();if(pageMode)leavePage();reset();goPlaces(true)}
 if(el.id==='reset'){reset();refresh();($('#filters').hidden?$('#popularFilters'):term).focus()}
 if(el.id==='download')download();
 if(d.section&&(el.closest('nav')||el.classList.contains('brand'))&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  closeMenus();const link='#'+d.section;
  e.preventDefault();
  if(modal.open)modal.close();
  if(pageMode)leavePage();
  if(link==='#destinations'){goPlaces(expanded,true);return}
  if(link==='#home'){reset();popularFiltersOpen=expanded=false;renderDestinations()}
  recordView(link.slice(1),true);
  $(link).scrollIntoView({block:'start'});
 }
});
if(window.document){
 $('#staticContent')?.remove();
 if(lang>CYR_UZ&&!dictionary())window.localeReady=loadLanguage(languageCode()).then(ok=>{if(ok){render();restoreView();refreshDialog()}});
}
render();
if(window.history){
 if(!$('#cabinet')?.dataset.mode){syncAddress();startSlideshow()}
 if(location.hash||location.search)restoreView();
 // direct: the address was typed, reloaded or followed from another site, so the place is a page of its own.
 const openGuide=(direct=false)=>{
  const card=currentCard();
  const id=card?.kind==='manzil'&&/^\d+$/.test(card.id)?canonicalId(+card.id):null;
  const place=id===null?null:byId(id);
  if(place&&window.sayrEdits?.place?.[id]!==null&&(direct||history.state?.page)){showPlacePage(id);return}
  if(pageMode)leavePage();
  if(place)showPlace(id,true);
 };
 openGuide(true);markSection();
 suggestLanguage();
 window.addEventListener('resize',setQueryHint);
 window.addEventListener('resize',fitHeading);
 document.fonts?.ready.then(fitHeading);
 window.addEventListener('popstate',()=>{
  closeMenus();
  if(modal.open)modal.close();
  if(viewer.open)viewer.close();
  const preferred=preferredLanguage(read('lang',lang),new URLSearchParams(location.search));
  if(lang!==preferred){lang=preferred;render();if(lang>CYR_UZ&&!dictionary())loadLanguage(languageCode()).then(ok=>{if(ok){render();refreshDialog()}})}
  restoreView();openGuide();
 });
 window.addEventListener('storage',e=>{
  if(e.key==='sayr-theme'||e.key===null){
   themeChoice=read('theme',null);
   renderTheme();
  }
  if(window.SayrMarket?.signed()||e.key!=='sayr-list'&&e.key!==null)return;
  const list=read('list',[]);
  if(!Array.isArray(list))return;
  saved=savedPlaces(list);
  updateSaved();syncHearts();
  if(modal.open&&modal.dataset.view==='saved')showSaved(true);
 });
}
if(['#destinations','#routes','#tips'].includes(location.hash))requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}));
