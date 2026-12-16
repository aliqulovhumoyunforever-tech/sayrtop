'use strict';
const NEW_UZ=3, CYR_UZ=4;
const languages=['uz','en','ru','uz-Latn','uz-Cyrl',...Object.keys(sayrLocales)];
const rtlLanguages=new Set(['ar','fa','he','ps','sd','ug','ur','ckb']);
const languageCode=()=>languages[lang];
const dictionary=()=>sayrLocales[languageCode()]?.Home?sayrLocales[languageCode()]:undefined;
const webLanguage=()=>lang===2?'ru':lang===1||lang>CYR_UZ?'en':'uz';

// English and Russian have their own addresses under /en and /ru. Uzbek stays at the root.
const pathLanguages={en:1,ru:2};
function splitPath(pathname){
 const found=/^\/(en|ru)(?=\/|$)(.*)$/.exec(pathname||'/');
 return found?{code:found[1],rest:found[2]||'/'}:{code:'',rest:pathname||'/'};
}
const pathPrefix=()=>lang===1?'/en':lang===2?'/ru':'';
// /en and /ru are the home pages of their languages; other pages add their path.
const localPath=rest=>{const prefix=pathPrefix();return prefix&&rest==='/'?prefix:prefix+rest};
function preferredLanguage(value,params,pathname=globalThis.location?.pathname){
 const script=params.get('alifbo');
 if(script==='yangi')return NEW_UZ;
 if(['kiril','kirill','cyrl'].includes(script))return CYR_UZ;
 const code=params.get('lang');
 if(code&&languages.includes(code))return languages.indexOf(code);
 const prefix=splitPath(pathname).code;
 if(prefix)return pathLanguages[prefix];
 if(typeof value==='string')return Math.max(languages.indexOf(value),0);
 return Number.isInteger(value)&&value>=0&&value<=CYR_UZ?value:0;
}
function persistLanguage(i){
 if(!languages[i])return;
 lang=i;
 write('lang',i>CYR_UZ?languageCode():i);
 const url=new URL(location.href);
 url.searchParams.delete('alifbo');
 url.searchParams.delete('lang');
 if(i===NEW_UZ||i===CYR_UZ)url.searchParams.set('alifbo',i===NEW_UZ?'yangi':'kiril');
 else if(i>CYR_UZ)url.searchParams.set('lang',languageCode());
 url.pathname=localPath(splitPath(url.pathname).rest);
 if(url.href!==location.href)history.replaceState(history.state,'',url);
}

// Transliterate displayed Uzbek only. Leave source IDs, links, proper brand names and codes intact.
const uzLetters={a:'а',b:'б',d:'д',e:'е',f:'ф',g:'г',h:'ҳ',i:'и',j:'ж',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',q:'қ',r:'р',s:'с',t:'т',u:'у',v:'в',x:'х',y:'й',z:'з',c:'ц',w:'в','ö':'ў','ğ':'ғ','ş':'ш','ç':'ч',"'":'ъ'};
const uzPairs={sh:'ш',ch:'ч',ya:'я',yu:'ю',yo:'ё',ye:'е'};
const uzBrands=/^(Sayr|ChatGPT|OpenAI|Payme|Click|Google|Maps|Telegram|WhatsApp|YouTube|iOS|Android|Instagram|WiFi|Facebook|Tripadvisor|Booking|Yandex|OrexCA|Airbnb|WebP|Uzbekistan|Transfers|Travel|Advantour|CraftnCulture|Uzcard|Humo|Visa|Mastercard|OsmAnd|Email|Safari|Chrome)$/i;
const uzExceptions={obyekt:'объект',subyekt:'субъект',sentyabr:'сентябрь',sentabr:'сентябрь',oktabr:'октябрь',noyabr:'ноябрь',dekabr:'декабрь',yanvar:'январь',fevral:'февраль',aprel:'апрель',iyun:'июнь',iyul:'июль',albom:'альбом',festival:'фестиваль',kompyuter:'компьютер',intervyu:'интервью',poyezd:'поезд',sayyoh:'сайёҳ',sayyohlik:'сайёҳлик',muzey:'музей',konsert:'концерт',sirk:'цирк',sivilizatsiya:'цивилизация',shveysariya:'швейцария'};
function uzWord(word){
 if(uzBrands.test(word)||/^(?:USD|UZS|EUR|GBP|RUB|CNY|KZT|AED|UZ|UZB|FAQ|PIN|URL|JPG|PNG|PDF|GPS|GIS|ATM|SIM|SMS|QR|IT|ID|MB|GB|UNESCO|UNWTO|UNDP|USAID|IATA|API|OSM|HTML|HTTPS?|WI|FI|[IVXLCDM]+)$/.test(word))return word;
 const input=word.replace(/[‘’ʻʼ’\x60]/g,"'").replace(/([oOgG])'/g,(_,c)=>({o:'ö',g:'ğ',O:'Ö',G:'Ğ'})[c]);
 const lower=input.toLowerCase(),caps=input.length>1&&input===input.toUpperCase();
 const upper=(c,i)=>input[i]!==lower[i]?c.toUpperCase():c;
 const exception=uzExceptions[lower];
 if(typeof exception==='string')return caps?exception.toUpperCase():upper(exception[0],0)+exception.slice(1);
 let result='';
 for(let i=0;i<lower.length;i++){
  const c=lower[i],pair=lower.slice(i,i+2);
  let out=uzLetters[c]||c;
  if(pair==='ye'&&i>0&&!/[aeiouö']/.test(lower[i-1])){result+=/^(?:ob|sub)$/.test(lower.slice(0,i))?'ъе':'ье';i++;continue}
  else if(uzPairs[pair]){out=uzPairs[pair];result+=upper(out,i++);continue}
  else if(pair==='ts'&&/^(?:tsiy|tsion|tsent|tsirk|tser|tsikl)/.test(lower.slice(i))){result+=upper('ц',i++);continue}
  else if(c==='e'&&(!i||/[aeiouö]/.test(lower[i-1])))out='э';
  else if(c==="'"&&lower[i-1]==='s'&&lower[i+1]==='h')continue;
  result+=upper(out,i);
 }
 return result.replace(/сивилизац/gi,v=>v[0]==='С'?'Цивилизац':'цивилизац');
}
const uzPattern=/<[^>]+>|https?:\/\/[^\s<]+|[\w.+-]+@[\w.-]+|(?:[a-z\d-]+\.)+(?:uz|org|net|com|travel|gov)\b[^\s<]*|Tashkent City Park|IT School|Eko fish|[a-zöğşç]+(?:[‘’ʻʼ'\x60][a-zöğşç]+)*(?:[‘’ʻʼ'\x60](?=$|[\s.,;:!?)]))?/gi;
function cyrillic(text){
 return text.replace(uzPattern,part=>{
  if(/[<@. /]/.test(part))return part;
  const trailing=/[^og][‘’ʻʼ'\x60]$/i.test(part);
  return trailing?uzWord(part.slice(0,-1))+part.slice(-1):uzWord(part);
 });
}
const uzDisplay=s=>lang===NEW_UZ?newAlphabet(s):lang===CYR_UZ?cyrillic(s):s;

const coreAliases={
 'View all':'All','Show less':'Close','All destinations':'Destinations','All services':'Services','Regional services':'Services',
 'Suggested itineraries':'Itineraries','My itinerary':'My trip','Suggested plan':'Itineraries','Search services':'Search','Find a place':'Search',
 'Previous':'Back','Next page':'Next','Previous page':'Back','Shortlist':'Saved','Find on map':'View on map','Source':'Sources',
 'Switch to dark mode':'Dark mode','Travel tip':'Travel tips','History and origins':'History','services':'Services','Destination':'Destinations',
 'itinerary':'Itineraries','itineraries':'Itineraries','stops':'Destinations','Places found':'Destinations','All languages':'Language','Interest':'All interests','Service type':'Services',
 'Contact provider':'Contact','Ask for price':'Contact','View details':'Details','Contact details':'Contact','Learn more':'Details',
 'More details':'Details','More info':'Details','Get in touch':'Contact','View offer':'Details','Plan a trip':'My trip',
 'All destinations and regions':'All regions','Price on request':'Contact','Guide profile':'Details'
};
const dictionariesLoading=new Map();
function loadLanguage(code){
 if(!Object.hasOwn(sayrLocales,code)||sayrLocales[code].Home)return Promise.resolve(true);
 if(!dictionariesLoading.has(code)){
  dictionariesLoading.set(code,fetch('/i18n/'+encodeURIComponent(code)+'.json').then(async res=>{
   if(!res.ok)throw Error();
   const d=await res.json();
   if(d.dictionary?.code!==code||!d.dictionary.Home)throw Error();
   Object.assign(sayrLocales[code],d.dictionary);locationLabels[code]=d.labels;
   return true;
  }).catch(()=>{dictionariesLoading.delete(code);feedback('Til yuklanmadi · Language unavailable');return false}));
 }
 return dictionariesLoading.get(code);
}
const worldTerms=(()=>{
 const names='Price|Price on request|Request a quote|Send request|Date|Guests|Nights|Phone|Call|Book on Sayr|Copy link|Help|Privacy|Terms of use|Disputes and refunds|Source|My bookings|Confirm|Cancel|Listed fee|Total|Ask the provider|person|group|room|1 night|External listing|Average bill|Partial translation|Services nearby|View source|Sign in with ChatGPT|Area|Address|Locality|Service type|Book|Add to trip|Estimated cost|Departure point and preferences'.split('|');
 const rows={
 de:'Preis|Preis auf Anfrage|Angebot anfragen|Anfrage senden|Datum|Gäste|Nächte|Telefon|Anrufen|Über Sayr buchen|Link kopieren|Hilfe|Datenschutz|Nutzungsbedingungen|Beschwerden und Erstattungen|Quelle|Meine Buchungen|Bestätigen|Abbrechen|Angegebener Preis|Gesamt|Beim Anbieter erfragen|Person|Gruppe|Zimmer|1 Nacht|Externes Angebot|Durchschnittsrechnung|Teilweise übersetzt|Angebote in der Nähe|Quelle öffnen|Mit ChatGPT anmelden|Region|Adresse|Ort|Leistungsart|Buchen|Zur Reise hinzufügen|Geschätzte Kosten|Abfahrtsort und Wünsche',
 fr:'Prix|Prix sur demande|Demander un devis|Envoyer la demande|Date|Voyageurs|Nuits|Téléphone|Appeler|Réserver sur Sayr|Copier le lien|Aide|Confidentialité|Conditions d’utilisation|Litiges et remboursements|Source|Mes réservations|Confirmer|Annuler|Prix indiqué|Total|Contacter le prestataire|personne|groupe|chambre|1 nuit|Offre externe|Addition moyenne|Traduction partielle|Services à proximité|Voir la source|Se connecter avec ChatGPT|Région|Adresse|Localité|Type de service|Réserver|Ajouter au voyage|Coût estimé|Lieu de départ et préférences',
 tr:'Fiyat|Fiyat sorunuz|Teklif iste|Talebi gönder|Tarih|Kişi|Gece|Telefon|Ara|Sayr ile rezervasyon|Bağlantıyı kopyala|Yardım|Gizlilik|Kullanım koşulları|İtiraz ve iadeler|Kaynak|Rezervasyonlarım|Onayla|İptal|Belirtilen fiyat|Toplam|Sağlayıcıya sorun|kişi|grup|oda|1 gece|Harici ilan|Ortalama hesap|Kısmi çeviri|Yakındaki hizmetler|Kaynağı aç|ChatGPT ile giriş yap|Bölge|Adres|Yerleşim|Hizmet türü|Rezervasyon yap|Geziye ekle|Tahmini maliyet|Kalkış yeri ve tercihler',
 es:'Precio|Precio a consultar|Pedir presupuesto|Enviar solicitud|Fecha|Viajeros|Noches|Teléfono|Llamar|Reservar en Sayr|Copiar enlace|Ayuda|Privacidad|Condiciones de uso|Reclamaciones y reembolsos|Fuente|Mis reservas|Confirmar|Cancelar|Precio publicado|Total|Consultar al proveedor|persona|grupo|habitación|1 noche|Oferta externa|Cuenta media|Traducción parcial|Servicios cercanos|Ver fuente|Acceder con ChatGPT|Región|Dirección|Localidad|Tipo de servicio|Reservar|Añadir al viaje|Coste estimado|Salida y preferencias',
 zh:'价格|询价|获取报价|发送请求|日期|人数|晚数|电话|拨打电话|在 Sayr 预订|复制链接|帮助|隐私|使用条款|争议与退款|来源|我的预订|确认|取消|标价|总计|请咨询服务商|人|团体|房间|一晚|外部服务|平均消费|部分翻译|附近服务|查看来源|通过 ChatGPT 登录|地区|地址|地点|服务类型|预订|添加至行程|预估费用|出发地点和偏好',
 ar:'السعر|السعر عند الطلب|اطلب عرض سعر|إرسال الطلب|التاريخ|الضيوف|الليالي|الهاتف|اتصال|الحجز عبر Sayr|نسخ الرابط|المساعدة|الخصوصية|شروط الاستخدام|النزاعات واسترداد الأموال|المصدر|حجوزاتي|تأكيد|إلغاء|السعر المعلن|المجموع|اسأل مقدم الخدمة|شخص|مجموعة|غرفة|ليلة واحدة|عرض خارجي|متوسط الفاتورة|ترجمة جزئية|خدمات قريبة|عرض المصدر|تسجيل الدخول باستخدام ChatGPT|المنطقة|العنوان|الموقع|نوع الخدمة|احجز|إضافة إلى الرحلة|التكلفة التقديرية|مكان المغادرة والتفضيلات',
 ko:'가격|가격 문의|견적 요청|요청 보내기|날짜|인원|숙박 일수|전화|전화하기|Sayr에서 예약|링크 복사|도움말|개인정보|이용 약관|분쟁 및 환불|출처|내 예약|확인|취소|표시 가격|합계|업체에 문의|명|그룹|객실|1박|외부 서비스|평균 결제액|부분 번역|주변 서비스|출처 보기|ChatGPT로 로그인|지역|주소|장소|서비스 유형|예약|여행에 추가|예상 비용|출발지 및 요청 사항'
 };
 const terms={};
 for(const [code,values] of Object.entries(rows)){
  const items=values.split('|');
  terms[code]=Object.fromEntries(names.map((n,i)=>[n,items[i]]));
 }
 Object.assign(terms.de,{
 'Ulugh Beg Madrasa dates to 1417–1420. Sher-Dor and Tillya-Kori completed the three-sided square in the 17th century.':'Die Ulugbek-Medrese wurde von 1417 bis 1420 erbaut. Mit den Medresen Scher-Dor und Tillakori erhielt der Platz im 17. Jahrhundert seine heutige dreiseitige Form.',
 'Compare how builders from two eras shaped Registan.':'Am Registan lässt sich vergleichen, wie Baumeister aus zwei Epochen den Platz gestalteten.',
 'Find tigers and suns on Sher-Dor’s portal and the illusion of a gilded dome inside Tillya-Kori.':'Am Portal der Scher-Dor-Medrese sind Tiger und Sonnen zu sehen. In der Tillakori-Medrese erweckt die vergoldete Decke den Eindruck einer Kuppel.',
 'External listing. Confirm rates and dates with the provider. A quote request is not a reservation.':'Externes Angebot. Bestätigen Sie Preis und Termin direkt beim Anbieter. Eine Anfrage ist keine Buchung.',
 'Your request goes to the Sayr admin. View replies in your account. This does not reserve a spot. Do not include passport or card numbers.':'Ihre Anfrage geht an das Sayr-Team. Die Antwort finden Sie in Ihrem Konto. Dadurch wird kein Platz reserviert. Geben Sie keine Pass- oder Kartennummern an.',
 'Visit duration':'Besuchsdauer','Suggested visit':'Empfohlene Dauer','Travel tip':'Reisetipp','Photo':'Foto','Photo source':'Bildquelle','Photo gallery':'Fotogalerie','Source':'Quelle','Pilgrimage':'Pilgerreise','Loading…':'Wird geladen…','Submit':'Senden','Copy request':'Anfrage kopieren','Clear draft':'Entwurf löschen','Price listed':'Mit Preis','Lowest first':'Preis aufsteigend','Highest first':'Preis absteigend','All currencies':'Alle Währungen','All services':'Alle Leistungen','Sort':'Sortieren','Regional services':'Angebote in der Region','Transport':'Verkehr','Guide profile':'Profil des Reiseführers','Guide languages':'Sprachen der Führung'
 });
 return terms;
})();

function translateUI(parts){
 const d=dictionary(),en=parts[1];
 if(en===undefined)return parts[0];
 const custom=worldTerms[d.code];
 if(custom&&Object.hasOwn(custom,en))return custom[en];
 const labels=locationLabels[d.code];
 if(labels&&Object.hasOwn(labels,en))return labels[en];
 if(en==='Discover<em>Uzbekistan</em>')return d.line1+'<em>'+d.line2+'</em>';
 if(en==='Search services or places')return d.Services+' · '+d.Destinations;
 if(en==='Travel services in Uzbekistan')return d['Travel services']+' · '+(displayName(languageCode(),'UZ','region')||'Uzbekistan');
 if(en==='No places found'||en==='No services found')return '0 '+d[en==='No places found'?'Destinations':'Services'];
 const key=Object.hasOwn(coreAliases,en)?coreAliases[en]:en;
 if(Object.hasOwn(d,key)&&!['line1','line2','endonym','code'].includes(key))return d[key];
 if(en.length>=3&&/[a-z]/i.test(en))moreTranslations.remember(en);
 return en;
}
const nameFormatters=new Map();
function displayName(locale,code,type='language'){
 try{
  const k=locale+type;
  if(!nameFormatters.has(k))nameFormatters.set(k,new Intl.DisplayNames([locale,'en'],{type,fallback:'none'}));
  return nameFormatters.get(k).of(code)||'';
 }catch{return type==='region'?'Uzbekistan':''}
}

// Search by endonym, local name, English, Uzbek, Russian or ISO tag.
const languageKey=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036fʻʼ’‘' -]/g,'');
function languageRows(){
 const names=['O‘zbekcha','English','Русский','Özbekça','Ўзбекча'];
 const notes=['Lotin','','','Yangi alifbo','Кирилл'];
 const extraTags=['lotin latin ozbek uzbek','ingliz english','rus русский russian','yangi alifbo','kiril kirill cyrillic uzbek ўзбекча кирилл'];
 const rows=languages.map((code,id)=>{
  const name=names[id]||sayrLocales[code].endonym;
  const [uz,en,ru]=languageNames.get(code.split('-')[0]);
  const native=lang===0||lang===NEW_UZ||lang===CYR_UZ?uzDisplay(uz):
   lang===1?en:lang===2?ru:displayName(languageCode(),code);
  const hint=notes[id]||[native,en].find(x=>x&&languageKey(x)!==languageKey(name))||'';
  const suffix=/cha$/i.test(uz)?uz:uz+'cha';
  const terms=[name,code,hint,uz,en,ru,extraTags[id]||'',suffix,cyrillic(suffix),newAlphabet(suffix)];
  if(code==='kaa')terms.push('Karakalpak','Қарақалпақ');
  if(code==='zh')terms.push('Mandarin');
  if(code==='el')terms.push('grek','grekcha');
  if(code==='nl')terms.push('golland');
  if(code==='da')terms.push('daniya');
  if(code==='hu')terms.push('mojar');
  return {id,code,name,hint,keys:terms.filter(Boolean).map(languageKey)};
 });
 const priority=[0,CYR_UZ,NEW_UZ,1,2];
 return [...priority.map(i=>rows[i]),...rows.slice(5).sort((a,b)=>compareLabels(a.hint||a.name,b.hint||b.name))];
}
let menuRows=[];
function languageMatches(rows,text){
 const q=languageKey(text);
 if(!q)return rows;
 const score=r=>r.code===q?0:r.keys.includes(q)?1:r.keys.some(s=>s.startsWith(q))?2:3;
 return rows.filter(r=>r.keys.some(s=>s.includes(q))).sort((a,b)=>score(a)-score(b));
}
function filterLanguages(){
 const el=$('#languageList'),matches=languageMatches(menuRows,$('#langSearch').value);
 el.innerHTML=matches.map(({id,code,name,hint})=>
  '<button type="button" data-lang="'+id+'" aria-pressed="'+(id===lang)+'"><span><bdi lang="'+code+'">'+escPhoto(name)+'</bdi>'+
  '<small dir="auto">'+escPhoto([hint,id>CYR_UZ?tr('Qisman tarjima|Partial translation|Частичный перевод'):tr('Asosiy til yoki yozuv|Core language or script|Основной язык или алфавит')].filter(Boolean).join(' · '))+'</small>'+'</span><span class="lang-code" dir="ltr">'+(id===lang?icon('check',18):escPhoto(code))+'</span></button>'
 ).join('');
 el.scrollTop=0;
 $('#langCount').textContent=matches.length+' / '+menuRows.length;
 $('#langEmpty').hidden=!!matches.length;
}
function renderLanguage(){
 const root=document.documentElement;
 root.lang=languageCode();
 root.dir=rtlLanguages.has(languageCode())?'rtl':'ltr';
 root.dataset.world=String(lang>=CYR_UZ);
 const name=tr('Til|Language|Язык');
 const tag=['UZ','EN','RU','ÖZ','ЎЗ'][lang]||languageCode().toUpperCase();
 $('#lang').innerHTML=icon('globe',18)+tag+icon('down',14);
 $('#lang').setAttribute('aria-label',name+' · '+tag);
 const input=$('#langSearch');
 input.placeholder=name+' · '+t('submit');
 input.setAttribute('aria-label',input.placeholder);
 input.value='';
 $('#langEmpty').textContent=t('clear');
 $('#langSearchIcon').innerHTML=icon('search',18);
 menuRows=languageRows();
 filterLanguages();
}
function setupLanguagePicker(){
 const input=$('#langSearch');
 input.oninput=filterLanguages;
 $('#langEmpty').onclick=()=>{input.value='';filterLanguages();input.focus()};
 $('#lang').onclick=()=>{
  toggleMenu('languages','lang');
  if($('#languages').hidden)return;
  input.value='';filterLanguages();input.focus({preventScroll:true});
  const active=$('#languageList [aria-pressed="true"]');
  if(active)$('#languageList').scrollTop=Math.max(active.offsetTop-90,0);
 };
 $('#languages').onkeydown=e=>{
  if(e.isComposing)return;
  const choices=$$('#languageList button');
  if(e.key==='Enter'&&e.target===input){e.preventDefault();choices[0]?.click();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  const idx=choices.indexOf(e.target)+(e.key==='ArrowUp'?-1:1);
  (idx<0?input:choices[idx]||input).focus();
 };
}

// Translate remaining editorial English copy on device when the browser has a language pair.
// Only strings from tr() are eligible. Forms, provider names and user data are never submitted.
const moreTranslations=(()=>{
 const known=new Set(),cache=new Map();
 let version=0,translator,watch,visible;
 const remember=text=>{known.add(text)};
 async function start(){
  const ticket=++version;
  watch?.disconnect();visible?.disconnect();translator?.destroy?.();
  translator=null;cache.clear();known.clear();
  const option=$('#langDownload');
  option.hidden=true;
  if(!dictionary()||!window.Translator||!window.IntersectionObserver)return;
  const config={sourceLanguage:'en',targetLanguage:languageCode()};
  let state;
  try{state=await window.Translator.availability(config)}catch{return}
  if(ticket!==version||state==='unavailable')return;
  async function enable(){
   option.disabled=true;
   try{
    const client=await window.Translator.create(config);
    if(ticket!==version){client.destroy?.();return}
    translator=client;option.hidden=true;
    observe(client,ticket);
   }catch{
    if(ticket===version){
     option.disabled=false;
     option.textContent='Translation unavailable · '+t('back');
     option.onclick=()=>{option.hidden=true};
    }
   }
  }
  if(state==='available'){await enable();return}
  option.hidden=false;option.disabled=false;
  option.textContent='↓ Download translation · EN → '+languageCode().toUpperCase();
  option.onclick=()=>{option.textContent='Downloading…';enable()};
 }
 function observe(client,ticket){
  async function localize(node){
   const original=node.data,phrase=original.trim();
   if(!known.has(phrase)||!node.isConnected||ticket!==version)return;
   if(!cache.has(phrase)){
    const pending=client.translate(phrase).catch(()=>phrase);
    cache.set(phrase,pending);
   }
   const result=await cache.get(phrase);
   if(result&&node.isConnected&&node.data===original&&ticket===version)node.data=original.replace(phrase,()=>result);
  }
  visible=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(!entry.isIntersecting)continue;
    visible.unobserve(entry.target);
    for(const n of entry.target.childNodes)if(n.nodeType===3)localize(n);
   }
  },{rootMargin:'60px'});
  function scan(root){
   if(ticket!==version||!root.isConnected)return;
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   for(let n=root.nodeType===3?root:walker.nextNode();n;n=walker.nextNode()){
    if(!known.has(n.data.trim()))continue;
    const el=n.parentElement;
    if(el&&!el.closest('#languages,script,style,option,textarea,[contenteditable],.m-review,.m-vendor,.m-form'))visible.observe(el);
   }
  }
  watch=new MutationObserver(records=>{
   for(const r of records){
    for(const old of r.removedNodes)if(old.nodeType===1){
     visible.unobserve(old);old.querySelectorAll('*').forEach(el=>visible.unobserve(el));
    }
    for(const added of r.addedNodes)scan(added);
   }
  });
  watch.observe(document.body,{childList:true,subtree:true});
  scan(document.body);
 }
 return {start,remember};
})();

// Common spelling variants in scripts which cannot be normalized to the Latin index.
const cityAliases={
 'Samarkand':'撒马尔罕|撒馬爾罕|サマルカンド|사마르칸트|سمرقند|סמרקנד|समरकंद|সমরকন্দ|Semerkant|Samarcande|Samarcanda|Самарқанд',
 'Tashkent':'塔什干|タシュケント|타슈켄트|طشقند|تاشکند|טַשְׁקֵנְט|טאשקנט|ताशकंद|তাসখন্দ|Taşkent|Tachkent|Taschkent',
 'Bukhara':'布哈拉|ブハラ|부하라|بخارى|بخارا|בוכרה|बुखारा|বুখারা|Buhara|Boukhara|Buchara',
 'Khiva':'希瓦|ヒヴァ|ヒバ|히바|خيوة|خیوه|חיווה|खीवा|Hive|Chiwa',
 'Registan':'雷吉斯坦|列吉斯坦|レギスタン|레기스탄|ريجستان|ریگستان|रेगिस्तान|Registán|Régistan'
};
const categoryTerms=['History','Nature','Food','Culture','Crafts','Agritourism','Tours','Guides','Stays','Transport','Activities','Operators'];
const lookupTranslations=new Map();
function searchText(input){
 const d=dictionary();
 if(!d)return input;
 if(!lookupTranslations.has(d)){
  const aliases=new Map();
  for(const [city,list] of Object.entries(cityAliases))for(const alias of list.split('|'))aliases.set(alias.toLowerCase(),city);
  for(const key of categoryTerms)aliases.set(d[key].toLowerCase(),key);
  for(const [key,label] of Object.entries(locationLabels[d.code]||{})){
   aliases.set(label.toLowerCase(),key==='Flower Festival at Bobur Park'?'Babur Memorial Park':key);
  }
  lookupTranslations.set(d,aliases);
 }
 const names=lookupTranslations.get(d);
 return names.get(input.trim().toLowerCase())||input.replace(/[^\s,;]+/gu,part=>names.get(part.toLowerCase())||part);
}

// Measure after fonts load and on resize so both headline lines fit narrower viewports.
function fitHeading(){
 const title=$('h1');
 title.style.fontSize='';
 if(lang<CYR_UZ)return;
 const limit=title.parentElement.clientWidth;
 title.style.whiteSpace='nowrap';
 const ideal=title.scrollWidth;
 if(limit&&ideal>limit){
  const px=parseFloat(getComputedStyle(title).fontSize)*limit/ideal;
  title.style.fontSize=Math.max(27,px-1)+'px';
 }
 title.style.whiteSpace='';
}
