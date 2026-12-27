'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icon=name=>ICONS[name].replace('<svg','<svg aria-hidden="true" focusable="false"');
const fillIcons=()=>$$('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
const examples=[
{id:'maison',title:'Maison Hair',type:'Kadeřnictví',mark:'MAISON',tag:'Vlasové studio · Liberec',headline:'Krása v<br>jednoduchosti.',desc:'Střih a barva s ohledem na přirozený pohyb vašich vlasů.',action:'Rezervovat termín',offer:'Péče o vlasy',label:'Služby',about:'Váš čas v salonu',story:'Začneme konzultací u zrcadla. Probereme, jak nosíte vlasy a kolik času chcete věnovat úpravě doma. Podle toho zvolíme střih, barvu i péči.',second:'interior',hours:'Út–So · 9–18 h',field:'Délka vlasů',options:['Krátké','Po ramena','Dlouhé'],services:[
['Střih a styling','Konzultace, mytí, střih a foukaná.',850,'60 minut'],['Barvení odrostů','Sjednocení odstínu u kořínků a závěrečná úprava.',1450,'90 minut'],['Balayage','Jemné zesvětlení pramenů s plynulým přechodem.',2800,'180 minut'],['Regenerační péče','Hloubková péče s masáží vlasové pokožky.',650,'45 minut']]},
{id:'apex',title:'APEX Garage',type:'Autoservis',mark:'<em>APEX</em> GARAGE',tag:'Nezávislý autoservis · Turnov',headline:'Přesnost.<br><em>Výkon. Jistota.</em>',desc:'Diagnostika, údržba a opravy osobních aut v Turnově.',action:'Objednat servis',offer:'Servisní úkony',label:'Služby',about:'Než začneme s opravou',story:'Nejdřív prověříme stav vozu a vysvětlíme vám, co potřebuje opravit. Dostanete rozpis práce a dílů. Do opravy se pustíme až po vašem souhlasu.',second:'workshop',hours:'Po–Pá · 8–17 h',field:'Typ pohonu',options:['Benzín','Nafta','Hybrid'],services:[
['Diagnostika','Načtení závad a vysvětlení výsledků.',590,'45 minut'],['Výměna oleje','Výměna oleje a filtru. Materiál se účtuje zvlášť.',790,'60 minut'],['Kontrola před koupí','Prohlídka podvozku, motoru a karoserie.',1890,'90 minut'],['Přezutí kol','Výměna kompletní sady a vyvážení.',990,'60 minut']]},
{id:'fortis',title:'Fortis Stav',type:'Stavební firma',mark:'FORTIS<span>STAV</span>',tag:'Stavby a rekonstrukce',headline:'Domov, který<br>vydrží.',desc:'Od návrhu dispozice až po předání klíčů. Stavíme na severu Čech.',action:'Odhad ceny',offer:'Co stavíme',label:'Služby',about:'Dům pod borovicemi',story:'V tomto návrhu navazuje obývací pokoj na terasu velkými posuvnými okny. Dubové obklady propojují interiér se zahradou a betonová stříška chrání posezení před deštěm.',second:'room',hours:'Po–Pá · 8–16 h',services:[
['Rekonstrukce bytu','Úprava dispozic, rozvodů, podlah a povrchů.',14000,'m²'],['Rodinný dům','Kompletní stavba na klíč bez ceny pozemku.',42000,'m²'],['Nová fasáda','Zateplení, výztužná vrstva a omítka.',1900,'m²']]},
{id:'otocka',title:'Za otočkou',type:'Cykloservis',mark:'ZA OTOČKOU<span>.</span>',tag:'Servis kol · Jablonec nad Nisou',headline:'Zpátky<br>do sedla.',desc:'Seřízení na další vyjížďku i kompletní servis po sezóně.',action:'Vybrat servis',offer:'Servisní balíčky',label:'Balíčky',about:'Kolo přivezte tak, jak jezdíte',story:'Řekněte nám, kde jezdíte a co vám na kole nesedí. Při převzetí ho společně projdeme, upřesníme cenu a dohodneme termín vyzvednutí.',hours:'Po–Pá · 9–18 h',field:'Typ kola',options:['Horské','Silniční','Gravel','Městské'],services:[
['Rychlé seřízení','Převody, brzdy a kontrola tlaku.',490,'45 minut'],['Sezónní servis','Seřízení, kontrola řetězu, dotažení a mazání.',1190,'1 den'],['Velký servis','Kompletní kontrola, čištění pohonu a centrování.',2290,'2 dny']]},
{id:'rekni',title:'Řekni to',type:'Jazyková škola',mark:'řekni to<span>✳</span>',tag:'Jazyková škola · Online',headline:'Mluvte<br>po svém.',desc:'Živé lekce angličtiny v malých skupinách. Mluvte už od první hodiny.',action:'Vybrat lekci',offer:'Ochutnávka kurzů',label:'Kurzy',about:'Jak vypadá první lekce?',story:'Představíte se, vyzkoušíte si krátký rozhovor a na konci dostanete tipy k procvičování. Když vám skupina nesedne, pomůžeme s výběrem jiné úrovně.',hours:'Po–Pá · 9–18 h',field:'Vaše úroveň',options:['A1 – začínám','A2 – znám základy','B1 – domluvím se','B2 – chci se zlepšit'],services:[
['Angličtina od začátku','A1–A2 · Představování, nákupy a každodenní situace.',290,'50 minut'],['Konverzační klub','B1–B2 · Aktuální témata a malé skupiny.',350,'60 minut'],['Individuální lekce','Úroveň i téma přizpůsobíme vašemu cíli.',590,'50 minut']]}
];
const czk=n=>new Intl.NumberFormat('cs-CZ').format(n)+' Kč';
const photo=(type)=>`<div class="photo pic-${type}" aria-hidden="true"></div>`;
function cover(x,mini){
 const navItem=(id,title)=>mini?'<span>'+title+'</span>':'<a href="#'+id+'" data-scroll="'+id+'">'+title+'</a>';
 return `<div class="scene">${photo(x.id)}
  <div class="dnav"><div class="brandD">${x.mark}</div><div class="dlinks">
  ${navItem('nabidka',x.label)}${navItem('onas',x.id==='fortis'?'Projekt':'O nás')}${navItem('objednat',x.id==='fortis'?'Rozpočet':'Rezervace')}</div></div>
  <div class="dhero"><div class="dtag">${x.tag}</div><${mini?'div':'h1'} class="dtitle">${x.headline}</${mini?'div':'h1'}>${mini?'':'<p>'+x.desc+'</p>'}
  <${mini?'span':'button'} class="dBtn" data-book="0">${x.action} ${icon('arrow-up-right')}</${mini?'span':'button'}></div></div>`
}
const rail=$('#rail'),mobile=matchMedia('(max-width:590px)'),tablet=matchMedia('(max-width:890px)');
let current=0,touch=0;
function render(anim=true){
 const count=mobile.matches?1:tablet.matches?2:3;
 const projects=Array.from({length:count},(_,n)=>examples[(current+n)%examples.length]);
 rail.innerHTML=projects.map(x=>`<a href="#ukazka/${x.id}" aria-label="Otevřít ukázku – ${x.title}, ${x.type}" class="project ${x.id}"><div class="preview" aria-hidden="true">${cover(x,true)}</div><div class="row"><div><h3>${x.title}</h3><p>${x.type}</p></div><span class="go">${icon('arrow-up-right')}</span></div></a>`).join('');
 $('#steps').innerHTML=examples.map((x,i)=>'<span class="'+(i===current?'on':'')+'"></span>').join('');
 if(anim){rail.classList.remove('moving');void rail.offsetWidth;rail.classList.add('moving')}
}
function move(n){current=(current+n+examples.length)%examples.length;render()}
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
[mobile,tablet].forEach(m=>m.addEventListener('change',()=>render(false)));
rail.addEventListener('touchstart',e=>{touch=e.touches[0].clientX},{passive:true});
rail.addEventListener('touchend',e=>{const delta=touch-e.changedTouches[0].clientX;if(Math.abs(delta)>56)move(Math.sign(delta))},{passive:true});
const toggle=$('#toggle'),menu=$('#menu');
function setMenu(open){menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.innerHTML=icon(open?'x':'menu')}
toggle.onclick=()=>setMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle)&&menu.classList.contains('open'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const navLinks=$$('#menu a');
function active(){
 if($('#home').hidden)return;
 const item=navLinks.filter(a=>$(a.hash).getBoundingClientRect().top<=150).at(-1)||navLinks[0];
 navLinks.forEach(a=>a===item?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
window.addEventListener('scroll',active,{passive:true});
const brief=$('#brief'),book=$('#book'),manage=$('#manage'),projectDetail=$('#projectDetail'),form=$('#request'),out=$('#output'),notice=$('#notice');
examples.forEach(x=>$('#inspiration').add(new Option(x.title,x.title)));
function openBrief(example){
 setMenu(false);
 if(example){$('#inspiration').value=example.title;showResult(false)}
 brief.showModal();
}
$$('[data-brief]').forEach(b=>b.onclick=()=>openBrief());
[brief,book,manage,projectDetail].forEach(d=>d.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target===d)d.close()}));
$$('[data-show-project]').forEach(b=>b.onclick=()=>projectDetail.showModal());
function showResult(yes){form.hidden=yes;$('#result').hidden=!yes;notice.textContent='';brief.scrollTop=0}
form.onsubmit=e=>{
 e.preventDefault();const d=new FormData(form);
 out.value=['Dobrý den,','', 'mám zájem o spolupráci na webu.','Pro koho: '+d.get('company').trim(),'Typ projektu: '+d.get('kind'), 'Co má web umět: '+d.get('goal').trim(), d.get('style')?'Inspirace: '+d.get('style'):'', '', 'Prosím o orientační cenu a termín. Děkuji.'].join('\n');
 showResult(true);$('#copy').focus()
};
$('#edit').onclick=()=>{showResult(false);form.elements.company.focus()};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(out.value);notice.textContent='Zadání je ve schránce.'}
 catch{out.focus();out.select();let ok=false;try{ok=document.execCommand('copy')}catch{}notice.textContent=ok?'Zadání je ve schránce.':'Text je označený. Zkopírujte ho ručně.'}
};
$('#save').onclick=()=>{
 const link=document.createElement('a');link.download='ELEVIO-zadani.txt';link.href=URL.createObjectURL(new Blob(['\uFEFF',out.value],{type:'text/plain;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);notice.textContent='Zadání je připravené ke stažení.'
};
const sample=$('#sample');
let project=null;
function openSample(x){
 project=x;
 document.title=x.title+' — ukázkový web | ELEVIO';
 sample.className='demo '+x.id;
 sample.innerHTML=`<div class="demoBar"><a href="#ukazky">${icon('arrow-left')} Zpět na ukázky</a><span>Ukázkový web · ${x.type}</span><div class="demoBarActions"><button data-admin>Správa provozu</button><button data-like>Chci podobný web</button></div></div>
 <main class="demoInner">${cover(x,false)}
 <section id="nabidka" class="demoGrid"><div><div class="dtag">${x.label} a ceny</div><h2>${x.offer}</h2></div>
 <div>${x.services.map(([name,desc,price,time],i)=>`<button class="choice" data-book="${i}"><span><strong>${name}</strong><small>${desc}</small></span><span class="money">${x.id==='maison'&&i<3?'od ':''}${czk(price)}<small>${x.id==='fortis'?'za ':''}${time}</small></span>${icon('arrow-up-right')}</button>`).join('')}</div>
 </section>
 ${teamSection(x)}
 <section class="aboutD" id="onas">${photo(x.second||x.id)}<div><div class="dtag">${x.title}</div><h2>${x.about}</h2><p>${x.story}</p><button class="dBtn" data-book="0">${x.action} ${icon('arrow-up-right')}</button></div></section>
 <section id="objednat" class="footD"><div><div class="brandD">${x.mark}</div><p>${x.tag} · ${x.hours}</p></div><button class="dBtn" data-book="0">${x.action} ${icon('arrow-up-right')}</button></section>
 <div class="demoNote">Fiktivní podnik · Rezervace a správa provozu jsou lokální demo · <button data-admin>Otevřít správu provozu</button></div></main>`;
 sample.hidden=false;$('#home').hidden=true;window.scrollTo({top:0,behavior:'instant'});sample.querySelector('.demoBar a').focus({preventScroll:true})
}
sample.onclick=e=>{
 const b=e.target.closest('[data-book]'), link=e.target.closest('[data-scroll]');
 if(link){e.preventDefault();$('#'+link.dataset.scroll).scrollIntoView()}
 if(b)reserve(project,Number(b.dataset.book),{person:b.dataset.person});
 if(e.target.closest('[data-admin]'))openManager(project);
 if(e.target.closest('[data-like]'))openBrief(project)
};
function route(){
 const id=location.hash.slice(1),selected=examples.find(x=>'ukazka/'+x.id===id);
 if(brief.open)brief.close();if(book.open)book.close();if(manage.open)manage.close();if(projectDetail.open)projectDetail.close();
 if(selected){openSample(selected);return}
 const last=project;
 project=null;sample.hidden=true;$('#home').hidden=false;document.title='ELEVIO — Webdesign a vývoj webů na míru';
 if(last){sample.innerHTML='';const destination=document.getElementById(id)||$('#ukazky');destination.scrollIntoView({behavior:'instant'});rail.querySelector('[href="#ukazka/'+last.id+'"]')?.focus({preventScroll:true})}
 active()
}
window.addEventListener('hashchange',route);
const W=Workflow;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opt=(value,label,selected=false,disabled=false)=>'<option value="'+esc(value)+'"'+(selected?' selected':'')+(disabled?' disabled':'')+'>'+esc(label)+'</option>';
const statusText={pending:'Nová poptávka',confirmed:'Potvrzeno',done:'Dokončeno',cancelled:'Zrušeno'};
const dayLong=d=>W.fmtDay(d,true);
const range=(a,b)=>W.time(a)+'–'+W.time(b);
const allDates=()=>Array.from({length:56},(_,i)=>W.add(W.today(),i));
const weekdays=['Neděle','Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota'];
const staffName=(x,p)=>W.staff(x.id,p)?.name||'—';
const stateNotice=()=>W.operable()?'Změny se ukládají v tomto prohlížeči.':'Ukládání v prohlížeči je nedostupné. Změny platí do zavření stránky.';
let recentDay={};
function teamSection(x){
 if(x.id==='fortis')return '';
 const c=W.configs[x.id];
 return `<section class="teamD" id="tym"><div class="dtag">Náš tým</div><h2>${x.id==='maison'?'Vyberte si svého stylistu':x.id==='rekni'?'Poznejte lektory':'Kdo se o vás postará'}</h2><div class="team-cards">${c.staff.map(w=>`<article><div class="person-avatar" aria-hidden="true">${w.name.slice(0,1)}</div><div><h3>${w.name}</h3><p>${w.role}</p><small>${w.skills.map(i=>x.services[i][0]).join(' · ')}</small></div><button class="team-btn" data-book="${w.skills[0]}" data-person="${w.id}">Vybrat termín</button></article>`).join('')}</div></section>`
}
function bookHeader(x,title,message){
 return `<div class="row"><span class="dtag">${x.title} · Ukázka</span><button class="round" data-close aria-label="Zavřít">${icon('x')}</button></div><h2 id="bookingTitle">${title}</h2><p>${message}</p>`
}
function reserve(x,start=0,preset={}){
 if(x.id==='fortis'){quoteForm(x,start);return}
 const c=W.configs[x.id],bike=x.id==='otocka',school=x.id==='rekni';
 const serviceOptions=x.services.map((s,i)=>opt(i,s[0])).join('');
 book.className='reserve bookingWide '+x.id;
 book.innerHTML=`<div class="dialog-body">${bookHeader(x,bike?'Předání kola do servisu':school?'Rezervace lekce':'Rezervace termínu','Vyberte službu, pracovníka a volný termín. Používejte pouze testovací kontakty. Rezervace se ukládají lokálně.')}
 <form id="trial" class="booking-layout">
 <div class="booking-fields"><label>${school?'Kurz':'Služba'}<select id="service">${serviceOptions}</select></label>
 <label>${x.field}<select id="spec"></select></label>
 <label>${c.staffWord}<select id="person"></select></label>
 <details class="contactDemo" id="contactDemo" open><summary>Testovací kontaktní údaje</summary><label>Jméno (ukázka)<input id="guest" maxlength="60" required value="Testovací zákazník" autocomplete="off"></label>
 <label>Potvrzovací e-mail (ukázka)<input id="mail" type="email" required maxlength="120" value="test@example.com" autocomplete="off"></label>
 <small class="testHint">Kontaktní údaje se neukládají ani neodesílají.</small></details></div>
 <div class="booking-calendar"><div class="booking-heading"><h3>${bike?'Termín předání':'Volné termíny'}</h3><button type="button" class="inline-act" id="refreshSlots">Obnovit</button></div>
 <label>Vyberte den<select id="day"></select></label>
 <p class="helper" id="dateHint"></p><div class="slots" id="slots" role="group" aria-label="Dostupné časy"></div>
 <div id="pickedDetail" class="pickedDetail" aria-live="polite"></div><div class="totalD" id="total" aria-live="polite"></div>
 <button class="dBtn" id="submitBook" type="submit">Potvrdit zkušební rezervaci</button><p class="booking-error" id="bookError" role="status"></p></div>
 </form><div id="confirmation" hidden><div id="receipt" class="receipt"></div><div class="manager-actions"><button class="dBtn" id="newBooking">Nová rezervace</button><button class="outlineD" id="seeBooking">Přejít do správy</button></div></div></div>`;
 const service=$('#service'),spec=$('#spec'),person=$('#person'),day=$('#day'),form=$('#trial');
 service.value=String(start);if(!service.value)service.value='0';
 if(matchMedia('(max-width:700px)').matches)$('#contactDemo').open=false;
 form.addEventListener('invalid',e=>{if(e.target.closest('#contactDemo'))$('#contactDemo').open=true},true);
 let picked=null,available=[];
 const currentSpec=()=>Number(spec.value||0);
 function refreshPeople(){
   const i=+service.value,prior=person.value||preset.person||'any',rule=W.details(x,i,currentSpec());
   const list=c.staff.filter(w=>w.skills.includes(i));
   person.innerHTML=opt('any',school?'Libovolný lektor':'Kdokoliv dostupný')+list.map(w=>opt(w.id,w.name+' · '+w.role)).join('');
   if(list.some(w=>w.id===prior))person.value=prior;
   const before=spec.value||'0';
   spec.innerHTML=c.specs.map((v,k)=>opt(k,v,false,!!rule.levels&&!rule.levels.includes(k))).join('');
   spec.value=rule.levels&&!rule.levels.includes(+before)?String(rule.levels[0]):before;
   if(!spec.value)spec.value=String(rule.levels?.[0]??0);
 }
 function refreshDates(prefer){
   const s=W.read(x.id),want=prefer||day.value,dates=allDates();
   const info=dates.map(d=>({d,count:W.slots(x,s,+service.value,currentSpec(),person.value,d).length}));
   const first=info.find(d=>d.count)?.d;
   day.innerHTML=info.map(({d,count})=>opt(d,dayLong(d)+(count?'':' · bez termínů'),false,!count)).join('');
   if(!first){day.innerHTML='<option value="">Žádný volný den</option>';day.disabled=true}else{day.disabled=false;day.value=info.some(v=>v.d===want&&v.count)?want:first}
   $('#dateHint').textContent=first?'Nabídka termínů na 56 dní dopředu.':'Zkuste jiného pracovníka nebo službu, případně upravte směny ve správě.';
   refreshTimes();
 }
 function refreshTimes(){
   const s=W.read(x.id),rule=W.details(x,+service.value,currentSpec());
   const selectedBefore=picked;
   available=day.value?W.slots(x,s,+service.value,currentSpec(),person.value,day.value):[];
   picked=null;
   // Při libovolném pracovníkovi zobrazíme jeden čas a automaticky vybereme dostupného pracovníka.
   const displayed=person.value==='any'?available.filter((t,i,arr)=>!arr.slice(0,i).some(a=>a.start===t.start)):available;
   $('#slots').innerHTML=displayed.length?displayed.map((v,i)=>`<button type="button" class="slot" data-slot="${i}" aria-pressed="false"><strong>${W.time(v.start)}</strong>${v.cap>1?'<small>'+v.remaining+' '+(v.remaining===1?'místo':v.remaining<5?'místa':'míst')+'</small>':''}</button>`).join(''):'<p class="noSlots">Pro tento výběr nejsou volné časy.</p>';
   $$('#slots [data-slot]').forEach(b=>b.onclick=()=>{picked={...displayed[+b.dataset.slot],day:day.value};paintPick()});
   if(selectedBefore?.day===day.value){
     const retained=displayed.find(v=>v.person===selectedBefore.person&&v.start===selectedBefore.start);
     if(retained)picked={...retained,day:day.value};
   }
   function paintPick(){
     $$('#slots [data-slot]').forEach((b,i)=>b.setAttribute('aria-pressed',String(!!picked&&picked.start===displayed[i].start&&picked.person===displayed[i].person)));
     $('#pickedDetail').textContent=picked?dayLong(picked.day)+' · '+range(picked.start,picked.end)+' · '+staffName(x,picked.person):'Vyberte jeden z nabízených časů.';
     $('#submitBook').disabled=!picked;
   }
   $('#total').innerHTML=`<span>${bike?'Předání: 15 min · orientační doba servisu '+esc(x.services[+service.value][3]):rule.duration+' minut'+(rule.cap>1?' · skupinová lekce':'')}</span><strong>${czk(rule.price)}</strong>`;
   paintPick();
 }
 service.onchange=()=>{picked=null;refreshPeople();refreshDates()};
 spec.onchange=()=>{picked=null;refreshDates()};
 person.onchange=()=>{picked=null;refreshDates()};
 day.onchange=()=>{picked=null;refreshTimes()};
 $('#refreshSlots').onclick=()=>refreshDates();
 form.onsubmit=e=>{
   e.preventDefault();if(!picked||!form.reportValidity())return;
   const o=W.createBooking(x,{service:+service.value,spec:currentSpec(),person:picked.person,day:picked.day,start:picked.start});
   if(!o){$('#bookError').textContent='Termín už není dostupný. Vyberte prosím jiný.';picked=null;refreshDates(day.value);return}
   recentDay[x.id]=o.day;
   $('#bookingTitle').textContent='Rezervace zaznamenána';book.querySelector('.dialog-body>p').textContent='Souhrn uložené testovací rezervace.';
   $('#receipt').innerHTML=`<div class="receipt-ok">✓ Testovací rezervace ${esc(o.id)}</div><h3>${esc(x.services[o.service][0])}</h3><dl><dt>Termín</dt><dd>${esc(dayLong(o.day))} · ${range(o.start,o.end)}</dd><dt>${esc(c.staffWord)}</dt><dd>${esc(staffName(x,o.person))}</dd><dt>${esc(x.field)}</dt><dd>${esc(c.specs[o.spec])}</dd><dt>Orientační cena</dt><dd>${czk(o.price)}</dd><dt>Kontakt (test)</dt><dd>${esc($('#guest').value)} · ${esc($('#mail').value)}</dd></dl><p>Termín je nyní obsazený v místním rozvrhu. ${stateNotice()} Žádný e-mail nebyl odeslán.</p>`;
   form.hidden=true;$('#confirmation').hidden=false;book.scrollTop=0;$('#newBooking').focus();
 };
 $('#newBooking').onclick=()=>reserve(x,+service.value,{person:person.value,day:day.value});
 $('#seeBooking').onclick=()=>{book.close();openManager(x,'orders')};
 refreshPeople();refreshDates(preset.day||recentDay[x.id]);
 if(!book.open)book.showModal();book.scrollTop=0;
}
function quoteForm(x,start=0){
 book.className='reserve bookingWide fortis';
 book.innerHTML=`<div class="dialog-body">${bookHeader(x,'Orientační rozpočet','Zvolte parametry stavby a sestavte nezávaznou testovací poptávku.')}
 <form id="trial" class="booking-layout"><div><label>Druh stavby<select id="service">${x.services.map((s,i)=>opt(i,s[0])).join('')}</select></label><label>Plocha v m²<input required type="number" id="area" min="1" max="2000" step="1" value="80"></label><label>Provedení<select id="quality">${opt(1,'Standard')+opt(1.2,'Vyšší standard (+20 %)')}</select></label><label>Oblast stavby<select id="region">${['Turnovsko','Liberecko','Jablonecko','Jinde'].map((v,i)=>opt(i,v)).join('')}</select></label><label>Preferovaný začátek<select id="when">${['Co nejdříve','Do 3 měsíců','Do 6 měsíců','Zatím zjišťuji cenu'].map((v,i)=>opt(i,v)).join('')}</select></label></div>
 <div class="booking-calendar"><h3>Odhad ceny</h3><div class="quoteTotal" id="quoteTotal" aria-live="polite"></div><p class="helper" id="quoteBreakdown"></p><p class="helper">Jedná se o ilustrační výpočet. Skutečná cena závisí na zaměření, materiálu a podmínkách stavby.</p><label>Jméno (ukázka)<input id="guest" value="Testovací zákazník" required maxlength="60" autocomplete="off"></label><label>E-mail (ukázka)<input id="mail" type="email" value="test@example.com" required maxlength="120" autocomplete="off"></label><small class="testHint">Kontaktní údaje se neukládají ani neodesílají.</small><button class="dBtn" type="submit" id="sendQuote">Uložit testovací poptávku</button></div></form>
 <div id="confirmation" hidden><div id="receipt" class="receipt"></div><div class="manager-actions"><button class="dBtn" id="newBooking">Nový odhad</button><button class="outlineD" id="seeBooking">Přejít do správy</button></div></div></div>`;
 $('#service').value=String(start);
 const form=$('#trial');
 function calc(){
  const price=x.services[+$('#service').value][2],area=+$('#area').value,quality=+$('#quality').value,valid=$('#area').validity.valid;
  $('#quoteTotal').textContent=valid?czk(Math.round(price*area*quality)):'Zadejte plochu';
  $('#quoteBreakdown').textContent=valid?area+' m² × '+czk(price)+' / m²'+(quality>1?' × 1,2':''):'Plocha musí být od 1 do 2 000 m².';
  $('#sendQuote').disabled=!valid;
 }
 form.oninput=calc;form.onchange=calc;
 form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;
  const o=W.createQuote(x,{service:+$('#service').value,area:+$('#area').value,standard:+$('#quality').value,region:$('#region').selectedOptions[0].textContent,when:$('#when').selectedOptions[0].textContent});
  if(!o)return;
  $('#bookingTitle').textContent='Poptávka zaznamenána';book.querySelector('.dialog-body>p').textContent='Souhrn uložené testovací poptávky.';
  $('#receipt').innerHTML=`<div class="receipt-ok">✓ Testovací poptávka ${esc(o.id)}</div><h3>${esc(x.services[o.service][0])}</h3><dl><dt>Plocha</dt><dd>${o.area} m²</dd><dt>Provedení</dt><dd>${o.standard===1.2?'Vyšší standard':'Standard'}</dd><dt>Oblast</dt><dd>${esc(o.region)}</dd><dt>Začátek</dt><dd>${esc(o.when)}</dd><dt>Odhad ceny</dt><dd>${czk(o.price)}</dd></dl><p>Poptávku najdete ve správě provozu pod stavem Nová poptávka. ${stateNotice()} Nic se neodesílá.</p>`;
  form.hidden=true;$('#confirmation').hidden=false;book.scrollTop=0;$('#newBooking').focus()
 };
 $('#newBooking').onclick=()=>quoteForm(x,+$('#service').value);
 $('#seeBooking').onclick=()=>{book.close();openManager(x,'orders')};
 calc();if(!book.open)book.showModal();book.scrollTop=0
}
let managerState=null;
function openManager(x,tab){
 const c=W.configs[x.id],firstPerson=c.staff[0]?.id,s=W.read(x.id);
 const nextOrder=s.orders.filter(o=>o.day>=W.today()&&o.status==='confirmed').sort((a,b)=>a.day.localeCompare(b.day)||a.start-b.start)[0];
 const nextDay=x.id==='fortis'?W.today():allDates().find(d=>c.staff.some(w=>w.skills.some(i=>W.slots(x,s,i,c.groups?.[i]?.levels?.[0]??0,w.id,d).length)))||W.today();
 const initialDay=recentDay[x.id]||nextOrder?.day||nextDay;
 managerState={x,tab:tab||(x.id==='fortis'?'orders':'agenda'),day:initialDay,person:firstPerson,mode:'day',weekDay:W.weekday(initialDay),filter:'all',personFilter:'all',when:'all',message:'',error:false};
 renderManager();
 if(!manage.open)manage.showModal();
 manage.scrollTop=0;
}
function managerFeedback(message,error=false){managerState.message=message;managerState.error=error;renderManager()}
function managerDate(d){return `<input type="date" id="adminDate" aria-label="Datum rozvrhu" value="${esc(d)}" min="${W.today()}" max="${W.add(W.today(),365)}">`}
function renderManager(){
 const m=managerState,x=m.x,c=W.configs[x.id],s=W.read(x.id),build=x.id==='fortis';
 const open=s.orders.filter(o=>o.status==='confirmed'||o.status==='pending');
  const tabs=build?[['orders','Poptávky']]:[['agenda','Denní rozvrh'],['shifts','Směny a dostupnost'],['orders','Rezervace']];
 manage.className='reserve manager '+x.id;
 manage.innerHTML=`<div class="dialog-body managerBody"><div class="row"><span class="dtag">${x.title} · Ukázka pro zaměstnance</span><button class="round" data-close aria-label="Zavřít">${icon('x')}</button></div><div class="managerHeader"><div><h2 id="manageTitle">Správa provozu</h2><p>Lokální demo. ${stateNotice()} Pro skutečný provoz je nutné zabezpečené přihlášení a sdílená databáze.</p></div><button class="outlineD" id="adminNew">${build?'Nová poptávka':'Přidat rezervaci'}</button></div>
 <div class="statsD"><div><span>${build?'Nové poptávky':'Rezervace v evidenci'}</span><strong>${build?s.orders.filter(o=>o.status==='pending').length:s.orders.filter(o=>o.status!=='cancelled').length}</strong></div><div><span>${build?'K vyřízení':'Aktivní rezervace'}</span><strong>${open.length}</strong></div><div><span>${build?'Hodnota aktivních odhadů':'Hodnota aktivních rezervací'}</span><strong>${czk(open.reduce((a,b)=>a+b.price,0))}</strong></div></div>
 <div class="managerTabs" role="group" aria-label="Část správy">${tabs.map(([k,label])=>`<button data-tab="${k}" aria-pressed="${m.tab===k}">${label}</button>`).join('')}</div>
 <p class="managerMsg ${m.error?'error':''}" role="status">${esc(m.message)}</p>
 <div id="managerContent">${m.tab==='agenda'?agendaHTML(x,s,m):m.tab==='shifts'?shiftsHTML(x,s,m):ordersHTML(x,s,m)}</div>
 <footer class="managerFoot"><span>Testovací data bez skutečných kontaktů.</span><button class="inline-act" id="resetDemo">Obnovit výchozí demo</button></footer><div id="resetPrompt" hidden class="resetPrompt"><p>Smazat zkušební rezervace a vlastní úpravy směn tohoto podniku v tomto prohlížeči?</p><button class="outlineD" id="confirmReset">Ano, obnovit demo</button><button class="inline-act" id="cancelReset">Zpět</button></div></div>`;
 $$('#manage [data-tab]').forEach(b=>b.onclick=()=>{m.tab=b.dataset.tab;m.message='';m.error=false;renderManager()});
 $('#adminNew').onclick=()=>{const p=m.tab==='shifts'?W.staff(x.id,m.person):null;manage.close();reserve(x,p?.skills[0]??0,{day:m.day,person:p?.id||'any'})};
 if($('#adminDate'))$('#adminDate').onchange=e=>{if(W.validDay(e.target.value)){m.day=e.target.value;m.message='';renderManager()}};
 $$('#manage [data-day-change]').forEach(b=>b.onclick=()=>{m.day=W.add(m.day,+b.dataset.dayChange);if(m.day<W.today())m.day=W.today();m.message='';renderManager()});
 $$('#manage [data-edit-person]').forEach(b=>b.onclick=()=>{m.person=b.dataset.editPerson;m.tab='shifts';m.mode='day';m.message='';renderManager()});
 if($('#adminPerson'))$('#adminPerson').onchange=e=>{m.person=e.target.value;m.message='';renderManager()};
 if($('#scheduleMode'))$('#scheduleMode').onchange=e=>{m.mode=e.target.value;m.weekDay=W.weekday(m.day);m.message='';renderManager()};
 if($('#weekDay'))$('#weekDay').onchange=e=>{m.weekDay=+e.target.value;m.message='';renderManager()};
 if($('#shiftForm'))wireShift(x,m);
 if($('#blockDate'))$('#blockDate').onchange=e=>{if(W.validDay(e.target.value)){m.day=e.target.value;m.message='';renderManager()}};
 if($('#blockForm'))$('#blockForm').onsubmit=e=>{e.preventDefault();const result=W.addBlock(x.id,m.person,m.day,W.mins($('#blockFrom').value),W.mins($('#blockTo').value));managerFeedback(result.ok?'Čas je nyní blokovaný.':result.error,!result.ok)};
 $$('#manage [data-remove-block]').forEach(b=>b.onclick=()=>{W.deleteBlock(x.id,b.dataset.removeBlock);managerFeedback('Blokace byla odstraněna.')});
 if($('#filterStatus'))$('#filterStatus').onchange=e=>{m.filter=e.target.value;m.message='';renderManager()};
 if($('#filterPerson'))$('#filterPerson').onchange=e=>{m.personFilter=e.target.value;m.message='';renderManager()};
 if($('#filterWhen'))$('#filterWhen').onchange=e=>{m.when=e.target.value;m.message='';renderManager()};
 $$('#manage [data-status]').forEach(b=>b.onclick=()=>{const ok=W.setStatus(x.id,b.dataset.order,b.dataset.status);managerFeedback(ok?(b.dataset.status==='cancelled'?'Zrušeno. Případný termín je znovu volný.':'Stav byl změněn.'):'Tento stav už nelze změnit.',!ok)});
 if($('#exportOrders'))$('#exportOrders').onclick=()=>exportOrders(x,W.read(x.id));
 $('#resetDemo').onclick=()=>{$('#resetPrompt').hidden=false;$('#resetPrompt').scrollIntoView({block:'nearest'});$('#cancelReset').focus()};
 $('#cancelReset').onclick=()=>{$('#resetPrompt').hidden=true};
 $('#confirmReset').onclick=()=>{W.reset(x.id);m.filter='all';m.personFilter='all';m.when='all';managerFeedback('Výchozí demo je obnoveno.')};
}
function agendaHTML(x,s,m){
 const staff=W.configs[x.id].staff;
 return `<div class="adminDateBar"><div><h3>${esc(dayLong(m.day))}</h3><p>Denní směny, volno a rezervace všech pracovníků.</p></div><div class="dateControls"><button class="outlineD" data-day-change="-1" aria-label="Předchozí den" ${m.day<=W.today()?'disabled':''}>‹</button>${managerDate(m.day)}<button class="outlineD" data-day-change="1" aria-label="Další den">›</button></div></div>
 <div class="agendaGrid">${staff.map(w=>{
  const q=W.shift(x.id,s,w.id,m.day);
  const items=[...s.orders.filter(o=>o.person===w.id&&o.day===m.day&&o.status!=='cancelled').map(o=>({a:o.start,b:o.end,title:x.services[o.service][0],meta:o.id+' · '+statusText[o.status],kind:'booking'})),...s.blocks.filter(v=>v.person===w.id&&v.day===m.day).map(v=>({a:v.start,b:v.end,title:'Blokovaný čas',meta:'Mimo dostupnost',kind:'block'})),...(q.on&&q.pauseFrom!=null?[{a:q.pauseFrom,b:q.pauseTo,title:'Přestávka',meta:'Mimo dostupnost',kind:'break'}]:[])].sort((a,b)=>a.a-b.a);
  const openCount=s.orders.filter(o=>o.person===w.id&&o.day===m.day&&o.status!=='cancelled').length;
  return `<article class="agendaPerson"><div class="person-line"><div class="person-avatar">${w.name[0]}</div><div><h4>${w.name}</h4><small>${w.role}</small></div></div><div class="shift-summary"><strong>${q.on?range(q.from,q.to):'Volno'}</strong><span>${openCount} ${openCount===1?'rezervace':openCount>=2&&openCount<=4?'rezervace':'rezervací'}</span></div><div class="agendaItems">${items.length?items.map(v=>`<div class="agendaItem ${v.kind}"><time>${range(v.a,v.b)}</time><strong>${esc(v.title)}</strong><small>${esc(v.meta)}</small></div>`).join(''):'<p class="helper">Žádné rezervace ani blokace.</p>'}</div><button class="outlineD" data-edit-person="${w.id}">Upravit dostupnost</button></article>`
 }).join('')}</div><p class="helper">Dokončení nebo zrušení rezervace nastavíte na kartě Rezervace. Zrušením se obsazený termín uvolní.</p>`
}
function shiftsHTML(x,s,m){
 const c=W.configs[x.id],w=W.staff(x.id,m.person)||c.staff[0],weekly=m.mode==='week';
 const q=weekly?W.weekly(x.id,s,w.id,m.weekDay):W.shift(x.id,s,w.id,m.day);
 const blocks=s.blocks.filter(v=>v.person===w.id&&v.day===m.day).sort((a,b)=>a.start-b.start);
 const custom=weekly?Object.hasOwn(s.week,w.id+'|'+m.weekDay):Object.hasOwn(s.days,w.id+'|'+m.day);
 return `<div class="adminFilters"><label>Pracovník<select id="adminPerson">${c.staff.map(v=>opt(v.id,v.name+' · '+v.role,v.id===w.id)).join('')}</select></label><label>Typ úpravy<select id="scheduleMode">${opt('day','Konkrétní datum / dovolená',!weekly)+opt('week','Pravidelný týdenní rozvrh',weekly)}</select></label><label>${weekly?'Den v týdnu':'Datum'}${weekly?`<select id="weekDay">${[1,2,3,4,5,6,0].map(v=>opt(v,weekdays[v],v===m.weekDay)).join('')}</select>`:managerDate(m.day)}</label></div>
 <div class="adminSplit"><section class="adminPanel"><h3>${weekly?'Pravidelná směna':'Dostupnost pro '+esc(dayLong(m.day))}</h3><p class="helper">${weekly?'Platí opakovaně každý týden, pokud není nastavena výjimka pro konkrétní den.':'Tato výjimka má přednost před pravidelným rozvrhem. Pro dovolenou zrušte možnost Pracuje.'}</p>
 <form id="shiftForm"><label class="checkD"><input id="working" type="checkbox" ${q.on?'checked':''}> Pracuje</label><div id="shiftTimes" ${q.on?'':'hidden'}><div class="pair"><label>Začátek směny<input id="shiftFrom" type="time" value="${W.time(q.from)}"></label><label>Konec směny<input id="shiftTo" type="time" value="${W.time(q.to)}"></label></div><label class="checkD"><input id="hasPause" type="checkbox" ${q.pauseFrom!=null?'checked':''}> Přestávka</label><div class="pair" id="pauseTimes" ${q.pauseFrom!=null?'':'hidden'}><label>Přestávka od<input id="pauseFrom" type="time" value="${W.time(q.pauseFrom??720)}"></label><label>Přestávka do<input id="pauseTo" type="time" value="${W.time(q.pauseTo??750)}"></label></div></div><button class="dBtn" type="submit">Uložit dostupnost</button></form>
 ${custom?'<button class="inline-act reset-shift" id="restoreShift">Zrušit vlastní nastavení</button>':''}</section>
 <section class="adminPanel"><h3>Blokování času</h3><p class="helper">Jednorázová blokace na ${esc(dayLong(m.day))}. Užitečné pro schůzku nebo interní práci.</p><form id="blockForm">${weekly?'<label>Datum blokace<input id="blockDate" type="date" value="'+esc(m.day)+'" min="'+W.today()+'" max="'+W.add(W.today(),365)+'"></label>':''}<div class="pair"><label>Od<input type="time" id="blockFrom" value="10:00" required></label><label>Do<input type="time" id="blockTo" value="11:00" required></label></div><button type="submit" class="outlineD">Přidat blokaci</button></form><div class="blockList">${blocks.length?blocks.map(v=>`<div><span>${range(v.start,v.end)}</span><button class="inline-act" data-remove-block="${v.id}">Odstranit</button></div>`).join(''):'<p class="helper">Pro tento den nejsou žádné blokace.</p>'}</div><p class="helper">Systém nedovolí novou směnu ani blokaci přes existující rezervaci.</p></section></div>
 <div class="weekOverview"><h3>Pravidelný týdenní rozvrh · ${esc(w.name)}</h3><div>${[1,2,3,4,5,6,0].map(d=>{const v=W.weekly(x.id,s,w.id,d);return `<span><small>${weekdays[d]}</small><strong>${v.on?range(v.from,v.to):'Volno'}</strong></span>`}).join('')}</div></div>`
}
function wireShift(x,m){
 const working=$('#working'),pause=$('#hasPause');
 working.onchange=()=>{$('#shiftTimes').hidden=!working.checked};
 pause.onchange=()=>{$('#pauseTimes').hidden=!pause.checked};
 $('#shiftForm').onsubmit=e=>{e.preventDefault();const q={on:working.checked,from:W.mins($('#shiftFrom').value),to:W.mins($('#shiftTo').value),pauseFrom:pause.checked?W.mins($('#pauseFrom').value):null,pauseTo:pause.checked?W.mins($('#pauseTo').value):null};
 if(!q.on){q.from=540;q.to=1020;q.pauseFrom=q.pauseTo=null}
 const weekly=m.mode==='week',res=W.saveShift(x.id,m.person,weekly?m.weekDay:m.day,q,weekly);
 managerFeedback(res.ok?'Dostupnost uložena. Zákaznický rozvrh byl aktualizován.':res.error,!res.ok)};
 if($('#restoreShift'))$('#restoreShift').onclick=()=>{const weekly=m.mode==='week',res=W.saveShift(x.id,m.person,weekly?m.weekDay:m.day,null,weekly,true);managerFeedback(res.ok?'Výchozí dostupnost obnovena.':res.error,!res.ok)};
}
function orderActions(o){
 let allowed=o.status==='pending'?[['confirmed','Potvrdit'],['cancelled','Zrušit']]:o.status==='confirmed'?[['done','Dokončit'],['cancelled','Zrušit']]:[];
 return allowed.map(([status,label])=>`<button class="outlineD ${status==='cancelled'?'cancelD':''}" data-status="${status}" data-order="${o.id}">${label}</button>`).join('');
}
function ordersHTML(x,s,m){
 const build=x.id==='fortis',c=W.configs[x.id];
 const records=s.orders.filter(o=>(m.filter==='all'||o.status===m.filter)&&(build||m.personFilter==='all'||o.person===m.personFilter)&&(build||m.when==='all'||(m.when==='day'?o.day===m.day:o.day>=W.today()))).sort((a,b)=>build?b.created-a.created:(a.day.localeCompare(b.day)||a.start-b.start||a.created-b.created));
 return `<div class="adminFilters orderFilters"><label>Stav<select id="filterStatus">${opt('all','Všechny stavy',m.filter==='all')+(build?['pending','confirmed','done','cancelled']:['confirmed','done','cancelled']).map(v=>opt(v,statusText[v],m.filter===v)).join('')}</select></label>
 ${build?'':`<label>Pracovník<select id="filterPerson">${opt('all','Všichni',m.personFilter==='all')+c.staff.map(w=>opt(w.id,w.name,m.personFilter===w.id)).join('')}</select></label><label>Období<select id="filterWhen">${opt('all','Všechny termíny',m.when==='all')+opt('future','Od dneška',m.when==='future')+opt('day','Vybraný den',m.when==='day')}</select></label>${m.when==='day'?'<label>Datum'+managerDate(m.day)+'</label>':''}`}
 <button id="exportOrders" class="outlineD">Export CSV</button></div>
 <div class="orderList">${records.length?records.map(o=>`<article class="orderCard"><div class="orderMain"><div class="orderTop"><strong>${o.id} · ${esc(x.services[o.service][0])}</strong><span class="statusD ${o.status}">${statusText[o.status]}</span></div><p>${build?`${o.area} m² · ${esc(o.region)} · ${esc(o.when)} · ${o.standard===1.2?'Vyšší standard':'Standard'}`:`${esc(dayLong(o.day))} · ${range(o.start,o.end)} · ${esc(staffName(x,o.person))} · ${esc(c.specs[o.spec])}`}</p><small>Testovací zákazník</small></div><div class="orderSide"><strong>${czk(o.price)}</strong><div>${orderActions(o)}</div></div></article>`).join(''):'<div class="emptyD"><h3>Zatím tu nejsou odpovídající záznamy.</h3><p>Vytvořte zkušební '+(build?'poptávku':'rezervaci')+' nebo změňte filtr.</p></div>'}</div>`;
}
function exportOrders(x,s){
 const build=x.id==='fortis',rows=[['ID','Služba','Datum','Od','Do','Pracovník','Detail','Cena Kč','Stav']];
 for(const o of s.orders)rows.push([o.id,x.services[o.service][0],o.day||'',o.start==null?'':W.time(o.start),o.end==null?'':W.time(o.end),staffName(x,o.person),build?o.area+' m² / '+o.region:W.configs[x.id].specs[o.spec],o.price,statusText[o.status]]);
 const csv=rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n'),a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));a.download=x.id+'-demo-evidence.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
window.addEventListener('storage',e=>{
 if(!e.key?.startsWith('elevio-demo-v2:'))return;
 if(manage.open&&managerState)renderManager();
 if(book.open&&$('#refreshSlots'))$('#refreshSlots').click();
});
book.addEventListener('close',()=>{if(!book.open)book.replaceChildren()});
manage.addEventListener('close',()=>{if(!manage.open)manage.replaceChildren()});
fillIcons();render(false);route();
