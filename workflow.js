/* Model rezervačního systému, nezávislý na rozhraní. Všechna data jsou testovací. */
const Workflow = (() => {
  const configs = {
    maison: {staffWord:'Kadeřník / kadeřnice', staff:[
      {id:'anna',name:'Anna',role:'Střihy a barvení',skills:[0,1,2,3],days:[2,3,4,5,6],from:'09:00',to:'17:00'},
      {id:'tereza',name:'Tereza',role:'Coloristka',skills:[0,1,2],days:[2,4,5,6],from:'10:00',to:'18:00'},
      {id:'martin',name:'Martin',role:'Střihy a péče',skills:[0,3],days:[3,4,5,6],from:'09:00',to:'17:00'}
    ],minutes:[60,90,180,45],step:15,specs:['Krátké','Po ramena','Dlouhé']},
    apex: {staffWord:'Servisní technik', staff:[
      {id:'pavel',name:'Pavel',role:'Diagnostika a mechanika',skills:[0,1,2,3],days:[1,2,3,4,5],from:'08:00',to:'16:00'},
      {id:'david',name:'David',role:'Údržba a pneumatiky',skills:[1,3],days:[1,2,3,4,5],from:'09:00',to:'17:00'},
      {id:'lukas',name:'Lukáš',role:'Diagnostika a prohlídky',skills:[0,2],days:[1,3,4,5],from:'08:00',to:'17:00'}
    ],minutes:[45,60,90,60],step:30,specs:['Benzín','Nafta','Hybrid']},
    otocka: {staffWord:'Servisní technik', staff:[
      {id:'filip',name:'Filip',role:'Převzetí a servis kol',skills:[0,1,2],days:[1,2,3,4,5],from:'09:00',to:'17:00'},
      {id:'adam',name:'Adam',role:'Převzetí a seřízení',skills:[0,1,2],days:[1,2,3,4,5],from:'10:00',to:'18:00'}
    ],minutes:[15,15,15],step:15,specs:['Horské','Silniční','Gravel','Městské']},
    rekni: {staffWord:'Lektor / lektorka', staff:[
      {id:'eva',name:'Eva',role:'A1–B2, konverzace',skills:[0,1,2],days:[1,2,3,4,5],from:'09:00',to:'17:00'},
      {id:'daniel',name:'Daniel',role:'B1–B2, konverzace',skills:[1,2],days:[1,2,4,5],from:'10:00',to:'18:00'},
      {id:'klara',name:'Klára',role:'A1–A2, individuální lekce',skills:[0,2],days:[1,3,4,5],from:'09:00',to:'17:00'}
    ],minutes:[50,60,50],step:60,specs:['A1 – začínám','A2 – znám základy','B1 – domluvím se','B2 – chci se zlepšit'],groups:{0:{cap:6,times:[540,780,960],levels:[0,1]},1:{cap:8,times:[600,840,960],levels:[2,3]}}},
    fortis:{staff:[]}
  };
  const time = n => String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  const mins = t => {const a=/^(\d{2}):(\d{2})$/.exec(t||'');return a?+a[1]*60 + +a[2]:NaN};
  const key = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const date = s => new Date(s+'T12:00:00');
  const add = (s,n)=>{const d=date(s);d.setDate(d.getDate()+n);return key(d)};
  const today=()=>key(new Date());
  const weekday=s=>date(s).getDay();
  const overlap=(a,b,c,d)=>a<d&&c<b;
  const fmtDay=(s,long=false)=>date(s).toLocaleDateString('cs-CZ',{weekday:long?'long':'short',day:'numeric',month:long?'long':'numeric'});
  const validDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(date(s).valueOf())&&key(date(s))===s;
  const storeKey='elevio-demo-v2:';
  const empty=()=>({version:2,seq:0,week:{},days:{},blocks:[],orders:[]});
  const memory={};
  let saved=true;
  function read(id){
    if(!saved&&memory[id])return structuredClone(memory[id]);
    try{
      const data=JSON.parse(localStorage.getItem(storeKey+id)||'null');
      if(data?.version===2&&Array.isArray(data.orders)&&Array.isArray(data.blocks)&&data.week&&data.days)return data;
    }catch{saved=false}
    return memory[id]?structuredClone(memory[id]):empty();
  }
  function write(id,s){
    memory[id]=structuredClone(s);
    try{localStorage.setItem(storeKey+id,JSON.stringify(s));saved=true}catch{saved=false}
    return saved;
  }
  function reset(id){write(id,empty())}
  const operable=()=>saved;
  const staff=(id,p)=>configs[id].staff.find(w=>w.id===p);
  const lives=o=>o.status!=='cancelled';
  function defaultShift(w,d){
    return w.days.includes(d)?{on:true,from:mins(w.from),to:mins(w.to),pauseFrom:720,pauseTo:750}:{on:false,from:540,to:1020,pauseFrom:null,pauseTo:null};
  }
  const weekly=(id,s,p,d)=>s.week[p+'|'+d]??defaultShift(staff(id,p),d);
  const shift=(id,s,p,d)=>s.days[p+'|'+d]??weekly(id,s,p,weekday(d));
  function intervals(q){
    if(!q.on)return [];
    return q.pauseFrom!=null&&q.pauseTo!=null?[[q.from,q.pauseFrom],[q.pauseTo,q.to]].filter(([a,b])=>b>a):[[q.from,q.to]];
  }
  const fits=(q,a,b)=>intervals(q).some(([x,y])=>a>=x&&b<=y);
  function details(x,i,sp=0){
    const c=configs[x.id];let duration=c.minutes[i],price=x.services[i][2];
    if(x.id==='maison'&&i<3){
      const extra=(i===0?15:i===1?15:30)*sp;
      duration+=extra;price+=(i===0?100:i===1?200:250)*sp;
    }
    const group=c.groups?.[i];
    return {duration,price,cap:group?.cap||1,fixed:group?.times||null,levels:group?.levels||null};
  }
  function canWork(id,s,w,d,a,b,i,cap){
    if(!w.skills.includes(i)||!fits(shift(id,s,w.id,d),a,b))return false;
    if(s.blocks.some(v=>v.person===w.id&&v.day===d&&overlap(a,b,v.start,v.end)))return false;
    const hits=s.orders.filter(o=>lives(o)&&o.person===w.id&&o.day===d&&overlap(a,b,o.start,o.end));
    if(!hits.length)return true;
    return cap>1&&hits.every(o=>o.service===i&&o.start===a&&o.end===b)&&hits.length<cap;
  }
  function slots(x,s,i,sp,who,d){
    if(!validDay(d)||d<today()||d>add(today(),55))return [];
    const c=configs[x.id],rule=details(x,i,sp),out=[];
    if(rule.levels&&!rule.levels.includes(sp))return out;
    const now=new Date(),earliest=d===today()?now.getHours()*60+now.getMinutes()+15:0;
    for(const w of c.staff){
      if(who!=='any'&&w.id!==who)continue;
      if(!w.skills.includes(i))continue;
      const q=shift(x.id,s,w.id,d);if(!q.on)continue;
      const starts=rule.fixed||Array.from({length:Math.max(0,Math.floor((q.to-q.from)/c.step)+1)},(_,k)=>q.from+k*c.step);
      for(const a of starts){
        const b=a+rule.duration;
        if(a<earliest||!canWork(x.id,s,w,d,a,b,i,rule.cap))continue;
        const taken=s.orders.filter(o=>lives(o)&&o.day===d&&o.person===w.id&&o.service===i&&o.start===a&&o.end===b).length;
        out.push({person:w.id,start:a,end:b,remaining:rule.cap-taken,cap:rule.cap});
      }
    }
    return out.sort((a,b)=>a.start-b.start||a.person.localeCompare(b.person));
  }
  function createBooking(x,{service,spec,person,day,start}){
    const s=read(x.id),match=slots(x,s,service,spec,person,day).find(v=>v.person===person&&v.start===start);
    if(!match)return null;
    const rule=details(x,service,spec),entry={id:'R'+String(++s.seq).padStart(4,'0'),type:'booking',service,spec,person,day,start,end:match.end,price:rule.price,status:'confirmed',created:Date.now()};
    s.orders.push(entry);write(x.id,s);return entry;
  }
  function createQuote(x,{service,area,standard,region,when}){
    const s=read(x.id);
    if(!Number.isInteger(area)||area<1||area>2000||![1,1.2].includes(standard)||!x.services[service])return null;
    const entry={id:'P'+String(++s.seq).padStart(4,'0'),type:'quote',service,area,standard,region,when,price:Math.round(x.services[service][2]*area*standard),status:'pending',created:Date.now()};
    s.orders.push(entry);write(x.id,s);return entry;
  }
  function setStatus(id,r,status){
    const s=read(id),o=s.orders.find(v=>v.id===r);
    const allowed={pending:['confirmed','cancelled'],confirmed:['done','cancelled'],done:[],cancelled:[]};
    if(!o||!allowed[o.status]?.includes(status))return false;
    o.status=status;write(id,s);return true;
  }
  function checkShift(q){
    if(!q.on)return true;
    return Number.isInteger(q.from)&&Number.isInteger(q.to)&&q.from>=0&&q.to<=1440&&q.to-q.from>=15&&
      (q.pauseFrom==null&&q.pauseTo==null||Number.isInteger(q.pauseFrom)&&Number.isInteger(q.pauseTo)&&q.pauseFrom>=q.from&&q.pauseTo<=q.to&&q.pauseTo>q.pauseFrom);
  }
  function saveShift(id,p,d,q,weeklyMode=false,remove=false){
    if(!staff(id,p)||!(weeklyMode?Number.isInteger(d)&&d>=0&&d<=6:validDay(d))||!remove&&!checkShift(q))return {ok:false,error:'Zkontrolujte začátek a konec směny i přestávku.'};
    const s=read(id),target=weeklyMode?s.week:s.days,k=p+'|'+d;
    if(remove)delete target[k];else target[k]=q;
    const hits=s.orders.filter(o=>o.type==='booking'&&lives(o)&&o.person===p&&o.day>=today()&&!fits(shift(id,s,p,o.day),o.start,o.end));
    if(hits.length)return {ok:false,error:'Změna koliduje s existující rezervací '+hits[0].id+' ('+fmtDay(hits[0].day)+', '+time(hits[0].start)+'). Nejdříve ji zrušte ve správě rezervací.'};
    write(id,s);return {ok:true};
  }
  function addBlock(id,p,d,a,b){
    const s=read(id);
    if(!staff(id,p)||!validDay(d)||!Number.isInteger(a)||!Number.isInteger(b)||a<0||b>1440||a>=b)return {ok:false,error:'Zkontrolujte čas od a do.'};
    if(s.orders.some(o=>o.type==='booking'&&lives(o)&&o.person===p&&o.day===d&&overlap(a,b,o.start,o.end)))return {ok:false,error:'V tomto čase už je rezervace. Nejdříve ji zrušte.'};
    if(s.blocks.some(v=>v.person===p&&v.day===d&&overlap(a,b,v.start,v.end)))return {ok:false,error:'Tento čas už je blokovaný.'};
    s.blocks.push({id:'B'+String(++s.seq).padStart(4,'0'),person:p,day:d,start:a,end:b});write(id,s);return {ok:true};
  }
  function deleteBlock(id,b){const s=read(id);s.blocks=s.blocks.filter(v=>v.id!==b);write(id,s)}
  return {configs,time,mins,key,date,add,today,weekday,fmtDay,validDay,read,write,reset,operable,staff,weekly,shift,intervals,details,slots,createBooking,createQuote,setStatus,saveShift,addBlock,deleteBlock};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Workflow;
