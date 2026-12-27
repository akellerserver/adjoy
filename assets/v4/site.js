'use strict';
const changeAt=Date.parse("2027-01-15T00:00:00+03:00");
const packages=[
 {zone:"tr",months:1,now:550,next:1000},
 {zone:"tr",months:3,now:950,next:1500},
 {zone:"tr",months:6,now:1350,next:2000},
 {zone:"tr",months:12,now:1950,next:2500},
 {zone:"eu",months:12,now:75,next:90}
];
const zoneLabel={tr:"Türkiye",eu:"Yurt dışı"};
const currentPeriod=t=>t>=changeAt?"next":"now";
const formatPrice=(value,zone)=>value.toLocaleString("tr-TR",{minimumFractionDigits:Number.isInteger(value)?0:2,maximumFractionDigits:2})+" "+(zone==="tr"?"TL":"€");
const quote=(p,period)=>({label:zoneLabel[p.zone]+" · "+p.months+" ay",total:formatPrice(p[period],p.zone),perMonth:formatPrice(p[period]/p.months,p.zone)});
const orderCopy=(p,period)=>"Merhaba ADJOY, "+zoneLabel[p.zone]+" için "+p.months+" aylık IPTV paketini "+quote(p,period).total+" toplam ücretle satın almak istiyorum. Aktivasyon için yardımcı olur musunuz?";

const apps=[["IBO Player",[["1 Yıl",250],["Süresiz",600]]],["Bob Player",[["1 Yıl",250],["Süresiz",600]]],["Duplex TV",[["1 Yıl",250],["Süresiz",600]]],["SmartOne IPTV",[["1 Yıl",250],["Süresiz",900]]],["IBOXX Player",[["1 Yıl",250],["Süresiz",625]]],["ABE Player TV",[["1 Yıl",250],["Süresiz",625]]],["MAC Player",[["1 Yıl",250],["Süresiz",625]]],["Virginia TV",[["1 Yıl",250]]],["All Player",[["1 Yıl",250],["Süresiz",625]]],["Hush Play",[["1 Yıl",250],["Süresiz",625]]],["KTN Player",[["1 Yıl",250],["Süresiz",625]]],["Family Player",[["1 Yıl",250],["Süresiz",625]]],["IBOSS Player",[["1 Yıl",250],["Süresiz",625]]],["King 4K Player",[["1 Yıl",250],["Süresiz",625]]],["IBO STB",[["1 Yıl",250],["Süresiz",625]]],["Bob Pro",[["1 Yıl",250],["Süresiz",625]]],["Bob Premium",[["1 Yıl",250],["Süresiz",625]]],["IBOSOL Player",[["1 Yıl",250],["Süresiz",625]]],["Flixnet",[["1 Yıl",250],["Süresiz",625]]],["SmartOne Pro",[["1 Yıl",250],["Süresiz",625]]],["IBO Player Pro",[["1 Yıl",250],["Süresiz",625]]],["HotPlayer",[["1 Yıl",260],["Süresiz",650]]],["Smarters Player",[["1 Yıl",250],["Süresiz",625]]],["Duplecast",[["1 Yıl",250],["3 Yıl",625]]],["Miro Player",[["1 Yıl",250]]],["Diğer Oynatıcılar",[["1 Yıl · Tek uygulama",250],["Süresiz · Tek uygulama",625]]],["DuplexPlay",[["1 Yıl · Bilgi al",null]]],["10'lu Bayi Seti",[["10’lu set · Bilgi al",null]]]];
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icon=(name)=>'<svg aria-hidden="true" class="i"><use href="#'+name+'"/></svg>';
all('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i));
const modal=$('#popup'), panel=$('#panel'), burger=$('.burger'), navigation=$('nav');
let region="tr",period="",dialogKind="",selectedPlan=null,deviceId=0;
function datePeriod(){return currentPeriod(Date.now())}
const planFor=zone=>packages.find(p=>p.zone===zone&&p.months===12);
const saving=p=>formatPrice(p.next-p.now,p.zone);
const pad=n=>String(n).padStart(2,'0');
function remaining(at){
 const seconds=Math.max(0,Math.ceil((changeAt-at)/1000));
 return Math.floor(seconds/86400)+' gün '+pad(Math.floor(seconds/3600)%24)+':'+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60);
}

function showBox(kind,heading,content){
 dialogKind=kind;panel.innerHTML='<h2 id="popupTitle" tabindex="-1">'+heading+'</h2>'+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function showRates(){
 const after=currentPeriod(Date.now())==='next';
 const rows=packages.map(p=>'<tr><th scope="row">'+p.months+' ay<span>'+zoneLabel[p.zone]+'</span></th><td>'+formatPrice(p.now,p.zone)+'</td><td>'+formatPrice(p.next,p.zone)+'</td></tr>').join('');
 const intro='<p>Yeni fiyatlar 15 Ocak 2027’de Türkiye saatiyle 00.00’da '+(after?'yürürlüğe girdi.':'geçerli olacak.')+'</p>';
 const table='<table class="priceTable" aria-label="Paket fiyatları karşılaştırması"><thead><tr><th scope="col">Paket</th><th scope="col"><span>14 Ocak</span>dahil</th><th scope="col"><span>15 Ocak’tan</span>itibaren</th></tr></thead><tbody>'+rows+'</tbody></table>';
 const note='<p class="msg">Fiyatlar paketin tamamı içindir. Uygulama lisans ücretleri değişmiyor.</p>';
 const action='<button class="primary" data-back>Paketlere dön</button>';
 showBox('prices','15 Ocak fiyatları',intro+table+note+action);
}

function dropdown(title,id,options,value){
 return '<label class="field">'+title+'<span><select id="'+id+'">'+options.map((v,i)=>'<option value="'+i+'"'+(i===value?' selected':'')+'>'+v+'</option>').join('')+'</select>'+icon('chev')+'</span></label>';
}

const genres=[
 ['Canlı TV','Günün yayın akışı','Haberleri, gündüz programlarını ve akşam kuşağını yayın saatinde izle. Takip ettiğin kanalın bölgen için geçerli listede olup olmadığını sor.','Hangi kanalı izlemek istiyorsun?','Örn. Ulusal haber kanalları'],
 ['Spor','Maçtan önce kontrol et','Lig yayınlarından maç sonu yorumlarına kadar takip ettiğin karşılaşmayı bize yaz. Tarihi ve takımları da eklersen doğru yayını kontrol edebiliriz.','Hangi maçı ya da ligi arıyorsun?','Örn. Bu hafta sonundaki derbi'],
 ['Film','Sinema kanalları ve film arşivi','Yayındaki filme katıl ya da arşivden seçip baştan izle. Aradığın filmin adını ve altyazı veya dublaj tercihini bize ilet.','Hangi filmi merak ediyorsun?','Örn. Türkçe dublajlı bilim kurgu filmleri'],
 ['Dizi','İstediğin sezonu bul','Dizileri yayın saatinde takip et veya arşivdeki bölümleri sana uygun zamanda aç. Dizi adını ve sezonu yazarak güncel bölümleri sor.','Hangi diziyi takip ediyorsun?','Dizi adı ve sezon numarası']
];
let category=0;
const questions=genres.map(()=>''), categoryInput=$('#programInput');
function selectGenre(index){
 questions[category]=categoryInput.value||'';
 category=index;const [name,title,body,label,example]=genres[index];
 all('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.choice)===index));
 $('#programTitle').textContent=title;$('#programDetail').textContent=body;
 $('#programLabel').textContent=label;
 categoryInput.placeholder=example;categoryInput.value=questions[index];
}
$('#askForm').addEventListener('submit',event=>{event.preventDefault();chat('content')});
selectGenre(0);
function makeContentQuestion(zone,query,type){
 const context=zone==='eu'?'yurt dışından':'Türkiye’den';
 return 'Merhaba ADJOY, '+context+' izleyeceğim. '+(query?'“'+query+'” için bilgi alabilir miyim?':'Güncel '+type.toLocaleLowerCase('tr-TR')+' listesini paylaşabilir misiniz?')+'\nKategori · '+type;
}

const devices=[
 ['Samsung TV','tv','Samsung Smart TV',['Ana ekrandaki uygulama mağazasını aç.','IBO Player veya SmartOne IPTV’yi ara. Mağazada görünen uygulamanın tam adını kontrol et.','TV modelini ve bulduğun uygulamanın adını ilet. Test için birlikte kurulum yapalım.'],'Uygulama görünmüyorsa TV’nin model kodunu yaz. Uyum, modele ve mağaza bölgesine göre değişebilir.'],
 ['LG TV','tv','LG Smart TV',['Ana ekrandan Apps veya LG Content Store’u aç.','IBO Player ya da SmartOne IPTV’yi ara. Modeline uygun seçenekleri kontrol et.','Uygulama adını ve TV modelini bize yaz. İlk yayını denemene yardımcı olalım.'],'Uygulamayı bulamadıysan model kodunu ilet. Uygun seçenekleri birlikte kontrol edelim.'],
 ['Android TV / TV Box','box','Android TV, Google TV ve TV Box',['Ayarlar menüsünden cihazının modeline ve Android sürümüne bak.','Kullandığın bir oynatıcı varsa adını yaz. Yoksa cihazına uygun uygulamayı bize sor.','Kurulumdan sonra deneme bilgilerinle giriş yap. Kumandayla kanal ve ses geçişlerini kontrol et.'],'Televizyonun markası tek başına işletim sistemini göstermez. Emin değilsen modelini yazabilirsin.'],
 ['Android telefon','phone','Android telefon ve tablet',['Telefonunun modelini ve Android sürümünü kontrol et.','Kullandığın oynatıcıyı belirt veya uygun uygulama için bize yaz.','Uygulamayı aç, test bilgilerinle giriş yap ve kendi bağlantında yayını dene.'],'Mobil veri tüketimini azaltmak için ilk denemeni Wi-Fi üzerinden yapabilirsin.'],
 ['iPhone / iPad','tablet','iPhone ve iPad',['Cihaz modelini ve varsa kullandığın oynatıcının adını ilet.','Birlikte seçtiğimiz uygulamayı App Store’da bulup yükle.','Test bilgilerinle giriş yap. Tam ekranda görüntüyü ve ses seçeneklerini kontrol et.'],'Oynatıcı ücretliyse lisans gereksinimini satın almadan önce sorabilirsin.'],
 ['Windows','pc','Windows bilgisayar',['Kullandığın Windows sürümünü kontrol et.','Bilgisayarın için güncel uygulama ve kurulum bilgisini WhatsApp’tan iste.','Uygulamayı kurup deneme bilgilerinle giriş yap. Tam ekran görüntüyü ve sesi dene.'],'Bilgisayarını televizyona bağlıyorsan ses çıkışını da kontrol et.'],
 ['Diğer / Emin değilim','chat','Cihazını birlikte kontrol edelim',['Cihazın marka ve modelini bul. Televizyonda genellikle Ayarlar menüsünde yer alır.','Varsa kullandığın uygulamanın adını da not et.','Cihaz bilgilerini bize yaz. Uygun oynatıcıyı ve deneme imkânını birlikte kontrol edelim.'],'Model adı yeterli. Şifre, seri numarası veya kart bilgisi paylaşma.'],
 ['Smart TV','tv','Smart TV’de ilk kurulum',['Televizyonunda Ayarlar menüsünü aç. Cihaz bilgileri bölümünde marka ve modelini bul.','Samsung, LG veya Android TV kullanıyorsan listeden seçerek kendi kurulum adımlarını görebilirsin.','Markan listede yoksa model adını WhatsApp’tan yaz. Uyumlu bir oynatıcı olup olmadığını birlikte kontrol edelim.'],'Uyumlu televizyonlarda ek kutu gerekmez. Uygulama seçimini modeline göre yapalım.']
];
let chosenDevice=-1;
const deviceNames=()=>['Cihazımı sonra belirteceğim',...devices.map(d=>d[0])];
function selectDevice(n,explicit=true){
 deviceId=n;
 if(explicit)chosenDevice=n;
 const d=devices[n];
 all('[data-device]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.device)===n));
 $('#deviceTitle').textContent=d[2];
 $('#steps').innerHTML=d[3].map(t=>'<li>'+t+'</li>').join('');
 $('#deviceNote').textContent=d[4];
}
$('#devices').innerHTML=[7,0,1,2,3,4,5,6].map(n=>'<button data-device="'+n+'">'+icon(devices[n][1])+devices[n][0]+icon('arr')+'</button>').join('');
selectDevice(7,false);
let activeSlide=0;
const themes=['Spor','Film','Dizi'];
const leads=['Canlı TV, spor, film ve diziler tüm paketlerde. Karar vermeden önce kendi ekranında ücretsiz dene.','Sinema kanallarını ve film arşivini keşfet. Aradığın filmi dil tercihinle birlikte sor.','Takip ettiğin diziyi, sezonu ya da bölümü bize yaz. Arşivde olup olmadığını kontrol edelim.'];
function setSlide(n){
 activeSlide=(n+3)%3;
 $('#stage').dataset.theme=String(activeSlide);
 $('#lead').textContent=leads[activeSlide];
 all('[data-poster]').forEach(b=>{
  const n=+b.dataset.poster,side=['center','right','left'][(n-activeSlide+3)%3];
  b.dataset.side=side;
  b.setAttribute('aria-label',themes[n]+(side==='center'?' içeriklerini incele':' görselini öne al'));
 });
 all('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.slide===activeSlide));
}
function goSection(id){
 document.getElementById(id).scrollIntoView({block:'start'});
}
let point=null,swipedUntil=0;
const deck=$('#deck');
deck.addEventListener('touchstart',e=>{point=e.touches.length===1?e.touches[0]:null},{passive:true});
deck.addEventListener('touchend',e=>{
 if(!point||!e.changedTouches.length)return;
 const end=e.changedTouches[0],dx=end.clientX-point.clientX,dy=end.clientY-point.clientY;
 if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.4){setSlide(activeSlide+(dx<0?1:-1));swipedUntil=Date.now()+350}
 point=null;
},{passive:true});
$('.showcase').addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();setSlide(activeSlide+(e.key==='ArrowRight'?1:-1));
  $('[data-slide="'+activeSlide+'"]').focus({preventScroll:true});
 }
});
let domesticMonths=12;
const byZone=z=>packages.filter(p=>p.zone===z);
const focusPlan=()=>packages.find(p=>p.zone===region&&(p.months===domesticMonths||region==='eu'));
function setPlan(p){
 region=p.zone;
 if(region==='tr')domesticMonths=p.months;
 render();
}
function renderTicket(){
 const p=focusPlan(),q=quote(p,period),annual=p.months===12;
 all('[data-months]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.months)===p.months));
 $('#planName').textContent=q.label+' · Toplam ödeme';
 $('#planTotal').textContent=q.total;
 $('#per').textContent=p.months===1?'Tek seferlik ödeme':'Aylık karşılığı '+q.perMonth+' · Tek ödeme';
 $('#bonus').hidden=!annual;
 $('#giftNote').hidden=!annual;
 $('#buy').setAttribute('aria-label',q.label+' paketini '+q.total+' toplam ücretle satın al');
 $('#changeLine').hidden=period!=='now';
 $('#changeLine').innerHTML=period==='now'?icon('calendar')+'<span>15 Ocak 2027’de <b>'+formatPrice(p.next,p.zone)+'</b></span><span class="delta">'+saving(p)+' fark</span><button data-compare>Tüm fiyatları gör '+icon('arr')+'</button>':'';
 $('#dockLabel').textContent=q.label;
 $('#dockAmount').textContent=q.total;
}
function render(){
 $('#notice').hidden=period!=='now';
 $('#noticeText').textContent='15 Ocak 2027’de fiyatlar değişiyor.';
 $('#noticeAction').textContent='Yeni fiyatları gör';
 updateCountdown(Date.now());
 all('[data-region]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.region===region));
 const eu=region==='eu';
 $('#cards').hidden=eu;
 $('#cards').innerHTML=eu?'':byZone('tr').map(p=>{
  const q=quote(p,period);
  return '<button data-months="'+p.months+'" aria-controls="ticket"><span class="months">'+p.months+' ay</span><strong>'+q.total+'</strong><span class="radio">'+icon('check')+'</span>'+(p.months===12?'<span class="best">En düşük aylık tutar</span>':'')+'</button>';
 }).join('');
 $('#planSub').textContent=eu?'Yurt dışı için tek seçenek 12 aylık paket. Ödeme euro olarak yapılır.':'Süreyi sen seç. Tüm paketlerde içerik aynı.';
 const a=planFor(region),q=quote(a,period);
 $('#heroOffer').innerHTML='<b>'+q.label+' <span>'+q.total+'</span></b><small>Ayda '+q.perMonth+'</small>';
 renderTicket();
}
function updateCountdown(at){
 const clock=$('#clock');
 clock.hidden=period!=='now'||at>=changeAt;
 if(!clock.hidden)clock.textContent=remaining(at);
}
function syncPrice(){
 const actual=datePeriod();
 if(actual===period){updateCountdown(Date.now());return false}
 period=actual;render();
 if(modal.open&&dialogKind==='order')renderOrder(focusPlan(),true);
 else if(modal.open&&dialogKind==='prices'){if(period==='next')modal.close();else showRates()}
 else if(modal.open&&dialogKind==='finder')matchBudget();
 return true;
}
function schedule(){
 syncPrice();
 const left=changeAt-Date.now();
 if(left>0)setTimeout(schedule,Math.min(left,Math.max(40,left%1000||1000)));
 else if(period==='now')syncPrice();
}
function candidate(z,budget){
 return byZone(z).filter(p=>p[period]<=budget).at(-1)||null;
}
function parseBudget(raw){
 const s=raw.trim();
 if(!/^(?:[0-9]{1,7}|[1-9][0-9]{0,2}(?:\.[0-9]{3}){1,2})(?:,[0-9]{1,2})?$/.test(s))return NaN;
 return +s.replaceAll('.','').replace(',','.');
}
let suggestion=null;
function matchBudget(){
 const z=$('#budgetZone').value==='1'?'eu':'tr',raw=$('#limit').value.trim(),v=parseBudget(raw);
 const first=byZone(z)[0],min=formatPrice(first[period],z),r=$('#advice');
 $('#limitUnit').textContent=z==='eu'?'€':'TL';
 $('#limit').placeholder=z==='eu'?'Örn. 80':'Örn. 1.500';
 suggestion=Number.isFinite(v)&&v>0?candidate(z,v):null;
 $('#usePlan').hidden=!suggestion;
 $('#trialInstead').hidden=!!suggestion;
 if(!raw){
  r.textContent=z==='eu'?'Yurt dışında tek seçenek 12 ay, toplam '+min+'.':'Türkiye paketleri '+min+'’den başlıyor. Üst sınırını yazınca bütçene uyan en uzun süreyi göstereceğiz.';
 }else if(!Number.isFinite(v)||v<=0){
  r.textContent='Sıfırdan büyük bir tutar yaz. Kuruş veya sent için virgül kullanabilirsin.';
 }else if(!suggestion){
  r.textContent='Bu tutara uygun paket yok. En düşük toplam ücret '+min+'. Önce ücretsiz deneyebilirsin.';
 }else{
  const q=quote(suggestion,period),left=Math.round((v-suggestion[period])*100)/100;
  r.innerHTML='<b>'+q.label+' · '+q.total+'</b><span>'+(suggestion.months===1?'Tek ödeme':'Aylık karşılığı '+q.perMonth)+'<br>'+(left>0?'Bütçenden '+formatPrice(left,z)+' kalır.':'Bütçene tam uyuyor.')+'</span>';
  $('#usePlan').textContent=suggestion.months+' aylık paketi seç';
 }
}
function showFinder(){
 showBox('finder','Bütçeme göre paket bul','<p>Tek seferde ödemek istediğin en yüksek tutarı yaz.</p>'+dropdown('Kullanım bölgesi','budgetZone',['Türkiye','Yurt dışı'],region==='tr'?0:1)+'<label class="field">Toplam bütçe<span><input id="limit" inputmode="decimal" autocomplete="off" maxlength="14"><b id="limitUnit"></b></span></label><div class="msg" id="advice" aria-live="polite"></div><button class="primary" id="usePlan"></button><button class="primary" id="trialInstead">Ücretsiz dene</button><small>Hesaplama sadece bu sayfada yapılır. Bütçen paylaşılmaz.</small>');
 $('#budgetZone').addEventListener('change',()=>{$('#limit').value='';matchBudget()});
 $('#limit').addEventListener('input',()=>{syncPrice();matchBudget()});
 $('#limit').addEventListener('keydown',e=>{if(e.key==='Enter'&&suggestion){e.preventDefault();$('#usePlan').click()}});
 matchBudget();$('#limit').focus({preventScroll:true});
}
const chatUI='<div class="msg" id="msg" aria-live="polite"></div><div class="sendRow"><a id="go" class="primary" rel="noopener noreferrer" target="_blank">'+icon("i-whatsapp")+'WhatsApp’ı aç</a><button id="copyMsg" aria-label="Mesajı kopyala" title="Mesajı kopyala">'+icon('copy')+'</button></div><small id="copyStatus" role="status">Mesajı WhatsApp’ta sen gönderirsin. Burada ödeme alınmaz.</small>';
const customerRegion=()=>dropdown('Nerede izleyeceksin?','where',['Türkiye','Yurt dışı'],region==='tr'?0:1);
function setMessage(message){
 $('#msg').textContent=message;
 $('#go').href='https://wa.me/16892674393?text='+encodeURIComponent(message.toWellFormed?message.toWellFormed():message);
 $('#copyStatus').textContent='Mesajı WhatsApp’ta sen gönderirsin. Burada ödeme alınmaz.';
}
async function copyDraft(){
 const m=$('#msg'),s=$('#copyStatus'),text=m.textContent;
 try{await navigator.clipboard.writeText(text);if(m.textContent===text)s.textContent='Mesaj kopyalandı.'}
 catch{
  const sel=window.getSelection(),r=document.createRange();
  r.selectNodeContents(m);sel.removeAllRanges();sel.addRange(r);
  s.textContent='Mesaj seçildi. Cihazının Kopyala seçeneğini kullanabilirsin.';
 }
}
function changeDevice(el){
 const n=+el.value-1;
 if(n<0)chosenDevice=-1;else selectDevice(n);
}
const deviceSuffix=()=>chosenDevice<0?'':chosenDevice===6?'\nCihazımın uyumluluğunu kontrol etmek istiyorum.':'\nCihazım · '+devices[chosenDevice][0];
function renderOrder(p,changed=false){
 selectedPlan=p;
 const q=quote(p,period);
 const list=packages.map(a=>quote(a,period).label+' · '+quote(a,period).total);
 const alert=changed?'<div class="danger" role="alert">Paket fiyatları güncellendi. Devam etmeden önce yeni tutarı kontrol et.</div>':'';
 const cost=period==='now'?'<div class="orderDelta">'+icon('calendar')+'<span>15 Ocak’ta '+formatPrice(p.next,p.zone)+' olacak. Fiyat farkı '+saving(p)+'.</span></div>':'';
 const bonus=p.months===12?'<div class="perk">'+icon('gift')+'Tek cihaz için bir uygulama lisansı hediye.</div>':'';
 const total='<div class="bill"><div><span>ADJOY IPTV</span><b>'+q.label+'</b></div><div><span>Toplam ödeme</span><b>'+q.total+'</b></div></div>';
 showBox('order','Sipariş özeti',alert+total+cost+bonus+dropdown('Paket','orderPlan',list,packages.indexOf(p))+dropdown('Hangi cihazda izleyeceksin?','orderDevice',deviceNames(),chosenDevice+1)+chatUI);
 const message=()=>setMessage(orderCopy(p,period)+deviceSuffix());
 $('#orderPlan').addEventListener('change',e=>{
  const next=packages[+e.target.value],switched=syncPrice();
  setPlan(next);renderOrder(next,switched);
  $('#orderPlan').focus({preventScroll:true});
 });
 $('#orderDevice').addEventListener('change',e=>{changeDevice(e.target);if(!syncPrice())message()});
 message();
}
let trialWanted='';
function chat(kind){
 const isTest=kind==='test'||kind==='device',isContent=kind==='content';
 if(kind==='device')selectDevice(deviceId);
 const names={contact:'WhatsApp desteği',renew:'Üyeliğini yenile',test:'Ücretsiz dene',device:'Ücretsiz dene',content:'İçerik sor'};
 const intro={contact:'Paket, kurulum veya başka bir konuda bize yazabilirsin.',renew:'Mevcut üyeliğin için geçerli süre ve fiyat seçeneklerini öğren.',test:'Cihazını seç. Test için uygun zamanı ve süreyi birlikte netleştirelim.',content:'Aradığın yayını yaz veya güncel içerik listesini iste.'};
 let fields=kind==='contact'?'<label class="field">Sorun veya isteğin (isteğe bağlı)<span><input id="support" maxlength="180" autocomplete="off" placeholder="Örn. TV modelim uyumlu mu?"></span></label>':customerRegion();
 if(isTest)fields+=dropdown('Cihazın','device',deviceNames(),chosenDevice+1);
 if(isTest||isContent)fields+='<label class="field">'+(isContent?genres[category][3]+' (isteğe bağlı)':'Ne izlemek istiyorsun? (isteğe bağlı)')+'<span><input id="wanted" maxlength="110" autocomplete="off" placeholder="Örn. Bu akşamki derbi"></span></label>';
 showBox(kind,names[kind],'<p>'+intro[kind==='device'?'test':kind]+'</p>'+fields+chatUI);
 if(isContent){$('#wanted').value=categoryInput.value;$('#wanted').placeholder=genres[category][4]}
 if(isTest)$('#wanted').value=trialWanted;
 function compose(){
  if(kind!=='contact'){
    const z=$('#where').value==='1'?'eu':'tr';
    if(region!==z){region=z;render()}
  }
  const where=region==='eu'?'yurt dışında':'Türkiye’de',wanted=(isTest||isContent)?$('#wanted').value.trim():'';
  let m='Merhaba ADJOY, ';
  if(kind==='contact')m+=$('#support').value.trim()||'paketler ve kurulum hakkında bilgi alabilir miyim?';
  if(kind==='renew')m+=where+' kullandığım üyeliğimi yenilemek istiyorum. Bana özel yenileme seçeneklerini ve fiyatlarını paylaşabilir misiniz?';
  if(isContent){
   m=makeContentQuestion(region,wanted,genres[category][0]);
   questions[category]=$('#wanted').value;categoryInput.value=questions[category];
  }
  if(isTest){
   changeDevice($('#device'));trialWanted=$('#wanted').value;
   m+=where+' ücretsiz test almak istiyorum. '+(wanted?'“'+wanted+'” yayınını denemek istiyorum. ':'')+'Kurulum için yardımcı olur musunuz?'+deviceSuffix();
  }
  setMessage(m);
 }
 panel.querySelectorAll('select,input').forEach(e=>e.addEventListener(e.tagName==='SELECT'?'change':'input',compose));compose();
}
const normalized=s=>s.toLocaleLowerCase('tr-TR').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function showApps(product){
 showBox('apps','Uygulama lisansları','<p>Oynatıcı lisansı yayın aboneliğinden ayrıdır. Cihazındaki uygulamanın tam adını kontrol et.</p><label class="field">Uygulama ara<span><input type="search" id="findApp" placeholder="Örn. IBO, SmartOne, HotPlayer" autocomplete="off" maxlength="50"></span></label><div class="resultsLabel" id="countApps" role="status"></div><div id="appList"></div><div id="variants"></div>'+chatUI);
 const result=$('#appList'),variants=$('#variants');
 function choose(index){
  const app=apps[index];
  all('[data-player]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.player===index));
  variants.innerHTML=dropdown('Lisans süresi','variant',app[1].map(([n,v])=>n+(v?' · '+formatPrice(v,'tr'):'')),0);
  function msg(){
   const [n,v]=app[1][+$('#variant').value];
   setMessage('Merhaba ADJOY, '+app[0]+' için '+n+(v?' ('+formatPrice(v,'tr')+')':'')+' seçeneğiyle ilgili bilgi alabilir miyim?');
  }
  $('#variant').addEventListener('change',msg);msg();
 }
 function searchApps(){
  const f=$('#findApp').value.trim(),key=normalized(f);
  const hits=apps.map((a,i)=>i).filter(i=>normalized(apps[i][0]).includes(key));
  result.innerHTML=hits.map(i=>'<button data-player="'+i+'"><span>'+apps[i][0]+'</span>'+icon('check')+'</button>').join('');
  $('#countApps').textContent=hits.length?hits.length+' seçenek · Uygulamanı seç':'Eşleşme yok. Uygulamayı WhatsApp’tan sorabilirsin.';
  result.hidden=!hits.length;result.scrollTop=0;
  if(hits.length)choose(hits[0]);
  else{variants.replaceChildren();setMessage('Merhaba ADJOY, “'+f+'” uygulaması için lisans sağlıyor musunuz?')}
 }
 result.addEventListener('click',e=>{const b=e.target.closest('[data-player]');if(b)choose(+b.dataset.player)});
 $('#findApp').addEventListener('input',searchApps);
 if(product!==undefined)$('#findApp').value=apps[product][0];
 searchApps();
 if(product!==undefined){choose(product);$('#variant').value='1';$('#variant').dispatchEvent(new Event('change'))}
}
function menu(open){
 navigation.classList.toggle('open',open);
 burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç');
 burger.innerHTML=icon(open?'close':'menu');
}
document.addEventListener('click',event=>{
 const el=event.target.closest('button,a');
 if(el===burger){menu(!navigation.classList.contains('open'));return}
 if(navigation.classList.contains('open'))menu(false);
 if(!el)return;
 const d=el.dataset,id=el.id;
 if(id==='noticeAction'||d.compare!==undefined){syncPrice();if(period==='now')showRates()}
 if(el.matches('.close,[data-back]')){modal.close();if(d.back!==undefined)goSection('paketler')}
 if(d.region){syncPrice();region=d.region;render()}
 if(d.months){syncPrice();domesticMonths=Number(d.months);renderTicket()}
 if(id==='heroOffer'){domesticMonths=12;renderTicket()}
 if(d.slide!==undefined)setSlide(+d.slide);
 if(d.move!==undefined)setSlide(activeSlide+Number(d.move));
 if(d.poster!==undefined&&Date.now()>swipedUntil){
  if(+d.poster===activeSlide){selectGenre(activeSlide+1);goSection('icerikler')}
  else setSlide(+d.poster);
 }
 if(d.device!==undefined)selectDevice(+d.device);
 if(d.pickdevice!==undefined)selectDevice(+d.pickdevice);
 if(d.choice!==undefined)selectGenre(+d.choice);
 if(id==='buy'||id==='quickBuy'){const changed=syncPrice();renderOrder(focusPlan(),changed)}
 if(id==='finder'){syncPrice();showFinder()}
 if(id==='usePlan'){
  if(syncPrice())return;
  if(suggestion){setPlan(suggestion);modal.close();goSection('paketler');$('#buy').focus({preventScroll:true})}
 }
 if(id==='trialInstead'){region=$('#budgetZone').value==='1'?'eu':'tr';render();chat('test')}
 if(d.chat)chat(d.chat);
 if(d.app!==undefined)showApps(d.product===undefined?undefined:Number(d.product));
 if(['go','copyMsg'].includes(id)&&dialogKind==='order'&&syncPrice()){event.preventDefault();return}
 if(id==='copyMsg')copyDraft();
});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{if(modal.open)return;dialogKind='';selectedPlan=null;panel.replaceChildren()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('open')){menu(false);burger.focus()}});
navigation.addEventListener('focusout',e=>{if(e.relatedTarget&&!navigation.contains(e.relatedTarget)&&e.relatedTarget!==burger)menu(false)});
const dock=$('#dock');
function syncDock(){dock.hidden=$('#ticket').getBoundingClientRect().bottom>32}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(syncDock,{threshold:[0,.1,.5,1]});
 observer.observe($('#ticket'));observer.observe($('#icerikler'));
}else window.addEventListener('scroll',syncDock,{passive:true});
window.addEventListener('resize',syncDock);
window.addEventListener('pageshow',()=>{syncPrice();syncDock()});
window.addEventListener('focus',syncPrice);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncPrice()});
setSlide(0);schedule();syncDock();
function revealLicense(){
 if(['#urun-ibo','#urun-bob','#urun-duplex-tv','#urun-smartone','#uygulamalar'].includes(window.location?.hash)){
  $('#uygulamalar').open=true;
  goSection(window.location.hash.slice(1));
 }
}
window.addEventListener('hashchange',revealLicense);
revealLicense();
