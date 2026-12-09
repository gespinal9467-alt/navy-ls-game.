(()=>{
const stations=['Aircraft carrier','Surface ship','Shore command','Fleet Marine Force','Aviation squadron'];
let profile={name:'Sailor',gender:'Male',hair:'Crew cut',color:'Black',skin:'Medium',beard:'Clean-shaven',uniform:'Working uniform',station:stations[0],base:1,theme:0};try{Object.assign(profile,JSON.parse(localStorage.getItem('ls-v7-profile')||'{}'))}catch{}
const themes=['Naval Command Center','Tactical Operations','Classic Navy RPG','Modern Navy Academy','Golden Fleet','Carrier Strike Group','Next-Gen Warfare','Master Chief Legacy','Global Logistics Command'];const colors=['#091c32','#17271d','#23253e','#10253e','#102039','#122e43','#092e38','#171717','#153047'];
const menu=document.createElement('section');menu.id='v7menu';$('setup').before(menu);const panel=document.createElement('section');panel.hidden=true;menu.after(panel);const title=document.querySelector('h1');title.lastChild.textContent=' LS Academy RPG V7.5';document.querySelector('.scene').style.display='none';
const el=(tag,t,parent)=>{let e=document.createElement(tag);e.textContent=t;parent.append(e);return e};const btn=(p,t,f)=>{let b=el('button',t,p);b.onclick=f;return b};function close(){clearInterval(examTimer);panel.hidden=true;menu.hidden=false;$('setup').hidden=true;$('play').hidden=true;refresh()};function open(t){menu.hidden=true;$('setup').hidden=true;$('play').hidden=true;panel.hidden=false;panel.replaceChildren();el('h2',t,panel);btn(panel,'← Home',close);return panel}function saveProfile(){localStorage.setItem('ls-v7-profile',JSON.stringify(profile));refresh()};function rank(){return ['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM'][Math.min(9,Math.max(1,Number(profile.base)||1)+Math.floor(st.xp/1000))-1]}
function avatar(){const female=profile.gender==='Female',skin={Light:'#efc4a2',Medium:'#c48d65',Tan:'#a96d48',Dark:'#70442f'}[profile.skin]||'#c48d65',hair={Black:'#252329',Brown:'#533625',Blonde:'#c5a36a',Auburn:'#873e27',Gray:'#a7a7a7'}[profile.color]||'#252329',eye={Brown:'#59402c',Blue:'#527c91',Green:'#58755a',Hazel:'#8b7546'}[profile.eye]||'#59402c',style=profile.hair||'',jaw=profile.face==='Angular'?8:profile.face==='Soft'?-5:0,chin=female?20+jaw:30+jaw,u=profile.uniform==='Dress uniform'?'#182438':profile.uniform==='Service uniform'?'#b3a17d':'#415b48';let h=style==='Shaved'?'':`<path d="M48 79 Q35 35 62 23 Q100 6 135 29 Q153 43 142 80 L134 58 Q105 37 63 58Z" fill="url(#hair)"/>`;if(/bun|updo/i.test(style))h+=`<ellipse cx="145" cy="88" rx="17" ry="23" fill="url(#hair)"/>`;if(/Ponytail|braid|Locs/i.test(style))h+=`<path d="M137 62 Q166 77 151 146 L138 156 Q147 102 130 85Z" fill="url(#hair)"/>`;if(/bob|curls|Cornrows/i.test(style))h+=`<path d="M49 48 Q32 82 48 114 M140 48 Q157 82 142 114" stroke="${hair}" stroke-width="13" fill="none"/>`;if(/Buzz|fade|High and tight/i.test(style))h=`<path d="M49 65 Q42 27 83 22 Q140 15 143 65 Q96 38 49 65" fill="url(#hair)"/>`;let beard=!female&&String(profile.beard).startsWith('Beard')?`<path d="M49 100 Q60 119 77 116 L84 124 Q96 130 108 124 L115 116 Q132 119 143 100 L132 143 Q96 165 60 143Z" fill="url(#hair)" opacity=".94"/>`:'';if(!female&&profile.beard!=='Clean-shaven')beard+=`<path d="M77 112 Q87 103 96 109 Q105 103 115 112 L111 117 Q96 111 81 117Z" fill="${hair}"/>`;return `<svg viewBox="0 0 192 220" role="img" aria-label="Detailed illustrated ${female?'female':'male'} sailor"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#37546b"/><stop offset="1" stop-color="#0b1929"/></linearGradient><radialGradient id="skin" cx=".38" cy=".34" r=".75"><stop stop-color="#fff" stop-opacity=".3"/><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="#362018" stop-opacity=".65"/></radialGradient><linearGradient id="hair" x2=".8" y2="1"><stop stop-color="${hair}"/><stop offset=".45" stop-color="${hair}"/><stop offset="1" stop-color="#15151b"/></linearGradient><linearGradient id="cloth" x2="1" y2="1"><stop stop-color="${u}"/><stop offset="1" stop-color="#15252c"/></linearGradient></defs><rect width="192" height="220" rx="12" fill="url(#bg)"/><path d="M${female?16:3} 220 L${female?23:9} 190 Q28 166 75 157 L117 157 Q164 166 ${female?169:183} 190 L${female?176:189} 220Z" fill="url(#cloth)"/><path d="M73 133 L72 164 L96 181 L120 164 L119 133Z" fill="${skin}"/><path d="M73 137 L119 137 L119 153 Q96 166 73 153Z" fill="#4d3026" opacity=".32"/><ellipse cx="49" cy="92" rx="9" ry="17" fill="${skin}"/><ellipse cx="143" cy="92" rx="9" ry="17" fill="${skin}"/><path d="M49 62 Q50 28 96 28 Q142 28 143 62 L141 101 Q139 126 ${96+chin} 143 Q96 157 ${96-chin} 143 Q53 126 51 101Z" fill="${skin}"/><path d="M49 62 Q50 28 96 28 Q142 28 143 62 L141 101 Q139 126 ${96+chin} 143 Q96 157 ${96-chin} 143 Q53 126 51 101Z" fill="url(#skin)"/>${h}<path d="M59 77 Q73 70 85 77 M107 77 Q120 70 133 77" stroke="${hair}" stroke-width="${female?3:5}" stroke-linecap="round" fill="none"/><g fill="#e9ded2" stroke="#49342e" stroke-width="1.2"><path d="M60 87 Q72 79 85 87 Q72 95 60 87Z"/><path d="M107 87 Q120 79 132 87 Q120 95 107 87Z"/></g><g fill="${eye}"><circle cx="73" cy="87" r="4.5"/><circle cx="119" cy="87" r="4.5"/></g><g fill="#14171b"><circle cx="73" cy="87" r="2.3"/><circle cx="119" cy="87" r="2.3"/></g><g fill="#fff"><circle cx="74" cy="85" r="1.2"/><circle cx="120" cy="85" r="1.2"/></g><path d="M96 83 Q90 99 89 105 Q96 109 103 105" fill="none" stroke="#694638" stroke-opacity=".65" stroke-width="1.8"/><path d="M82 122 Q89 117 96 120 Q103 117 110 122 Q96 132 82 122Z" fill="${female?'#a85f59':'#986151'}"/><path d="M82 122 Q96 124 110 122" fill="none" stroke="#58332d"/>${beard}<path d="M72 160 L96 181 L77 195 L58 168 M120 160 L96 181 L115 195 L134 168" fill="${u}" stroke="#84918b" stroke-width="1"/><path d="M96 181V220 M26 194L47 185 M166 194L145 185" stroke="#0d1b24" stroke-opacity=".65" fill="none"/><rect x="116" y="198" width="46" height="12" rx="2" fill="#182a32"/><text x="139" y="206.5" fill="#d8c8a1" font-size="7" text-anchor="middle">${rank()}</text></svg>`}
const oldStats=stats;stats=function(){oldStats();$('stats').textContent=`${rank()} • ${st.xp.toLocaleString()} XP • Day ${1+Math.floor(st.turn/20)} • ${st.n?Math.round(st.ok/st.n*100):0}% accuracy`;$('rankbar').style.width=(rank()==='LSCM'?100:st.xp%1000/10)+'%';};
function refresh(){document.body.style.backgroundColor=colors[profile.theme]||colors[0];stats();let box=$('v7profile');box.replaceChildren();let portrait=el('div','',box);portrait.className='portrait';portrait.innerHTML=avatar();let details=el('div','',box);el('strong',rank()+' '+profile.name,details);el('small',profile.station+' · '+st.xp.toLocaleString()+' XP',details);el('small',rank()==='LSCM'?'Master Chief career continues':(1000-st.xp%1000)+' XP to next simulated promotion',details);let preview=$('avatarPreview');if(preview)preview.innerHTML=avatar();}

const hero=el('div','',menu);hero.className='fleetHero';const heroText=el('div','',hero);el('img','',heroText).src='icon-512.png';el('h2','LS Academy RPG',heroText);el('small','FLEET CAREER SIMULATOR • V7.5',heroText);el('div','',menu).id='v7profile';const grid=el('div','',menu);grid.className='grid';function training(kind){menu.hidden=true;panel.hidden=true;home();if(kind==='miss')$('mode').value='miss';else $('mode').value='recall';if(kind==='warfare'){let i=PUBS.findIndex(p=>/EAWS|FMF/i.test(p.name));if(i>=0){$('pub').value=i;chapters()}}if(kind==='audio')$('read').click()}
btn(grid,'Continue career',()=>{menu.hidden=true;if(st.assignment)begin(st.assignment);else training('career')});btn(grid,'Create your sailor',creator);btn(grid,'Duty station',()=>{let p=open('Choose duty station');stations.forEach(s=>btn(p,s,()=>{profile.station=s;saveProfile();close()}))});btn(grid,'Career RPG',career);btn(grid,'Study mode',()=>training('study'));btn(grid,'Warfare study',()=>training('warfare'));btn(grid,'Advancement exam',examSetup);btn(grid,'Mini-games',arcade);btn(grid,'Audio learning',()=>training('audio'));btn(grid,'Publication library',()=>training('study'));btn(grid,'Readiness & awards',awards);btn(grid,'Settings',settings);btn(grid,'Review missed questions',()=>training('miss'));
const subtitles=['Resume your Navy journey','Customize your character','Choose your assignment','Story • missions • XP','Publications • chapters','EAWS • FMF','Practice questions','Inventory • cargo • documents','Listen to publications','Browse and import','Progress • rewards','Themes • backup','Remedial training'];const art=[0,1,2,3,4,5,6,7,8,4,9,10,4];[...grid.children].forEach((b,i)=>{let t=b.textContent;b.replaceChildren();el('strong',t,b);el('small',subtitles[i],b);b.style.setProperty('--tile',`url(tile-${art[i]}.jpg)`)});const nav=el('nav','',document.body);nav.className='fleetNav';btn(nav,'Home',close);btn(nav,'Sailor',creator);btn(nav,'Library',()=>training('study'));btn(nav,'Progress',awards);btn(nav,'Options',settings);
let hb=btn($('setup'),'← Main menu',close);$('back').onclick=close;
function field(p,label,values,key,change){let l=el('label',label,p),s=document.createElement('select');l.append(s);values.forEach(v=>s.add(new Option(v,v)));s.value=profile[key];if(!s.value)s.selectedIndex=0;s.onchange=()=>{profile[key]=s.value;saveProfile();if(change)change()};return s}
function creator(){let p=open('Create your sailor');profile.face ||= 'Balanced';profile.eye ||= 'Brown';let preview=el('div','',p);preview.id='avatarPreview';preview.innerHTML=avatar();let name=document.createElement('input');name.value=profile.name;name.maxLength=30;p.append(name);name.oninput=()=>{profile.name=name.value;saveProfile()};field(p,'Character type',['Male','Female'],'gender',()=>{profile.hair=profile.gender==='Male'?'Crew cut':'Low bun';profile.beard='Clean-shaven';saveProfile();creator()});field(p,'Face shape',['Balanced','Angular','Soft'],'face');field(p,'Eye color',['Brown','Blue','Green','Hazel'],'eye');field(p,'Skin tone',['Light','Medium','Tan','Dark'],'skin');field(p,'Hair style',profile.gender==='Male'?['Buzz cut','Crew cut','High and tight','Short fade','Short side part','Short curls','Shaved']:['Low bun','Ponytail','Single braid','Cornrows','Locs','Pixie cut','Short bob','Natural curls','Twisted updo'],'hair');field(p,'Natural hair color',['Black','Brown','Blonde','Auburn','Gray'],'color');if(profile.gender==='Male')field(p,'Facial hair',['Clean-shaven','Regulation mustache','Beard — simulated medical waiver','Beard — simulated religious accommodation'],'beard');field(p,'Uniform',['Working uniform','Service uniform','Dress uniform'],'uniform');field(p,'Starting paygrade',Array.from({length:9},(_,i)=>String(i+1)),'base');el('p','Grooming presets are illustrative, not verified regulation measurements. Beard options require simulated authorization; actual authorization and uniform compatibility must be verified with your command.',p);btn(p,'Save sailor',()=>{saveProfile();close()})}
function settings(){let p=open('Settings');themes.forEach((t,i)=>btn(p,t,()=>{profile.theme=i;saveProfile()}));btn(p,'Export career backup',()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({profile,career:st,packs:JSON.parse(localStorage.getItem('ls-publication-packs')||'[]')})],{type:'application/json'}));a.download='ls-career-backup.json';a.click()})}
function awards(){let p=open('Readiness and achievements');el('p',`${st.xp} XP · ${st.ok} correct · best streak ${st.best}`,p);for(let [n,v] of [['First watch',st.n>=5],['Supply scholar',st.ok>=100],['Perfect streak',st.best>=10],['Career veteran',st.xp>=8000]])el('p',(v?'✓ ':'🔒 ')+n,p);PUBS.forEach((pub,i)=>{let a=all.filter(v=>v.p===i);el('p',pub.name+': '+a.filter(v=>st.history[v.key]?.correct>0).length+'/'+a.length+' practiced correctly',p)})}
function career(){let p=open('Duty station • '+profile.station);el('p',rank()+' '+profile.name+' — training watch '+(1+Math.floor(st.turn/5)),p);let map=el('div','',p);map.className='stationMap';const rooms=[['Supply office',3,'LS1 Rivera','A requisition arrives with an incomplete item identifier.','Verify the identifier against authorized records before processing.',['Guess the identifier','Ignore the discrepancy','Submit duplicate requests']],['Storeroom',7,'LS2 Morgan','The physical count differs from the inventory record.','Recount and document the discrepancy for review.',['Change the record without checking','Discard the count sheet','Issue extra stock to balance it']],['Receiving area',2,'LSC Taylor','A shipment arrives with visible damage.','Document the condition and notify the responsible supervisor.',['Accept it without noting damage','Hide the damaged package','Assume all contents are usable']],['Training office',4,'LS1 Rivera','You are unsure about a procedure.','Consult the applicable current publication and ask your mentor.',['Rely on a guess','Skip the procedure','Use an unrelated instruction']]];rooms.forEach(r=>{let b=btn(map,r[0],()=>story(r));b.style.backgroundImage=`linear-gradient(#091c3266,#091c32ee),url(tile-${r[1]}.jpg)`});btn(p,'Knowledge watch',()=>training('career'));btn(p,'Training arcade',arcade)}
function story(r){let p=open(r[0]);el('h3',r[2]+' • Virtual mentor',p);el('p',r[3],p);let result=el('p','Choose your response.',p);let bs=shuffle([r[4],...r[5]]).map(t=>btn(p,t,()=>{bs.forEach(b=>b.disabled=true);let ok=t===r[4];result.textContent=(ok?'Mentor: Good decision. +75 XP. ':'Mentor: Review this approach. ')+r[4];st.turn++;if(ok)st.xp+=75;save();stats();btn(p,'Return to duty station',career);btn(p,'Study related material',()=>training('study'))}));el('small','Fictional training scenario; not a substitute for command procedures.',p)}
function arcade(){let p=open('Logistics training arcade');btn(p,'Inventory challenge',mini);btn(p,'Cargo planning',()=>challenge('Cargo planning',()=>{let a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8);return [`${a} crates weigh ${b*10} kg each. What is their total weight in kg?`,a*b*10]}));btn(p,'Document detective',()=>challenge('Document detective',()=>{let a=100+Math.floor(Math.random()*500),b=1+Math.floor(Math.random()*30);return [`A fictional receipt lists ${a} units but the count is ${a-b}. How many units are missing?`,b]}));}
function challenge(title,generate){let p=open(title),[q,answer]=generate();el('p',q,p);let result=el('p','',p),choices=shuffle([answer,answer+1,answer+5,answer+10]);let buttons=choices.map(v=>btn(p,String(v),()=>{buttons.forEach(b=>b.disabled=true);result.textContent=v===answer?'Correct! +50 XP':'Correct answer: '+answer;if(v===answer){st.xp+=50;save();stats()}btn(p,'Next challenge',()=>challenge(title,generate));btn(p,'Training arcade',arcade)}));}
function mini(){let p=open('Inventory challenge');let stock=20+Math.floor(Math.random()*70),used=1+Math.floor(Math.random()*15),received=1+Math.floor(Math.random()*15),correct=stock-used+received;el('p',`Your virtual storeroom starts with ${stock} items, issues ${used}, and receives ${received}. What is the expected balance?`,p);let result=el('p','',p);let buttons=shuffle([correct,correct+used,correct-received,correct+received]).filter((v,i,a)=>a.indexOf(v)===i);while(buttons.length<4)buttons.push(Math.max(...buttons)+1);let bs=buttons.map(v=>btn(p,String(v),()=>{bs.forEach(b=>b.disabled=true);result.textContent=v===correct?'Correct! +50 XP':`Expected balance: ${stock} − ${used} + ${received} = ${correct}`;if(v===correct){st.xp+=50;save();stats()}btn(p,'Next challenge',mini)}))}
let examTimer;function examSetup(){clearInterval(examTimer);let p=open('Advancement exam simulator');let pub=el('select','',p);pub.add(new Option('All publications','-1'));PUBS.forEach((v,i)=>pub.add(new Option(v.name,i)));let chapter=el('select','',p);function fill(){chapter.replaceChildren(new Option('All sections','-1'));if(+pub.value>=0)PUBS[+pub.value].sections.forEach((v,i)=>chapter.add(new Option(v.title,i)))}pub.onchange=fill;fill();let count=el('select','',p);[25,50,100,175].forEach(n=>count.add(new Option(n+' questions',n)));let timing=el('select','',p);timing.add(new Option('Untimed','0'));timing.add(new Option('Timed • 60 seconds per question','60'));btn(p,'Start practice exam',()=>{let cards=shuffle(all.filter(v=>(+pub.value<0||v.p===+pub.value)&&(+chapter.value<0||v.c===+chapter.value)).slice()).slice(0,+count.value);if(!cards.length)return alert('No questions in this section');runExam(cards,+timing.value)});el('small','Practice only; generated distractors are not individually validated.',p)}
function runExam(cards,seconds){let i=0,answers=[],deadline=Date.now()+cards.length*seconds*1000;function finish(){clearInterval(examTimer);let p=open('Exam results');let correct=answers.filter(a=>a.ok).length;el('h3',`${correct}/${cards.length} • ${Math.round(correct/cards.length*100)}%`,p);el('p',`${answers.length} answered; ${cards.length-answers.length} unanswered`,p);localStorage.setItem(activeExamGrade==='E6'?'ls10-exam-E6':'ls10-exam',JSON.stringify({score:correct,total:cards.length,answers}));answers.forEach(a=>{el('p',a.v.a[0],p);el('small',(a.ok?'Correct: ':'Incorrect; correct answer: ')+a.v.a[1]+' • '+a.v.a[2]+' • '+a.v.pub+' • PDF page '+a.v.a[3],p)});btn(p,'New exam',advancementMenu)}function next(){clearInterval(examTimer);if(i>=cards.length)return finish();let p=open('Practice exam '+(i+1)+' / '+cards.length),v=cards[i];let clock=el('p','',p);if(seconds){let tick=()=>{if(panel.hidden||!clock.isConnected){clearInterval(examTimer);return}let left=Math.ceil((deadline-Date.now())/1000);if(left<=0)return finish();clock.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' remaining'};examTimer=setInterval(tick,500);tick()}el('p',v.a[0],p);optionsFor(v).forEach(t=>btn(p,t,()=>{answers.push({v,ok:norm(t)===norm(v.a[1])});i++;next()}));btn(p,'End exam',finish)}next()}
refresh();$('setup').hidden=true;
const extraStyle=el('style','',document.head);extraStyle.textContent=`.training74{background:#e8edf2;color:#172331;padding:12px;border:2px solid #8b9baa;border-radius:5px}.training74 button{background:#d8e1eb;color:#172331;border:1px solid #8395a7;border-radius:3px}.training74 input,.training74 select{background:white;color:#172331;border:1px solid #8799aa}.training74 table{width:100%;border-collapse:collapse;font-size:13px}.training74 td,.training74 th{border:1px solid #9aa8b5;padding:7px;text-align:left}.training74 img{max-width:100%}.mission74{border:1px solid #c9a45e;border-radius:12px;padding:14px;margin:12px 0}.mission74 img{width:100%;max-height:180px;object-fit:cover;border-radius:8px}`;
let journal=[];try{journal=JSON.parse(localStorage.getItem('ls74-journal')||'[]')}catch{};let records=[{id:'TRN-001',item:'Office filter',status:'Pending review'},{id:'TRN-002',item:'Training gasket',status:'Received'}];try{records=JSON.parse(localStorage.getItem('ls74-records')||'null')||records}catch{};let imported=[];let taskReturn=null;function reward(n,label){st.xp+=n;save();stats();journal.push({label,date:new Date().toISOString()});localStorage.setItem('ls74-journal',JSON.stringify(journal))}function download74(name,data){let a=document.createElement('a');let u=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000)}
function terminal(title,logo){let p=open(title),w=el('div','',p);w.className='training74';if(logo){let im=el('img','',w);im.src='ooma-logo.jpg';im.width=70}el('h3',title+' | TRAINING ONLY',w);el('small','Fictional workstation • not official software',w);return w}
function table74(w,rows){let t=el('table','',w);let h=el('tr','',t);['Record','Material','Status'].forEach(x=>el('th',x,h));rows.forEach(r=>{let tr=el('tr','',t);[r.id,r.item,r.status].forEach(x=>el('td',x,tr))})}
function ooma74(){let w=terminal('NALCOMIS OOMA',true);el('p','Material Control Register — practice reviewing fictional records.',w);table74(w,records);let sel=el('select','',w);records.forEach((r,i)=>sel.add(new Option(r.id+' • '+r.item,i)));let status=el('select','',w);['Pending review','Reviewed','Received'].forEach(x=>status.add(new Option(x,x)));btn(w,'Save simulated status',()=>{records[+sel.value].status=status.value;localStorage.setItem('ls74-records',JSON.stringify(records));ooma74()});btn(w,'Export training file',()=>download74('ooma-training.json',{type:'LS74-FICTIONAL',records}));btn(w,'Transfer to AMSRR training',()=>{imported=structuredClone(records);amsrr74()});el('p','Reference: NAMP 13.1.4.2(d). Actual permissions and screens vary.',w);if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
function amsrr74(){let w=terminal('AMSRR',false);el('p','Aviation Management Supply and Readiness Reporting — fictional reconciliation exercise.',w);let input=el('input','',w);input.type='file';input.accept='.json';let msg=el('p','',w);input.onchange=async()=>{try{let v=JSON.parse(await input.files[0].text());if(v.type!=='LS74-FICTIONAL'||!Array.isArray(v.records)||v.records.length>100||!v.records.every(r=>typeof r.id==='string'&&/^TRN-\d+$/.test(r.id)&&typeof r.item==='string'&&['Pending review','Reviewed','Received'].includes(r.status))||new Set(v.records.map(r=>r.id)).size!==v.records.length)throw Error('Invalid or duplicate training records');imported=v.records;amsrr74()}catch(e){msg.textContent=e.message}};table74(w,imported);btn(w,'Review simulated report',()=>{msg.textContent=imported.length?`${imported.length} fictional records reviewed. ${imported.filter(r=>r.status==='Pending review').length} need review. No official report submitted.`:'Import a simulator file first.'});btn(w,'Back to OOMA',ooma74);el('small','NAMP 5.1.3.4; official import format not verified. Maintenance Control owns AMCR status.',w);if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
function forms74(){let w=terminal('Forms & Documentation',false);el('p','DD 1348-1A — intership transfer practice. P-485 Vol I §5008, Figure 5-3.',w);let img=el('img','',w);img.src='form-reference.png';img.alt='Publication example of DD 1348-1A';el('p','Training scenario: 12 boxes of office supplies, $8.50 each. Complete selected fields below. This is a partial practice layout, not an official fillable form.',w);let fields=[['RP 23–24 • Unit of issue','BX'],['RP 25–29 • Quantity','12'],['RP 74–80 • Unit price','8.50'],['Block 1 • Total price','102'],['Block 17 • Nomenclature','Office supplies']];let inputs=fields.map(([label])=>{el('label',label,w);return el('input','',w)});let msg=el('p','',w);btn(w,'Grade document',()=>{let n=0;fields.forEach(([l,a],i)=>{let v=inputs[i].value.trim();let ok=/^\d/.test(a)?v!==''&&Number(v)===Number(a):v.toLowerCase()===a.toLowerCase();inputs[i].style.borderColor=ok?'green':'red';if(ok)n++});msg.textContent=n+'/'+fields.length+' correct. Expected: '+fields.map(x=>x[1]).join(' • ')});if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
const missions74=[['Reporting for duty','LSC Morgan','Supply office',3,'Your sponsor introduces the supply team. A material transfer is waiting for review. Before touching the records, you must understand who owns the documentation and what the material is.','Review the training document and calculate its total price.','Which entry belongs in block 1 of DD 1348-1A?',['Total price','Unit of issue','Item nomenclature','Ship to'],'P-485 Vol I §5008, pp. 5-7–5-8',forms74],['The storeroom discrepancy','LS2 Rivera','Storeroom',7,'The offload document lists a retain quantity greater than the actual count. Your mentor asks you to stop and investigate before staging any material.','Determine whether an offload should proceed.','What should happen when total stock is less than the retain quantity?',['No offload; document actual quantity for adjustment','Offload everything','Ignore the difference','Increase the recorded count'],'P-485 Vol I §5109.4, p. 5-54',null],['Aviation material control','LS1 Taylor','Material Control',2,'You are assigned to a fictional aviation training desk. A material record is awaiting review. Your mentor explains that OOMA supports material control and communicates with OIMA.','Inspect the fictional register and review its status.','Which OOMA subsystem maintains the Material Control Register?',['Material Control','Flight','Personnel','Technical Publications'],'NAMP §13.1.4.2(d), p. 13-7',ooma74],['Reporting and reconciliation','LSC Morgan','Training office',6,'Your supervisor asks you to compare a fictional export against the reporting workspace. This is a training-only data transfer, not a real readiness report.','Transfer the sample records and check for discrepancies.','Who is responsible for AMCR status in AMSRR?',['Maintenance Control','Flight crew','Any supply trainee','The training simulator'],'NAMP §5.1.3.4, p. 5-4',amsrr74]];
function story74(){taskReturn=null;let i=journal.filter(x=>x.label.startsWith('Mission:')).length;let m=missions74[i%missions74.length],p=open('Career RPG • '+profile.station);let b=el('div','',p);b.className='mission74';let im=el('img','',b);im.src=`tile-${m[3]}.jpg`;el('small',`WATCH ${i+1} • 0730 • ${m[2]}`,b);el('h2',m[0],b);el('p',`${m[1]}: ${profile.name}, welcome to your ${profile.station.toLowerCase()} training assignment.`,b);el('p',m[4],b);el('h3','Mission objectives',b);el('p',m[5],b);el('small',m[8],b);function decision(){let q=open('Supervisor evaluation');el('p',m[6],q);let bs=shuffle(m[7].slice()).map(a=>btn(q,a,()=>{bs.forEach(x=>x.disabled=true);let ok=a===m[7][0];el('p',ok?'Correct. Your supervisor approves your training decision. +100 XP':'Review: '+m[7][0],q);el('p',m[8],q);if(ok)reward(100,'Mission: '+m[0]);btn(q,ok?'Next watch':'Retry assignment',story74)}))}if(m[9])btn(b,'Open practical assignment',()=>{taskReturn=decision;m[9]()});else btn(b,'Continue to decision',decision);btn(p,'Career journal',()=>{let j=open('Career journal');journal.forEach(x=>el('p',x.label+' • '+x.date.slice(0,10),j));btn(j,'Return to career',story74)})}
let books={};let dbPromise;function localDB(){return dbPromise||(dbPromise=new Promise((resolve,reject)=>{let r=indexedDB.open('ls74-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('books');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)}))}async function getLocal(name){let db=await localDB();return new Promise((resolve,reject)=>{let r=db.transaction('books').objectStore('books').get(name);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}async function putLocal(pack){let db=await localDB();return new Promise((resolve,reject)=>{let t=db.transaction('books','readwrite');t.objectStore('books').put(pack,pack.name);t.oncomplete=resolve;t.onerror=()=>reject(t.error)})}
let audioToken=0;function audio74(){let p=open('Audio Learning & Publication Reader');let pub=el('select','',p);PUBS.forEach((v,i)=>pub.add(new Option(v.name,i)));let chapter=el('select','',p),page=el('select','',p),rate=el('select','',p);[.7,.85,1,1.15,1.3].forEach(v=>rate.add(new Option(v+'×',v)));rate.value='1';let voice=el('select','',p);function voices(){voice.replaceChildren(new Option('Device default',''));(window.speechSynthesis?.getVoices()||[]).forEach(v=>voice.add(new Option(v.name+(v.localService?' (local)':''),v.name)))}voices();let status=el('p','',p),reading=el('div','',p);reading.style.whiteSpace='pre-wrap';let pages=[],chunks=[],chunk=0;function stop(){audioToken++;window.speechSynthesis?.cancel()}function show(){stop();reading.textContent=pages[+page.value]?.text||'No extractable text on this page.';localStorage.setItem('ls74-reading',JSON.stringify({p:pub.value,c:chapter.value,page:page.value}))}async function load(){stop();let i=+pub.value,c=+chapter.value,sec=PUBS[i].sections[c];status.textContent='Loading…';let pack=books[i];try{if(!pack){if([0,1,2,4,9,10,11,12,13].includes(i))pack=await fetch(`book-${i}.json`).then(r=>r.json());else pack=await getLocal(PUBS[i].name);if(pack)books[i]=pack}}catch{}if(+pub.value!==i||+chapter.value!==c||!p.isConnected)return;pages=pack?pack.pages.filter(x=>c<0||x.page>=sec.start&&x.page<=sec.end):c<0?PUBS[i].sections.flatMap(s=>s.pages||[]):sec.pages||[];if(!pages.length){pages=(c<0?PUBS[i].sections:[sec]).flatMap(s=>s.cards.map(a=>({page:a[3],text:'Study question: '+a[0]+'\nAnswer: '+a[1]+'\n'+a[2]})));status.textContent='Study-card narration only. Import the local text pack for full pages.'}else status.textContent='Extracted PDF text • diagrams and scanned pages may be missing.';page.replaceChildren(...pages.map((x,i)=>new Option('PDF page '+x.page,i)));show()}function fill(){chapter.replaceChildren(new Option('Entire publication','-1'));PUBS[+pub.value].sections.forEach((s,i)=>chapter.add(new Option(s.title,i)));load()}pub.onchange=fill;chapter.onchange=load;page.onchange=show;function play(){stop();if(!window.speechSynthesis)return;let token=audioToken;function nextPage(){if(token!==audioToken||panel.hidden||!reading.isConnected)return;let text=pages[+page.value]?.text||'';reading.textContent=text;localStorage.setItem('ls74-reading',JSON.stringify({p:pub.value,c:chapter.value,page:page.value}));chunks=text.match(/[^.!?\n]+[.!?\n]*/g)||[];chunk=0;function next(){if(token!==audioToken||panel.hidden||!reading.isConnected)return;if(chunk>=chunks.length){if(+page.value+1<pages.length){page.value=+page.value+1;nextPage()}return}let u=new SpeechSynthesisUtterance(chunks[chunk++]);u.rate=+rate.value;let v=speechSynthesis.getVoices().find(v=>v.name===voice.value);if(v)u.voice=v;u.onend=next;u.onerror=()=>{status.textContent='Speech interrupted. Try a device voice.'};speechSynthesis.speak(u)}next()}nextPage()}btn(p,'Play continuously',play);btn(p,'Pause',()=>window.speechSynthesis?.pause());btn(p,'Resume',()=>window.speechSynthesis?.resume());btn(p,'Stop',stop);btn(p,'Next page',()=>{if(+page.value+1<pages.length){page.value=+page.value+1;show()}});btn(p,'Resume saved page',async()=>{let r=JSON.parse(localStorage.getItem('ls74-reading')||'null');if(!r)return;pub.value=r.p;chapter.replaceChildren(new Option('Entire publication','-1'));PUBS[+pub.value].sections.forEach((s,i)=>chapter.add(new Option(s.title,i)));chapter.value=r.c;await load();page.value=r.page;show()});el('label','Import local audio pack (keep off public GitHub)',p);let file=el('input','',p);file.type='file';file.accept='.json';file.onchange=async()=>{try{let a=JSON.parse(await file.files[0].text());if(!Array.isArray(a)||!a.every(v=>typeof v.name==='string'&&Array.isArray(v.pages)&&v.pages.every(x=>Number.isInteger(x.page)&&typeof x.text==='string')))throw Error('Invalid audio pack');for(let v of a)await putLocal(v);books={};await load()}catch(e){status.textContent=e.message}};fill()}
// Retain the original tiles and routes; replace only expanded modes.
let tiles=[...grid.children];tiles[0].onclick=story74;tiles[3].onclick=story74;tiles[8].onclick=audio74;for(let [name,sub,fn,art] of [['Forms training','Practice document fields',forms74,'tile-4.jpg'],['OOMA training','Material Control workstation',ooma74,'ooma-logo.jpg'],['AMSRR training','Import & reconcile',amsrr74,'tile-6.jpg']]){let b=btn(grid,'',()=>{taskReturn=null;fn()});el('strong',name,b);el('small',sub,b);b.style.setProperty('--tile',`url(${art})`)}let oldOpen=open;open=function(t){audioToken++;window.speechSynthesis?.cancel();return oldOpen(t)};let oldClose=close;close=function(){audioToken++;window.speechSynthesis?.cancel();taskReturn=null;oldClose()};nav.children[0].onclick=close;

// V8: persistent fictional workstation and bibliography-scoped study.
const bib8=[['COMNAVAIRFORINST 4440.2E',/4440\.2E/,['Chapter 1','Chapter 2','Chapter 4','Chapter 5','Chapter 6','Chapter 8','Chapter 10','Chapter 12','Appendix Q']],['NAMP 4790.2E',/4790\.2E/,['Chapter 5','Chapter 6']],['Surface Forces 4400.1C',/4400\.1C/,['Chapter 1','Chapter 5','Chapter 6','Chapter 7']],['NAVEDTRA 15004E',/15004E/,['Full reference']],['P-485 Volume I (BIB Rev 8; installed Rev 9)',/P-485 Vol I • Rev 9/,Array.from({length:9},(_,i)=>'Chapter '+(i+1))],['P-485 Volume II (BIB Rev 8; installed Rev 9)',/P-485 Vol II • Rev 9/,[1,2,4,5,7,8,9,18,30].map(i=>'Appendix '+i).concat('Glossary')],['NAVSUP P-488',/P-488/,['Cover']],['NAVSUPINST 4200.99D',/4200\.99D/,['Full reference']],['OPNAVINST 5100.19F',/5100\.19F/,['Chapter C11']]];
const topics8=[['Financial Management','Appropriations','Financial Resource Management','OPTAR Records, Logs & Files'],['Inventory Management','Inventory Procedures','Material Expenditures','Stock Record Management'],['Material Management','Material Handling & Shipment','Material Receipt Procedures','Material Stowage'],['Material Procurement','Configuration Management','Material Identification','Material Procurement Procedures','Requisition File Maintenance'],['Supply Organization, Admin & Reports','Navy Supply System','Supply Administration','Supply Correspondence & Publications']];
function select8(p,values){let s=el('select','',p);values.forEach((v,i)=>s.add(new Option(v,i)));return s}
function exam8(){let p=open('March 2027 • LS2 Advancement');el('p','October 2026 BIB • select a reference or occupational focus. Existing question bank is not independently validated.',p);let topic=select8(p,['All topics',...topics8.flatMap(g=>g.slice(1))]);let b=select8(p,bib8.map(x=>x[0])),s=el('select','',p),msg=el('p','',p);function fill(){s.replaceChildren(...bib8[+b.value][2].map((x,i)=>new Option(x,i)));msg.textContent=PUBS.some(x=>bib8[+b.value][1].test(x.name))?'Text/card pack available; section boundaries inherited.':'Reference pack missing; import authorized material in Study mode.'}b.onchange=fill;fill();function pool(){let entry=bib8[+b.value],i=PUBS.findIndex(x=>entry[1].test(x.name)),section=entry[2][+s.value];return all.filter(x=>x.p===i&&(section==='Full reference'||PUBS[i].sections[x.c].title.match(new RegExp('^'+section+'(?:\\s|$)'))))}btn(p,'175-question mixed exam • 3 hours',()=>{let cards=shuffle(all.slice()).slice(0,175);runExam(cards,10800/cards.length)});btn(p,'Previous exam review',()=>{let r=JSON.parse(localStorage.getItem('ls10-exam')||'null');let q=open('Previous exam review');if(!r)return el('p','No completed exam yet.',q);el('h3',r.score+' / '+r.total,q);r.answers.forEach(a=>{el('p',(a.ok?'Correct: ':'Incorrect: ')+a.v.a[0],q);el('small',a.v.a[1]+' • '+a.v.a[2]+' • '+a.v.pub+' • PDF page '+a.v.a[3],q)})});btn(p,'Practice selected section',()=>{let cards=pool();if(+topic.value){let words=topic.options[topic.selectedIndex].text.toLowerCase().split(/[^a-z]+/).filter(x=>x.length>4);cards=cards.filter(x=>words.some(w=>x.a.slice(0,3).join(' ').toLowerCase().includes(w)))}if(!cards.length)return msg.textContent='No matching cards. Try another section or all topics. Topic matching is keyword-based, not verified.';runExam(shuffle(cards.slice()).slice(0,25),90)});btn(p,'Read / listen to publication text',()=>{audio74();let i=PUBS.findIndex(x=>bib8[+b.value][1].test(x.name));if(i>=0){let selects=panel.querySelectorAll('select');selects[0].value=i;selects[0].onchange();let section=bib8[+b.value][2][+s.value];let j=PUBS[i].sections.findIndex(x=>x.title.match(new RegExp('^'+section+'(?:\\s|$)')));selects[1].value=j;selects[1].onchange()}});btn(p,'Original PDF library',pdf8);topics8.forEach(g=>{el('h3',g[0],p);el('p',g.slice(1).join(' • '),p)})}
function pdf8(){let p=open('Original publication PDFs • local library'),b=select8(p,bib8.map(x=>x[0])),f=el('input','',p);f.type='file';f.accept='application/pdf,.pdf';let msg=el('p','Import only authorized PDFs. Stored on this device, not uploaded.',p);f.onchange=async()=>{try{let file=f.files[0];if(!file||!file.name.toLowerCase().endsWith('.pdf'))throw Error('Choose a PDF');await putLocal({name:'v8pdf-'+b.value,file});msg.textContent='Saved locally: '+file.name}catch(e){msg.textContent=e.message}};btn(p,'Download bundled PDF for offline use',async()=>{let path={0:'4440.2E.pdf',2:'4400.1C.pdf'}[b.value];if(!path)return msg.textContent='No bundled PDF for this reference.';try{let r=await fetch(path);if(!r.ok)throw Error('Download failed');let file=await r.blob();await putLocal({name:'v8pdf-'+b.value,file});let a=el('a','Save PDF to Files',p);a.href=URL.createObjectURL(file);a.download=path;msg.textContent='Saved in local library. Tap link to save a separate copy.'}catch(e){msg.textContent=e.message}});btn(p,'Open saved PDF',async()=>{let x=await getLocal('v8pdf-'+b.value);let bundled={0:'4440.2E.pdf',2:'4400.1C.pdf'}[b.value];if(!x&&!bundled)return msg.textContent='No PDF imported for this reference.';let u=x?URL.createObjectURL(x.file):bundled,a=el('a','Open original PDF in browser',p);a.href=u;a.target='_blank';a.rel='noopener';let frame=el('iframe','',p);frame.src=u;frame.style.cssText='width:100%;height:70vh;background:white';msg.textContent='If inline viewing is limited on iPhone, use the browser link.'})}
let ws8;try{ws8=JSON.parse(localStorage.getItem('ls8-work')||'null')}catch{};ws8 ||= {rows:records.map((r,i)=>({...r,niin:'TRAIN-'+(i+1),qty:1,priority:'Routine',notes:'',due:'',report:'',form:{}})),log:[],day:1};function persist8(){localStorage.setItem('ls8-work',JSON.stringify(ws8))}function log8(t){ws8.log.unshift({time:new Date().toISOString(),text:t});persist8()}
function workstation8(tab='OOMA',id){let p=open('Virtual Supply Workstation'),w=el('div','',p);w.className='training74';el('small','TRAINING ONLY • fictional data and workflows • Watch '+ws8.day,w);let nav8=el('div','',w);['OOMA','AMSRR','Forms','History'].forEach(t=>btn(nav8,t,()=>workstation8(t,id)));btn(nav8,'Publication library',pdf8);if(tab==='History'){ws8.log.forEach(x=>el('p',x.time+' • '+x.text,w));return}let rows=ws8.rows.filter(r=>tab!=='AMSRR'||r.inReport);let search=el('input','',w);search.placeholder='Search document / material / NIIN';let list=el('div','',w);function draw(){list.replaceChildren();rows.filter(r=>[r.id,r.item,r.niin].join(' ').toLowerCase().includes(search.value.toLowerCase())).forEach(r=>btn(list,`${r.id} | ${r.item} | ${r.status}`,()=>workstation8(tab,r.id)))}search.oninput=draw;draw();if(tab==='OOMA'){btn(w,'New training requirement',()=>{let r={id:'TRN-'+String(Date.now()),item:'Training material',niin:'TRAIN',qty:1,priority:'Routine',status:'Pending review',notes:'',due:'',form:{}};ws8.rows.push(r);log8('Created '+r.id);workstation8(tab,r.id)});btn(w,'Transfer register to AMSRR',()=>{ws8.rows.forEach(r=>r.inReport=true);log8('Transferred register to AMSRR');workstation8('AMSRR',id)});btn(w,'Export training JSON',()=>download74('ooma-v8-training.json',{type:'LS8-FICTIONAL',records:ws8.rows}))}if(tab==='AMSRR'){let f=el('input','',w);f.type='file';f.accept='.json';f.onchange=async()=>{try{let v=JSON.parse(await f.files[0].text());if(v.type!=='LS8-FICTIONAL'||!Array.isArray(v.records)||v.records.length>500||!v.records.every(r=>typeof r.id==='string'&&/^TRN-\d+$/.test(r.id)&&typeof r.item==='string'))throw Error('Invalid training file');v.records.forEach(r=>{let old=ws8.rows.find(x=>x.id===r.id);if(old)old.inReport=true;else ws8.rows.push({...r,inReport:true})});log8('Imported report');workstation8(tab)}catch(e){alert(e.message)}};btn(w,'Export report',()=>download74('amsrr-v8-training.json',{type:'LS8-FICTIONAL',records:rows}));btn(w,'Advance watch',()=>{ws8.day++;log8('Watch advanced; outstanding records retained');workstation8(tab)})}let r=rows.find(x=>x.id===id);if(!r)return;el('h3',r.id,w);function field8(label,key,type='text',obj=r){el('label',label,w);let x=el('input','',w);x.type=type;x.value=obj[key]??'';x.oninput=()=>{obj[key]=x.value;persist8()};return x}if(tab==='Forms'){r.form ||= {};let img=el('img','',w);img.src='form-reference.png';img.style.width='100%';el('p','DD 1348-1A partial practice fields • reference image above',w);[['Document number','doc'],['Unit of issue','unit'],['Quantity','qty'],['Unit price','price'],['Total price','total'],['Nomenclature','name']].forEach(([l,k])=>field8(l,k,'text',r.form));btn(w,'Populate from requirement',()=>{Object.assign(r.form,{doc:r.id,qty:r.qty,name:r.item});persist8();workstation8(tab,id)});btn(w,'Validate and save training document',()=>{let f=r.form;if(!f.doc||!f.unit||!f.name||!Number(f.qty)||!f.price||!f.total||Math.abs(Number(f.qty)*Number(f.price)-Number(f.total))>.01)return alert('Check required fields and total price.');r.formSaved=true;log8('Saved training form '+id);alert('Training document saved')});btn(w,'Export draft',()=>download74(id+'-form.json',r.form))}else{field8('Material','item');field8('Training NIIN','niin');field8('Quantity','qty','number');field8('Priority (training)','priority');field8('Estimated delivery','due','date');field8('Follow-up notes','notes');let status=select8(w,['Pending review','Reviewed','Ordered','Shipped','Received','Reconciled']);let k=['Pending review','Reviewed','Ordered','Shipped','Received','Reconciled'].indexOf(r.status);status.selectedIndex=Math.max(0,k);status.onchange=()=>{r.status=status.options[status.selectedIndex].text;log8(id+' status: '+r.status)};btn(w,'Save record / audit entry',()=>{log8('Updated '+id);alert('Saved locally')});btn(w,'Open associated form',()=>workstation8('Forms',id))}if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
const oldWork8=workstation8;
function day9(){let d=new Date();return String(Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/86400000)+1).padStart(3,'0')}
function normalize9(r,i){let q=Math.max(1,Math.floor(Number(r.qty)||1));return Object.assign(r,{qty:q,received:r.received??(/Received|Reconciled/.test(r.status)?q:0),canceled:r.canceled??0,squad:r.squad||'050',wc:r.wc||['110','120','310'][i%3],buno:r.buno||'TRN'+String(i+1).padStart(3,'0'),mcn:r.mcn||'M'+(i+1),jcn:r.jcn||'J'+(i+1),pn:r.pn||r.niin||'TRAIN',code:r.code||(/Received|Reconciled/.test(r.status)?'COMPL':'OPEN'),activity:r.activity||'',julian:r.julian||day9(),kind:r.kind||'NORMAL',form:r.form||{}})}
ws8.rows.forEach(normalize9);persist8();
const outstanding9=r=>r.qty-r.received-r.canceled;
const status9=r=>r.julian+r.code+(['COMPL','CANC','OPEN'].includes(r.code)?'':r.activity);
function new9(part,extra={}){let i=ws8.rows.length;let r=normalize9({id:'TRN-'+Date.now()+'-'+i,item:part?.item||'Training filter',niin:part?.niin||'TRAIN-F100',pn:part?.pn||'F100',qty:1,status:'Ordered',...extra},i);ws8.rows.push(r);log8('Created '+r.id);return r}
workstation8=function(tab='OOMA',id){if(tab==='Forms'||tab==='History')return oldWork8(tab,id);let p=open('Aviation Material Control V9'),w=el('div','',p);w.className='training74';if(tab==='OOMA'){let im=el('img','',w);im.src='ooma-logo.jpg';im.width=70}el('h3',tab+' | Watch '+ws8.day,w);el('small','TRAINING ONLY • fictional records • user-specified status format',w);let nav=el('div','',w);['OOMA','AMSRR','Forms','History'].forEach(t=>btn(nav,t,()=>workstation8(t,id)));let rows=ws8.rows.filter(r=>tab==='OOMA'||r.inReport);let search=el('input','',w);search.placeholder='Search part / BUNO / MCN / JCN / document / status';let part=el('select','',w);part.add(new Option('All parts',''));[...new Set(rows.map(r=>r.pn))].forEach(k=>part.add(new Option(k+' • '+rows.find(r=>r.pn===k).item,k)));let filter=el('select','',w);['All','Outstanding','Completed','Canceled','CANN'].forEach(k=>filter.add(new Option(k,k)));let wrap=el('div','',w);wrap.style.overflowX='auto';function draw(){wrap.replaceChildren();let rr=rows.filter(r=>(!part.value||r.pn===part.value)&&Object.values(r).join(' ').toLowerCase().includes(search.value.toLowerCase())&&({All:true,Outstanding:outstanding9(r)>0,Completed:r.code==='COMPL',Canceled:r.code==='CANC',CANN:r.kind!=='NORMAL'}[filter.value]));el('p',rr.length+' requirements • '+rr.reduce((a,r)=>a+r.qty,0)+' ordered • '+rr.reduce((a,r)=>a+outstanding9(r),0)+' outstanding',wrap);let table=el('table','',wrap);table.style.minWidth='850px';let headers=['Document',tab==='OOMA'?'WC':'SQDN','BUNO','MCN','JCN','Part','Ordered','Received','Canceled','Open','Status','Type','Other unit'];let tr=el('tr','',table);headers.forEach(x=>el('th',x,tr));rr.forEach(r=>{let tr=el('tr','',table);let td=el('td','',tr);btn(td,r.id,()=>workstation8(tab,r.id));[tab==='OOMA'?r.wc:r.squad,r.buno,r.mcn,r.jcn,r.item,r.qty,r.received,r.canceled,outstanding9(r),status9(r),r.kind,r.otherUnit||''].forEach(x=>el('td',String(x),tr))})}search.oninput=part.onchange=filter.onchange=draw;draw();btn(w,'New requirement',()=>{let r=new9(null,{inReport:tab==='AMSRR'});workstation8(tab,r.id)});btn(w,'Transfer OOMA register to AMSRR',()=>{ws8.rows.forEach(r=>r.inReport=true);log8('Transferred register');workstation8('AMSRR',id)});btn(w,'Advance watch / new requirements',()=>{ws8.day++;let base=ws8.rows[0];new9(base,{qty:2,inReport:true,wc:'120'});new9(base,{qty:3,inReport:true,wc:'310'});log8('Watch advanced; two new requirements');workstation8(tab)});btn(w,'Export training JSON',()=>download74(tab.toLowerCase()+'-v9.json',{type:'LS9-FICTIONAL',records:rows}));if(tab==='AMSRR'){let f=el('input','',w);f.type='file';f.accept='.json';f.onchange=async()=>{try{let v=JSON.parse(await f.files[0].text());if(!['LS8-FICTIONAL','LS9-FICTIONAL'].includes(v.type)||!Array.isArray(v.records)||v.records.length>500||!v.records.every(r=>r&&typeof r.id==='string'&&r.id.startsWith('TRN-')&&typeof r.item==='string'))throw Error('Invalid training file');v.records.forEach((r,i)=>{let old=ws8.rows.find(x=>x.id===r.id);if(old)old.inReport=true;else ws8.rows.push(normalize9({...r,inReport:true},i))});log8('Imported training report');workstation8(tab)}catch(e){alert(e.message)}};btn(w,'Export CSV',()=>{let keys=['squad','buno','mcn','jcn','id','niin','pn','item','qty','received','canceled','kind','otherUnit','replacementDoc'];let csv=[keys.concat('status').join(','),...rows.map(r=>keys.map(k=>'"'+String(r[k]??'').replace(/"/g,'""')+'"').concat(status9(r)).join(','))].join('\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='amsrr-v9.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})}let r=rows.find(x=>x.id===id);if(!r)return;el('h3','Selected: '+r.id,w);function field(l,v,type='text'){el('label',l,w);let x=el('input','',w);x.type=type;x.value=v??'';return x}let fields={};[['Squadron','squad'],...(tab==='OOMA'?[['Work center','wc']]:[]),['BUNO','buno'],['MCN','mcn'],['JCN','jcn'],['Part number','pn'],['NIIN','niin'],['Nomenclature','item'],['Priority','priority'],['EDD','due'],['Remarks','notes']].forEach(([l,k])=>fields[k]=field(l,r[k],k==='due'?'date':'text'));let ordered=field('Quantity ordered',r.qty,'number');let jd=field('Julian day (DDD)',day9());let code=field('Status code (BM / BB / other)',r.code);let act=field('Supply activity (e.g. NRP)',r.activity);let preview=el('p','',w);function prev(){preview.textContent='Status preview: '+jd.value.padStart(3,'0')+code.value.toUpperCase()+act.value.toUpperCase()}jd.oninput=code.oninput=act.oninput=prev;prev();function validDay(){return /^\d{1,3}$/.test(jd.value)&&+jd.value>=1&&+jd.value<=366}btn(w,'Save details / status',()=>{let q=Number(ordered.value),c=code.value.trim().toUpperCase(),a=act.value.trim().toUpperCase();if(!validDay()||!Number.isInteger(q)||q<Math.max(1,r.received+r.canceled)||!/^\w+$/.test(c)||!/^[A-Z0-9]*$/.test(a)||(['COMPL','CANC'].includes(c)&&outstanding9(r)>0))return alert('Check date, quantities and status. Use receipt/cancel to close.');let before=status9(r);Object.keys(fields).forEach(k=>r[k]=fields[k].value);r.qty=q;r.julian=jd.value.padStart(3,'0');r.code=c;r.activity=a;log8(r.id+' '+before+' → '+status9(r));workstation8(tab,id)});let n=field('Transaction quantity',outstanding9(r),'number');let reason=field('Receipt / cancellation reference or reason','');function transact(cancel){let q=Number(n.value);if(!validDay()||!Number.isInteger(q)||q<1||q>outstanding9(r)||(cancel&&!reason.value.trim()))return alert('Check quantity/date; cancellation requires reason.');if(cancel)r.canceled+=q;else r.received+=q;r.julian=jd.value.padStart(3,'0');if(!outstanding9(r)){r.code=r.canceled===r.qty?'CANC':r.received===r.qty?'COMPL':'COMPL';r.status=r.code==='CANC'?'Canceled':'Received'}log8(r.id+' '+(cancel?'Canceled ':'Received ')+q+' • '+reason.value+' • '+status9(r));workstation8(tab,id)}btn(w,'Receive quantity',()=>transact(false));btn(w,'Cancel quantity',()=>transact(true));el('h3','CANN transfer / replacement',w);let other=field('Other unit',r.otherUnit||'030');let cq=field('CANN quantity',1,'number');function cann(kind){let q=Number(cq.value);if(!validDay()||!other.value.trim()||other.value===r.squad||!Number.isInteger(q)||q<1)return alert('Check unit, date and quantity');let x=new9(r,{qty:q,kind,otherUnit:other.value,squad:r.squad,buno:r.buno,mcn:r.mcn,jcn:r.jcn,wc:r.wc,inReport:true,julian:jd.value.padStart(3,'0'),sourceDoc:r.id});x.replacementDoc=x.id;log8(kind+' '+r.squad+' / '+other.value+' • linked source '+r.id+' • replacement '+x.id);workstation8('AMSRR',x.id)}btn(w,'CANN IN / track replacement',()=>cann('CANN IN'));btn(w,'CANN OUT / track replacement',()=>cann('CANN OUT'));if(r.kind!=='NORMAL')el('p',r.kind+' • '+(r.kind==='CANN IN'?'From ':'To ')+r.otherUnit+' • source '+r.sourceDoc+' • replacement '+r.replacementDoc,w);btn(w,'Open associated form',()=>workstation8('Forms',id));if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})};
ooma74=()=>workstation8('OOMA');amsrr74=()=>workstation8('AMSRR');forms74=()=>workstation8('Forms');tiles[6].onclick=advancementMenu;tiles[9].onclick=pdf8;nav.children[2].onclick=pdf8;[...grid.children].slice(-3).forEach((b,i)=>b.onclick=()=>{taskReturn=null;workstation8(['Forms','OOMA','AMSRR'][i])});title.lastChild.textContent=' LS Academy RPG V10';heroText.querySelector('small').textContent='FLEET CAREER SIMULATOR • V10';


let activeExamGrade='E5';
function advancementMenu(){let p=open('Advancement exam center');btn(p,'LS2 • E-5',()=>{activeExamGrade='E5';exam8()});btn(p,'LS1 • E-6',()=>{activeExamGrade='E6';exam6()});}
function exam6(){let p=open('LS1 • E-6 advancement');el('p','Study by reference. Starter bank; bibliography coverage and generated cards are not independently verified.',p);let refs=[...bib8,['DON SAP Guide',/DON SAP/,['Full reference']],['NAVSUPWSSINST 4441.15L',/4441\.15L/,['Full reference']]];let b=select8(p,['All available LS references',...refs.map(x=>x[0])]);let c=el('select','',p);function fill(){c.replaceChildren(new Option('All available sections','-1'));let r=refs[+b.value-1];if(r){let i=PUBS.findIndex(x=>r[1].test(x.name));if(i>=0)PUBS[i].sections.forEach((v,j)=>c.add(new Option(v.title,j)))}}b.onchange=fill;fill();let msg=el('p','',p);function pool6(){let r=refs[+b.value-1];return all.filter(x=>(r?r[1].test(PUBS[x.p].name):refs.some(y=>y[1].test(PUBS[x.p].name)))&&(+c.value<0||x.c===+c.value))}function launch(n,t){let cards=shuffle(pool6().slice()).slice(0,n);if(!cards.length)return msg.textContent='No cards available for this selection.';runExam(cards,t/cards.length)}btn(p,'Mixed practice • up to 175 questions • 3 hours',()=>launch(175,10800));btn(p,'Selected reference practice • up to 25 questions',()=>launch(25,2250));btn(p,'Previous E-6 exam review',()=>{let r=JSON.parse(localStorage.getItem('ls10-exam-E6')||'null'),q=open('E-6 exam review');if(!r)return el('p','No completed E-6 exam yet.',q);el('h3',r.score+' / '+r.total,q);r.answers.forEach(a=>{el('p',(a.ok?'Correct: ':'Incorrect: ')+a.v.a[0],q);el('small',a.v.a[1]+' • '+a.v.pub+' • source page '+a.v.a[3],q)})});for(let [name,path] of [['DON SAP Guide • original DOCX','DON-SAP-Guide-April-2018-edition.docx'],['AVCAL • original PDF','4441.15L.pdf']]){let a=el('a',name,p);a.href=path;a.download=path;el('p','',p)}btn(p,'Read / listen to publications',audio74);}

// V11 career and reference expansion
const e6refs=[['SOM',/4440\.2E/, 'Chapter 2,3,8,10,11,12,13; Appendix D'],['NAMP',/4790\.2E/,'Chapter 3,5,6,16'],['Surface supply',/4400\.1C/,'Chapter 5,7,8; Appendix D,H'],['DON SAP',/DON SAP/,'Full reference'],['LS NAVEDTRA',/15004E/,'Full reference'],['P-485 II',/P-485 Vol II/,'Appendix 1,2,4,7,8,9,10,11,18,30; Glossary'],['P-485 I (BIB Rev 8; available Rev 9)',/P-485 Vol I.*Rev 9/,'Chapter 1,2,3,4,5,6,7,8,9'],['P-488',/P-488/,'Chapter 1,2,5; Appendix A'],['GPC',/4200\.99D/,'Full reference'],['AVCAL',/4441\.15L/,'Full reference'],['Safety',/5100\.19F/,'Chapter B3']];
const topics11={'Financial Management':['Appropriations','Financial Resource Management','OPTAR Records, Logs & Files'],'Inventory Management':['Inventory Procedures','Material Expenditures','Stock Record Management'],'Material Management':['Material Handling & Shipment','Material Receipt Procedures','Material Stowage'],'Material Procurement':['Configuration Management','Material Identification','Material Procurement Procedures','Requisition File Maintenance'],'Supply Organization, Admin & Reports':['Navy Supply System','Supply Administration','Supply Correspondence & Publications']};
function allowed11(r,t){return r[2]==='Full reference'||r[2].split('; ').some(g=>{let [kind,nums]=g.split(' ');return kind==='Glossary'?/^Glossary/i.test(t):nums.split(',').some(n=>new RegExp('^'+kind+' '+n+'(?:\\s|$)','i').test(t))})}
const oldE6=exam6;exam6=function(){let p=open('March 2027 • LS1 (E-6)');el('p','October 2026 bibliography. Practice only; topic matching is approximate, not official exam weighting.',p);let topic=select8(p,['All topics',...Object.entries(topics11).flatMap(([k,v])=>v.map(x=>k+' — '+x))]);let b=select8(p,['All bibliography references',...e6refs.map(r=>r[0])]),s=el('select','',p),msg=el('p','',p);function fill(){s.replaceChildren(new Option('All listed available sections','-1'));let r=e6refs[+b.value-1];if(r){let i=PUBS.findIndex(x=>r[1].test(x.name));if(i>=0)PUBS[i].sections.forEach((x,j)=>{if(allowed11(r,x.title))s.add(new Option(x.title,j))});msg.textContent=r[2]+(s.options.length===1?' • No matching sections in current pack':'')}}b.onchange=fill;fill();function pool(){let r=e6refs[+b.value-1];return all.filter(x=>{let pub=PUBS[x.p];return (r?[r]:e6refs).some(y=>y[1].test(pub.name)&&allowed11(y,pub.sections[x.c].title))&&(+s.value<0||x.c===+s.value)})}function launch(n,t,focus){let a=pool();if(focus&&+topic.value){let words=topic.options[topic.selectedIndex].text.split(' — ').pop().toLowerCase().match(/[a-z]{4,}/g)||[];a=a.filter(x=>words.some(w=>x.a.slice(0,3).join(' ').toLowerCase().includes(w)))}a=shuffle(a.slice()).slice(0,n);if(!a.length)return msg.textContent='No matching cards available.';runExam(a,t/a.length)}btn(p,'Mixed bibliography practice • up to 175 • 3 hours',()=>{b.value='0';fill();launch(175,10800,false)});btn(p,'Practice selected topic / reference',()=>launch(25,2250,true));btn(p,'Review previous E-6 exam',oldE6);el('h3','Bibliography coverage',p);e6refs.forEach(r=>el('p',r[0]+' — '+r[2],p));};
function ranks11(){let p=open('Rank recognition • enlisted and officers');let names=['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM','ENS','LTJG','LT','LCDR','CDR','CAPT','RDML','RADM','VADM','ADM'];let marks=['None','2 stripes','3 stripes','Eagle / 1 chevron','Eagle / 2 chevrons','Eagle / 3 chevrons','Fouled anchor / USN','Anchor / 1 star','Anchor / 2 stars','Gold bar','Silver bar','2 silver bars','Gold oak leaf','Silver oak leaf','Silver eagle','1 star','2 stars','3 stars','4 stars'];names.forEach((n,i)=>el('p',(i<9?'E-'+(i+1):'O-'+(i-8))+' • '+n+' — '+marks[i],p));el('small','Text recognition guide; not official insignia artwork. Warrant officers not yet included.',p)}
function portal11(){let p=open('Personnel access • local profile');el('img','',p).src='icon-192.png';el('p','Local training identity only. No password or online account is created. Your existing progress remains on this device.',p);let n=el('input','',p);n.value=profile.name;n.placeholder='Sailor name';btn(p,'Continue with local profile',()=>{profile.name=n.value.trim()||'Sailor';saveProfile();close()});btn(p,'Customize profile',creator)}
const chapters11=[['Supply orientation & forms','LS1 Rivera',['DD 1348-1A','Receipt documentation','Inventory count sheet','Discrepancy report']],['Material identification','LS2 Morgan',['Identify material','Verify item records']],['Procurement','LSC Taylor',['Review purchase request','Document market research']],['Receiving & stowage','LS1 Rivera',['Inspect receipt','Verify storage record']],['Inventory','LSC Taylor',['Recount discrepancy','Review stock records']],['Financial management','LT Morgan',['Review funding authorization','Reconcile records']],['Surface supply','LCDR Davis',['Review COSAL','Review expenditure records']],['Aviation supply & forms','LT Rivera',['Material request','Receipt documentation','Cancellation documentation','CANN replacement record']],['Aviation material control','LSC Taylor',['OOMA register','AMSRR reconciliation']],['Leadership & audit','CDR Davis',['Review audit trail','Mentor junior sailor']]];
function career11(){let p=open('Career campaign');let done=JSON.parse(localStorage.getItem('ls11-campaign')||'[]');chapters11.forEach((c,i)=>{let count=c[2].filter((_,j)=>done.includes(i+':'+j)).length;btn(p,`${i+1}. ${c[0]} • ${count}/${c[2].length}`,()=>chapter11(i))});btn(p,'Original continuous watches',story74)}
function chapter11(i){let c=chapters11[i],p=open('Chapter '+(i+1)+' • '+c[0]);c[2].forEach((m,j)=>btn(p,m,()=>mission11(i,j)))}
function mission11(i,j){let c=chapters11[i],m=c[2][j],p=open(m);el('h3',c[1]+' • Training mentor',p);el('p',`${profile.name}, your assignment is ${m.toLowerCase()}. Use fictional training records, verify the source documentation and record your review before submitting.`,p);let fields=['Training document reference','Material description','Quantity','Review notes'];let inputs=fields.map(x=>{el('label',x,p);return el('input','',p)});let msg=el('p','',p);btn(p,'Submit training worksheet',()=>{if(inputs.some(x=>!x.value.trim())||!Number.isInteger(+inputs[2].value)||+inputs[2].value<1)return msg.textContent='Complete all fields and enter a positive whole quantity.';let done=JSON.parse(localStorage.getItem('ls11-campaign')||'[]'),k=i+':'+j;if(!done.includes(k)){done.push(k);localStorage.setItem('ls11-campaign',JSON.stringify(done));reward(100,'Campaign: '+m)}msg.textContent='Worksheet recorded. Completion checks only; not an official form or procedural certification.';btn(p,'Next assignment',()=>j+1<c[2].length?mission11(i,j+1):career11())});if(i===0)btn(p,'Open existing DD 1348-1A / forms trainer',forms74);if(i===7||i===8){btn(p,'Open OOMA',ooma74);btn(p,'Open AMSRR',amsrr74)}btn(p,'Consult publications',audio74)}
function library11(){let p=open('Publication downloads');for(let path of ['4400.1C.pdf','4440.2E.pdf','4441.15L.pdf','DON-SAP-Guide-April-2018-edition.docx']){let a=el('a',path,p);a.href=path;a.download=path;el('p','',p)}el('p','Share only documents authorized for public release. Downloads are static files, not player uploads.',p);btn(p,'Original library / local PDF import',pdf8);btn(p,'Read and listen',audio74)}
function tile11(name,sub,fn){let b=btn(grid,'',fn);el('strong',name,b);el('small',sub,b)}tile11('Personnel access','Local profile',portal11);tile11('Rank recognition','Enlisted and officer guide',ranks11);tiles[0].onclick=tiles[3].onclick=career11;tiles[9].onclick=nav.children[2].onclick=library11;title.lastChild.textContent=' LS Academy RPG V11';heroText.querySelector('small').textContent='FLEET CAREER SIMULATOR • V11';
if(window.__lsTest)window.__lsRun=async()=>{const results=[];const check=(name,fn)=>{try{if(!fn())throw Error('Assertion failed');results.push({name,status:'PASS',detail:'Game control and state assertion'});}catch(e){results.push({name,status:'FAIL',detail:e.message});}};const click=t=>{let b=[...panel.querySelectorAll('button')].find(b=>b.textContent===t);if(!b)throw Error('Missing control: '+t);b.click()};const input=(label,v)=>{let l=[...panel.querySelectorAll('label')].find(x=>x.textContent===label);if(!l||!l.nextElementSibling)throw Error('Missing field: '+label);l.nextElementSibling.value=v};let id;check('OOMA create requisition',()=>{workstation8();click('New requirement');id=ws8.rows.at(-1).id;input('Quantity ordered',3);click('Save details / status');return ws8.rows.at(-1).qty===3});check('OOMA to AMSRR transfer',()=>{click('Transfer OOMA register to AMSRR');return ws8.rows.find(r=>r.id===id).inReport&&panel.textContent.includes(id)});check('Partial receipt',()=>{input('Transaction quantity',1);click('Receive quantity');let r=ws8.rows.find(r=>r.id===id);return r.received===1&&outstanding9(r)===2});check('CANN replacement',()=>{input('Other unit','999');click('CANN IN / track replacement');let r=ws8.rows.at(-1);return r.kind==='CANN IN'&&r.sourceDoc===id&&r.replacementDoc===r.id});check('Cancellation',()=>{workstation8('AMSRR',id);input('Transaction quantity',2);input('Receipt / cancellation reference or reason','Test');click('Cancel quantity');return outstanding9(ws8.rows.find(r=>r.id===id))===0});check('Character creation',()=>{creator();let n=panel.querySelector('input');n.value='Diagnostic sailor';n.dispatchEvent(new Event('input'));click('Save sailor');return JSON.parse(localStorage.getItem('ls-v7-profile')).name==='Diagnostic sailor'});check('Career worksheet progression',()=>{mission11(0,0);[...panel.querySelectorAll('input')].forEach((x,i)=>x.value=['TEST','Training filter','2','Reviewed'][i]);click('Submit training worksheet');return JSON.parse(localStorage.getItem('ls11-campaign')).includes('0:0')});for(const grade of ['E5','E6'])check(grade+' exam scoring and save',()=>{activeExamGrade=grade;let v=all[0];runExam([v],0);click(v.a[1]);let r=JSON.parse(localStorage.getItem(grade==='E6'?'ls10-exam-E6':'ls10-exam'));return r.score===1&&r.total===1});check('Publication download controls',()=>{library11();return [...panel.querySelectorAll('a[download]')].length===4});return results;};

// V12 career and study upgrade
const legacyWorksheet = mission11;

const legacyDiagnostics = window.__lsRun;
const campaignKey = 'ls11-campaign';

function portal12() {
  const p = open('Fleet Readiness Academy');
  const card = el('div', '', p);
  card.className = 'fleet-access';
  const emblem = el('img', '', card);
  emblem.src = 'crossed-keys.svg';
  emblem.alt = 'Crossed logistics keys';
  el('h3', 'Personnel access', card);
  el('p', 'Resume the training profile saved in this browser. Online accounts and player sharing require a backend.', card);
  el('strong', rank() + ' ' + profile.name, card);
  btn(card, 'Continue local career', career11);
  btn(card, 'Customize sailor', creator);
}

function rankMark12(index) {
  const star = (x, y) => '<path transform="translate(' + x + ' ' + y + ')" d="M0-10 3-3 10-3 5 2 6 9 0 5-6 9-5 2-10-3-3-3Z"/>';
  const bird = '<path d="M50 36 45 29 31 27 14 13 29 15 43 20 51 15 57 17 61 21 55 22 68 19 86 13 73 27 58 29 55 36Z"/>';
  const leaf = '<path d="M49 75V62L36 66 30 57 18 52 23 42 19 31 33 28 35 16 44 19 50 7 56 19 65 16 67 28 81 31 77 42 82 52 70 57 64 66 52 62V75Z"/>';
  const bar = x => '<rect x="' + x + '" y="18" width="14" height="48" rx="2"/>';
  const stripes = count => Array.from({length: count}, (_, i) =>
    '<path d="M' + (32 + i * 13) + ' 49l22-23 6 6-22 23Z"/>').join('');
  const chief = '<circle cx="50" cy="24" r="5" fill="none" stroke="currentColor" stroke-width="4"/><path d="M50 29v33M40 39h20M28 48q0 16 22 19 22-3 22-19M23 51l5-7 7 7m30 0 7-7 5 7M55 32q-21 8-7 18 14 8-5 15" fill="none" stroke="currentColor" stroke-width="4"/><text x="50" y="55" text-anchor="middle" font-size="9" font-weight="bold">USN</text>';
  let contents = '';
  let gold = [6, 7, 8, 9, 12].includes(index);
  if (index === 1 || index === 2) contents = stripes(index + 1);
  if (index >= 3 && index <= 5) {
    contents = bird + Array.from({length:index-2}, (_, i) =>
      '<path fill="#ef6960" d="M23 0 50 12 77 0v7L50 19 23 7Z" transform="translate(0 ' + (39+i*12) + ')"/>').join('');
  }
  if (index >= 6 && index <= 8) contents = chief + (index === 7 ? star(50,8) : index === 8 ? star(30,12) + star(70,12) : '');
  if (index === 9 || index === 10) contents = bar(43);
  if (index === 11) contents = bar(33) + bar(53) + '<path d="M47 27h6v4h-6zM47 53h6v4h-6z"/>';
  if (index === 12 || index === 13) contents = leaf;
  if (index === 14) contents = '<g transform="translate(0 17) scale(1 1.4)">' + bird + '</g>';
  if (index >= 15) {
    const count = index - 14;
    contents = Array.from({length:count}, (_, i) => star(50+(i-(count-1)/2)*22,42)).join('');
  }
  return '<svg aria-hidden="true" viewBox="0 0 100 86" style="color:' +
    (gold ? '#e9bf68' : '#dae5ed') + '" fill="currentColor">' + contents + '</svg>';
}

function ranks12() {
  const p = open('Rank recognition');
  const groups = [
    ['Enlisted', ['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM'], ['No device','Two stripes','Three stripes','Eagle and one chevron','Eagle and two chevrons','Eagle and three chevrons','Fouled anchor','Anchor and one star','Anchor and two stars']],
    ['Commissioned officers', ['ENS','LTJG','LT','LCDR','CDR','CAPT','RDML','RADM','VADM','ADM'], ['Gold bar','Silver bar','Two silver bars','Gold oak leaf','Silver oak leaf','Silver eagle','One star','Two stars','Three stars','Four stars']]
  ];
  el('p', 'Illustrated recognition guide. Devices vary by uniform.', p);
  let index = 0;
  for (const [heading, names, marks] of groups) {
    el('h3', heading, p);
    const list = el('div', '', p);
    list.className = 'rank-gallery';
    names.forEach((name, i) => {
      const item = el('div', '', list);
      el('div', '', item).innerHTML = rankMark12(index++);
      el('strong', (heading === 'Enlisted' ? 'E-' : 'O-') + (i+1) + ' · ' + name, item);
      el('small', marks[i], item);
    });
  }
}

const missionBriefs12 = [
  [
    ['The transfer truck is waiting at the pier. Rivera asks you to clear the issue document before the driver leaves.', 'DD 1348-1A issue / release', 'TRN-014', 'Hydraulic filter', 2, 'Release to receiving', 'Match the shipping line to the transfer record before releasing the package.'],
    ['A delivery is at the cage. The packing list says six filters and you count four.', 'Receipt record', 'TRN-026', 'Hydraulic filter', 4, 'Record partial receipt', 'Post the quantity physically received and leave the balance open.'],
    ['The bin card shows twelve valve seals. A second count finds ten.', 'Physical inventory count', 'TRN-038', 'Valve seal', 10, 'Record recount and investigate', 'Record the verified count and investigate before changing the stock record.'],
    ['A crate arrives with a broken seal. Two cable kits are damaged.', 'Supply discrepancy worksheet', 'TRN-041', 'Cable kit', 2, 'Segregate and document damage', 'Document the damaged quantity and hold the affected material.']
  ],
  [
    ['Maintenance opens a simulated job and requests a starter control relay. The ready-for-issue shelf is empty.', 'Aviation material request', 'TRN-071', 'Starter control relay', 2, 'Route requisition to material control', 'Create a training requisition and track it in the OOMA register.'],
    ['One of two starter control relays arrives on the morning delivery.', 'Aviation partial receipt', 'TRN-071', 'Starter control relay', 1, 'Record partial receipt', 'Post one receipt and retain the remaining requirement.'],
    ['Maintenance confirms the second relay is no longer required. The first relay has already been posted as received.', 'Aviation cancellation', 'TRN-071', 'Starter control relay', 1, 'Cancel outstanding balance', 'Cancel only the open balance and preserve the receipt history.'],
    ['A simulated component transfer restored a trainer to service. The source unit now needs a replacement relay.', 'CANN replacement tracking', 'TRN-074', 'Starter control relay', 1, 'Track linked replacement', 'Link the replacement requirement to the source document and carry it forward in the report.']
  ],
  [
    ['The OOMA handoff lists three open training demands, including the relay replacement.', 'OOMA turnover worksheet', 'TRN-081', 'Open material requirements', 3, 'Transfer open register to AMSRR', 'Retain the source identifiers so the watch can trace each demand.'],
    ['AMSRR shows two records awaiting reconciliation against the issue documentation.', 'AMSRR reconciliation worksheet', 'TRN-082', 'Unreconciled records', 2, 'Reconcile against source documents', 'Compare each record to its source before closing the handoff.']
  ]
];

function scenario12(i, j) {
  const groups = {0: 0, 7: 1, 8: 2};
  return missionBriefs12[groups[i]]?.[j];
}

const watchBriefs12 = {
  1: ['The receiving cage has two nearly identical valve assemblies. Morgan needs the part number checked before the item is issued.', 'The warehouse record and the packing slip disagree. Morgan asks you to document the mismatch before either record is changed.'],
  2: ['Taylor reviews an urgent purchase request with you. Record the supply need and the supporting information before sending it for approval.', 'Two fictional vendors quoted the same item on different delivery schedules. Record the evidence behind your recommendation.'],
  3: ['The afternoon truck arrives with a wet carton. Rivera asks you to record the inspected quantity and the condition of the goods.', 'The night crew moved the cartons to an alternate bin. Reconcile the locator record before the next issue.'],
  4: ['The morning count and the stock record differ. Taylor asks you to verify the physical balance before requesting an adjustment.', 'Two receipts posted after the count was closed. Trace the document sequence before reporting the stock balance.'],
  5: ['Morgan needs a funding check before a request leaves the supply office. Record which authorization supports the amount.', 'At watch turnover the running balance differs from the expenditure record. Check each entry against its source document.'],
  6: ['Davis asks you to check a synthetic COSAL entry against the equipment record before accepting the spare allowance.', 'A simulated work center reports a part swap. Trace the transaction to its issue document and record the remaining balance.'],
  9: ['Davis requests a sample of recent transactions for a training audit. Follow one record from requirement through disposition.', 'A new watchstander is preparing a turnover brief. Record the open requirements they should bring to the next watch.']
};

function mission12(i, j) {
  const scenario = scenario12(i, j);
  if (!scenario) {
    legacyWorksheet(i, j);
    const brief = watchBriefs12[i]?.[j];
    if (brief) {
      const briefing = document.createElement('blockquote');
      briefing.className = 'watch-brief';
      briefing.textContent = brief;
      panel.querySelector('h3').after(briefing);
    }
    return;
  }
  const [brief, formName, documentNumber, material, quantity, action, debrief] = scenario;
  const p = open(chapters11[i][2][j]);
  const log = el('blockquote', brief, p);
  log.className = 'watch-brief';
  el('small', chapters11[i][1] + ' · Watch briefing', log);
  el('p', 'Source record ' + documentNumber + ' · ' + material, p);
  const form = el('form', '', p);
  form.className = 'watch-form';
  el('h3', formName, form);
  el('small', 'Fictional training worksheet', form);
  function field12(labelText, kind) {
    const label = el('label', labelText, form);
    const input = el('input', '', label);
    input.type = kind;
    input.required = true;
    return input;
  }
  const doc = field12('Source document number', 'text');
  const item = field12('Material or record description', 'text');
  const count = field12('Quantity to record', 'number');
  count.min = 1;
  count.step = 1;
  const label = el('label', 'Disposition', form);
  const disposition = el('select', '', label);
  disposition.required = true;
  disposition.add(new Option('Select an action', ''));
  shuffle([action, 'Close the entire requirement', 'Defer without recording']).forEach(value => disposition.add(new Option(value, value)));
  const feedback = el('p', '', form);
  feedback.setAttribute('role', 'status');
  const submit = el('button', 'Submit for review', form);
  submit.type = 'submit';
  const next = btn(p, 'Next assignment', () => j+1<chapters11[i][2].length ? mission11(i,j+1) : career11());
  next.hidden = true;
  form.onsubmit = event => {
    event.preventDefault();
    if (doc.value.trim().toUpperCase() !== documentNumber || norm(item.value) !== norm(material)) {
      feedback.textContent = 'Check the document number and material against the source record.';
      return;
    }
    if (+count.value !== quantity || disposition.value !== action) {
      feedback.textContent = 'Recheck the count and what should remain open before selecting a disposition.';
      return;
    }
    const key = i + ':' + j;
    const completed = JSON.parse(localStorage.getItem(campaignKey) || '[]');
    if (!completed.includes(key)) {
      localStorage.setItem(campaignKey, JSON.stringify([...completed, key]));
      reward(100, 'Campaign: ' + formName);
    }
    feedback.textContent = debrief;
    next.hidden = false;
  };
  if (i === 0 && j === 0) btn(p, 'Open DD 1348-1A reference trainer', forms74);
  if (i >= 7) {
    btn(p, 'Open OOMA training register', () => workstation8('OOMA'));
    btn(p, 'Open AMSRR training register', () => workstation8('AMSRR'));
  }
  btn(p, 'Consult publication reader', audio74);
}

const publicDownloads12 = [
  ['4440.2E.pdf', 'Aviation Supply Operations Manual'],
  ['4400.1C.pdf', 'Surface Force Supply Procedures'],
  ['4441.15L.pdf', 'Aviation Consolidated Allowance List'],
  ['DON-SAP-Guide-April-2018-edition.docx', 'DON Simplified Acquisition Procedures Guide']
];

function library12() {
  const p = open('Publication downloads');
  el('p', 'Download the four publications included with the Academy. Installed publication text is also available in the reader.', p);
  const collection = el('ul', '', p);
  collection.className = 'pub-downloads';
  publicDownloads12.forEach(([path, title]) => {
    const li = el('li', '', collection);
    el('strong', title, li);
    const link = el('a', 'Download ' + path, li);
    link.href = './' + path;
    link.download = path;
  });
  btn(p, 'Local PDF library / import', pdf8);
  btn(p, 'Read and listen', audio74);
}

const examKey12 = grade => grade === 'E6' ? 'ls10-exam-E6' : 'ls10-exam';

function review12(grade) {
  const p = open(grade.replace('E', 'E-') + ' · Review missed questions');
  const saved = JSON.parse(localStorage.getItem(examKey12(grade)) || 'null');
  if (!saved) return el('p', 'Complete a practice session to start a review.', p);
  const missed = saved.answers.filter(answer => !answer.ok && answer.v);
  el('p', saved.score + ' / ' + saved.total + ' correct · ' + missed.length + ' missed among answered questions', p);
  if (missed.length) btn(p, 'Retake missed questions', () => {
    activeExamGrade = grade;
    runExam(shuffle(missed.map(({v}) => v)), 0);
  });
  missed.forEach(({v}) => {
    const card = el('article', '', p);
    el('h3', v.a[0], card);
    el('p', v.a[1] + ' · ' + v.a[2], card);
    const chapter = PUBS[v.p]?.sections[v.c]?.title;
    el('small', [v.pub, chapter, v.a[3] && 'PDF page ' + v.a[3]].filter(Boolean).join(' · '), card);
    if (PUBS[v.p] && chapter) btn(card, 'Open source chapter', () => {
      audio74();
      const [pub, section] = panel.querySelectorAll('select');
      pub.value = v.p;
      pub.onchange();
      section.value = v.c;
      section.onchange();
    });
  });
}

advancementMenu = function () {
  const p = open('Advancement study and practice');
  [['E5', 'LS2 · E-5', exam8], ['E6', 'LS1 · E-6', exam6]].forEach(([grade, title, setup]) => {
    const row = el('section', '', p);
    row.className = 'study-grade';
    el('h3', title, row);
    btn(row, 'Study, bibliography and exam', () => {
      activeExamGrade = grade;
      setup();
    });
    btn(row, 'Review missed questions', () => review12(grade));
  });
};

const oldAvatar12 = avatar;
let portraitInstance12 = 0;
avatar = function () {
  const prefix = 'sailor-' + (++portraitInstance12) + '-';
  return oldAvatar12().replace(/\b(id="|url\(#)(bg|skin|hair|cloth)\b/g, '$1' + prefix + '$2')
    .replace('</svg>', '<path d="M27 216 48 197M165 216l-21-19M81 183l15 12 15-12" fill="none" stroke="#adbdc2" opacity=".26"/><g fill="#ffe6ce" opacity=".16"><ellipse cx="65" cy="102" rx="9" ry="4"/><ellipse cx="128" cy="102" rx="9" ry="4"/></g></svg>');
};
creator = function () {
  const p = open('Create your sailor');
  p.classList.add('sailor-creator');
  const original = profile;
  const draft = {...original, face: original.face || 'Balanced', eye: original.eye || 'Brown'};
  const preview = el('div', '', p);
  preview.id = 'avatarPreview';

  function paint() {
    profile = draft;
    try {
      preview.innerHTML = avatar();
    } finally {
      profile = original;
    }
  }

  const nameLabel = el('label', 'Sailor name', p);
  const name = el('input', '', nameLabel);
  name.value = draft.name;
  name.maxLength = 30;

  function setting(labelText, key, values, update) {
    const select = el('select', '', el('label', labelText, p));
    setOptions(select, key, values);
    select.onchange = () => {
      draft[key] = select.value;
      if (update) update();
      paint();
    };
    return select;
  }

  function setOptions(select, key, values) {
    select.replaceChildren(...values.map(value => new Option(value)));
    if (values.includes(String(draft[key]))) select.value = String(draft[key]);
    else draft[key] = select.value;
  }

  const hairStyles = {
    Male: ['Buzz cut','Crew cut','High and tight','Short fade','Short side part','Short curls','Shaved'],
    Female: ['Low bun','Ponytail','Single braid','Cornrows','Locs','Pixie cut','Short bob','Natural curls','Twisted updo']
  };
  const facialStyles = ['Clean-shaven','Regulation mustache','Beard — simulated medical waiver','Beard — simulated religious accommodation'];
  setting('Character type', 'gender', ['Male','Female'], () => {
    setOptions(hair, 'hair', hairStyles[draft.gender]);
    if (draft.gender === 'Female') draft.beard = 'Clean-shaven';
    beard.value = draft.beard;
    beard.parentElement.hidden = draft.gender === 'Female';
  });
  setting('Face shape', 'face', ['Balanced','Angular','Soft']);
  setting('Eye color', 'eye', ['Brown','Blue','Green','Hazel']);
  setting('Skin tone', 'skin', ['Light','Medium','Tan','Dark']);
  const hair = setting('Hair style', 'hair', hairStyles[draft.gender]);
  setting('Natural hair color', 'color', ['Black','Brown','Blonde','Auburn','Gray']);
  const beard = setting('Facial hair', 'beard', facialStyles);
  beard.parentElement.hidden = draft.gender === 'Female';
  setting('Uniform', 'uniform', ['Working uniform','Service uniform','Dress uniform']);
  setting('Starting paygrade', 'base', Array.from({length:9}, (_,i) => String(i+1)));
  el('p', 'Illustrated grooming presets. Beard options model simulated authorization.', p);
  btn(p, 'Save sailor', () => {
    Object.assign(original, draft, {name:name.value.trim() || 'Sailor'});
    saveProfile();
    close();
  });
  paint();
};

const legacyOpen12 = open;
open = function (title) {
  panel.classList.remove('sailor-creator');
  return legacyOpen12(title);
};

mission11 = mission12;
library11 = library12;
portal11 = portal12;
ranks11 = ranks12;
tiles[9].onclick = nav.children[2].onclick = library12;
tiles[6].onclick = advancementMenu;
[...grid.querySelectorAll('button')].forEach(tile => {
  const label = tile.querySelector('strong')?.textContent;
  if (label === 'Personnel access') tile.onclick = portal12;
  if (label === 'Rank recognition') tile.onclick = ranks12;
  if (/advancement/i.test(label || '')) tile.onclick = advancementMenu;
});
title.lastChild.textContent = ' LS Academy RPG V12';
heroText.querySelector('small').textContent = 'FLEET CAREER SIMULATOR · V12';
const heroEmblem12 = heroText.querySelector('img');
heroEmblem12.src = 'crossed-keys.svg';
heroEmblem12.alt = 'Crossed logistics keys';
refresh();

if (legacyDiagnostics) {
  window.__lsRun = async () => {
    let results;
    mission11 = legacyWorksheet;
    try {
      results = await legacyDiagnostics();
    } finally {
      mission11 = mission12;
    }
    const check = (name, verify) => {
      try {
        if (!verify()) throw Error('Assertion failed');
        results.push({name, status:'PASS', detail:'V12 game control and state assertion'});
      } catch (error) {
        results.push({name, status:'FAIL', detail:error.message});
      }
    };
    check('Local personnel portal', () => {
      portal12();
      return panel.querySelector('img').getAttribute('src') === 'crossed-keys.svg' && !panel.querySelector('input[type=password]');
    });
    check('Enlisted and officer insignia', () => {
      ranks12();
      return panel.querySelectorAll('.rank-gallery svg').length === 19;
    });
    check('Aviation worksheet validates answers and preserves campaign IDs', () => {
      mission12(7,0);
      const [doc, item, quantity] = panel.querySelectorAll('form input');
      const disposition = panel.querySelector('form select');
      doc.value = 'TRN-071';
      item.value = 'Starter control relay';
      quantity.value = 1;
      disposition.value = 'Route requisition to material control';
      const submit = panel.querySelector('button[type=submit]');
      submit.click();
      if (JSON.parse(localStorage.getItem(campaignKey)).includes('7:0')) return false;
      quantity.value = 2;
      submit.click();
      const xp = st.xp;
      submit.click();
      const completed = JSON.parse(localStorage.getItem(campaignKey));
      return completed.includes('0:0') && completed.includes('7:0') && st.xp === xp;
    });
    check('E-5 and E-6 review use independent saved results', () => {
      localStorage.setItem(examKey12('E5'), JSON.stringify({score:0,total:1,answers:[{ok:false,v:all[0]}]}));
      review12('E5');
      const missed = panel.textContent.includes(all[0].a[0]);
      review12('E6');
      return missed && !panel.textContent.includes(all[0].a[0]) && panel.textContent.includes('1 / 1 correct');
    });
    return results;
  };
}

})();
