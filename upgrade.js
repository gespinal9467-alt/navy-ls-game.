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
function runExam(cards,seconds,fullExam=false){const grade=activeExamGrade;let i=0,answers=[],deadline=Date.now()+cards.length*seconds*1000;function finish(){clearInterval(examTimer);let p=open('Exam results');let correct=answers.filter(a=>a.ok).length;el('h3',`${correct}/${cards.length} • ${Math.round(correct/cards.length*100)}%`,p);el('p',`${answers.length} answered; ${cards.length-answers.length} unanswered`,p);const result={score:correct,total:cards.length,answers};localStorage.setItem(examKey12(grade),JSON.stringify(result));if(fullExam){const full={...result,unanswered:cards.slice(answers.length)};return saveFullExam121(grade,full)}answers.forEach(a=>{el('p',a.v.a[0],p);el('small',(a.ok?'Correct: ':'Incorrect; correct answer: ')+a.v.a[1]+' • '+a.v.a[2]+' • '+a.v.pub+' • PDF page '+a.v.a[3],p)});btn(p,'New exam',advancementMenu)}function next(){clearInterval(examTimer);if(i>=cards.length)return finish();let p=open('Practice exam '+(i+1)+' / '+cards.length),v=cards[i];let clock=el('p','',p);if(seconds){let tick=()=>{if(panel.hidden||!clock.isConnected){clearInterval(examTimer);return}let left=Math.ceil((deadline-Date.now())/1000);if(left<=0)return finish();clock.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' remaining'};examTimer=setInterval(tick,500);tick()}el('p',v.a[0],p);optionsFor(v).forEach((t,index)=>btn(p,String.fromCharCode(65+index)+'. '+t,()=>{answers.push({v,ok:norm(t)===norm(v.a[1])});i++;next()}));btn(p,'End exam',finish)}next()}
refresh();$('setup').hidden=true;
const extraStyle=el('style','',document.head);extraStyle.textContent=`.training74{background:#e8edf2;color:#172331;padding:12px;border:2px solid #8b9baa;border-radius:5px}.training74 button{background:#d8e1eb;color:#172331;border:1px solid #8395a7;border-radius:3px}.training74 input,.training74 select{background:white;color:#172331;border:1px solid #8799aa}.training74 table{width:100%;border-collapse:collapse;font-size:13px}.training74 td,.training74 th{border:1px solid #9aa8b5;padding:7px;text-align:left}.training74 img{max-width:100%}.mission74{border:1px solid #c9a45e;border-radius:12px;padding:14px;margin:12px 0}.mission74 img{width:100%;max-height:180px;object-fit:cover;border-radius:8px}`;
let journal=[];try{journal=JSON.parse(localStorage.getItem('ls74-journal')||'[]')}catch{};let records=[{id:'TRN-001',item:'Office filter',status:'Pending review'},{id:'TRN-002',item:'Training gasket',status:'Received'}];try{records=JSON.parse(localStorage.getItem('ls74-records')||'null')||records}catch{};let imported=[];let taskReturn=null;function reward(n,label){st.xp+=n;save();stats();journal.push({label,date:new Date().toISOString()});localStorage.setItem('ls74-journal',JSON.stringify(journal));announceCareerMilestone(label)}function download74(name,data){let a=document.createElement('a');let u=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000)}
function terminal(title,logo){let p=open(title),w=el('div','',p);w.className='training74';if(logo){let im=el('img','',w);im.src='ooma-logo.jpg';im.width=70}el('h3',title+' | TRAINING ONLY',w);el('small','Fictional workstation • not official software',w);return w}
function table74(w,rows){let t=el('table','',w);let h=el('tr','',t);['Record','Material','Status'].forEach(x=>el('th',x,h));rows.forEach(r=>{let tr=el('tr','',t);[r.id,r.item,r.status].forEach(x=>el('td',x,tr))})}
function ooma74(){let w=terminal('NALCOMIS OOMA',true);el('p','Material Control Register — practice reviewing fictional records.',w);table74(w,records);let sel=el('select','',w);records.forEach((r,i)=>sel.add(new Option(r.id+' • '+r.item,i)));let status=el('select','',w);['Pending review','Reviewed','Received'].forEach(x=>status.add(new Option(x,x)));btn(w,'Save simulated status',()=>{records[+sel.value].status=status.value;localStorage.setItem('ls74-records',JSON.stringify(records));ooma74()});btn(w,'Export training file',()=>download74('ooma-training.json',{type:'LS74-FICTIONAL',records}));btn(w,'Transfer to AMSRR training',()=>{imported=structuredClone(records);amsrr74()});el('p','Reference: NAMP 13.1.4.2(d). Actual permissions and screens vary.',w);if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
function amsrr74(){let w=terminal('AMSRR',false);el('p','Aviation Management Supply and Readiness Reporting — fictional reconciliation exercise.',w);let input=el('input','',w);input.type='file';input.accept='.json';let msg=el('p','',w);input.onchange=async()=>{try{let v=JSON.parse(await input.files[0].text());if(v.type!=='LS74-FICTIONAL'||!Array.isArray(v.records)||v.records.length>100||!v.records.every(r=>typeof r.id==='string'&&/^TRN-\d+$/.test(r.id)&&typeof r.item==='string'&&['Pending review','Reviewed','Received'].includes(r.status))||new Set(v.records.map(r=>r.id)).size!==v.records.length)throw Error('Invalid or duplicate training records');imported=v.records;amsrr74()}catch(e){msg.textContent=e.message}};table74(w,imported);btn(w,'Review simulated report',()=>{msg.textContent=imported.length?`${imported.length} fictional records reviewed. ${imported.filter(r=>r.status==='Pending review').length} need review. No official report submitted.`:'Import a simulator file first.'});btn(w,'Back to OOMA',ooma74);el('small','NAMP 5.1.3.4; official import format not verified. Maintenance Control owns AMCR status.',w);if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
function forms74(){let w=terminal('Forms & Documentation',false);el('p','DD 1348-1A — intership transfer practice. P-485 Vol I §5008, Figure 5-3.',w);let img=el('img','',w);img.src='form-reference.png';img.alt='Publication example of DD 1348-1A';el('p','Training scenario: 12 boxes of office supplies, $8.50 each. Complete selected fields below. This is a partial practice layout, not an official fillable form.',w);let fields=[['RP 23–24 • Unit of issue','BX'],['RP 25–29 • Quantity','12'],['RP 74–80 • Unit price','8.50'],['Block 1 • Total price','102'],['Block 17 • Nomenclature','Office supplies']];let inputs=fields.map(([label])=>{el('label',label,w);return el('input','',w)});let msg=el('p','',w);btn(w,'Grade document',()=>{let n=0;fields.forEach(([l,a],i)=>{let v=inputs[i].value.trim();let ok=/^\d/.test(a)?v!==''&&Number(v)===Number(a):v.toLowerCase()===a.toLowerCase();inputs[i].style.borderColor=ok?'green':'red';if(ok)n++});msg.textContent=n+'/'+fields.length+' correct. Expected: '+fields.map(x=>x[1]).join(' • ')});if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
const missions74=[['Reporting for duty','LSC Morgan','Supply office',3,'Your sponsor introduces the supply team. A material transfer is waiting for review. Before touching the records, you must understand who owns the documentation and what the material is.','Review the training document and calculate its total price.','Which entry belongs in block 1 of DD 1348-1A?',['Total price','Unit of issue','Item nomenclature','Ship to'],'P-485 Vol I §5008, pp. 5-7–5-8',forms74],['The storeroom discrepancy','LS2 Rivera','Storeroom',7,'The offload document lists a retain quantity greater than the actual count. Your mentor asks you to stop and investigate before staging any material.','Determine whether an offload should proceed.','What should happen when total stock is less than the retain quantity?',['No offload; document actual quantity for adjustment','Offload everything','Ignore the difference','Increase the recorded count'],'P-485 Vol I §5109.4, p. 5-54',null],['Aviation material control','LS1 Taylor','Material Control',2,'You are assigned to a fictional aviation training desk. A material record is awaiting review. Your mentor explains that OOMA supports material control and communicates with OIMA.','Inspect the fictional register and review its status.','Which OOMA subsystem maintains the Material Control Register?',['Material Control','Flight','Personnel','Technical Publications'],'NAMP §13.1.4.2(d), p. 13-7',ooma74],['Reporting and reconciliation','LSC Morgan','Training office',6,'Your supervisor asks you to compare a fictional export against the reporting workspace. This is a training-only data transfer, not a real readiness report.','Transfer the sample records and check for discrepancies.','Who is responsible for AMCR status in AMSRR?',['Maintenance Control','Flight crew','Any supply trainee','The training simulator'],'NAMP §5.1.3.4, p. 5-4',amsrr74]];
function story74(){taskReturn=null;let i=journal.filter(x=>x.label.startsWith('Mission:')).length;let m=missions74[i%missions74.length],p=open('Career RPG • '+profile.station);storyCrest(p);storyLegalCard(p,['statements','Keep what you saw separate from what you were told when briefing your relief.']);let b=el('div','',p);b.className='mission74';let im=el('img','',b);im.src=`tile-${m[3]}.jpg`;el('small',`WATCH ${i+1} • 0730 • ${m[2]}`,b);el('h2',m[0],b);el('p',`${m[1]}: ${profile.name}, welcome to your ${profile.station.toLowerCase()} training assignment.`,b);el('p',m[4],b);el('h3','Mission objectives',b);el('p',m[5],b);el('small',m[8],b);function decision(){let q=open('Supervisor evaluation');storyCrest(q);el('p',m[6],q);let bs=shuffle(m[7].slice()).map(a=>btn(q,a,()=>{bs.forEach(x=>x.disabled=true);let ok=a===m[7][0];el('p',ok?'Correct. Your supervisor approves your training decision. +100 XP':'Review: '+m[7][0],q);el('p',m[8],q);if(ok)reward(100,'Mission: '+m[0]);btn(q,ok?'Next watch':'Retry assignment',story74)}))}if(m[9])btn(b,'Open practical assignment',()=>{taskReturn=decision;m[9]()});else btn(b,'Continue to decision',decision);btn(p,'Career journal',()=>{let j=open('Career journal');storyCrest(j);journal.forEach(x=>el('p',x.label+' • '+x.date.slice(0,10),j));btn(j,'Return to career',story74)})}
let books={};let dbPromise;function localDB(){return dbPromise||(dbPromise=new Promise((resolve,reject)=>{let r=indexedDB.open('ls74-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('books');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)}))}async function getLocal(name){let db=await localDB();return new Promise((resolve,reject)=>{let r=db.transaction('books').objectStore('books').get(name);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}async function putLocal(pack){let db=await localDB();return new Promise((resolve,reject)=>{let t=db.transaction('books','readwrite');t.objectStore('books').put(pack,pack.name);t.oncomplete=resolve;t.onerror=()=>reject(t.error)})}
let audioToken=0;function audio74(){let p=open('Audio Learning & Publication Reader');let pub=el('select','',p);PUBS.forEach((v,i)=>pub.add(new Option(v.name,i)));let chapter=el('select','',p),page=el('select','',p),rate=el('select','',p);[.7,.85,1,1.15,1.3].forEach(v=>rate.add(new Option(v+'×',v)));rate.value='1';let voice=el('select','',p);function voices(){voice.replaceChildren(new Option('Device default',''));(window.speechSynthesis?.getVoices()||[]).forEach(v=>voice.add(new Option(v.name+(v.localService?' (local)':''),v.name)))}voices();let status=el('p','',p),reading=el('div','',p);reading.style.whiteSpace='pre-wrap';let pages=[],chunks=[],chunk=0;function stop(){audioToken++;window.speechSynthesis?.cancel()}function show(){stop();reading.textContent=pages[+page.value]?.text||'No extractable text on this page.';localStorage.setItem('ls74-reading',JSON.stringify({p:pub.value,c:chapter.value,page:page.value}))}async function load(){stop();let i=+pub.value,c=+chapter.value,sec=PUBS[i].sections[c];status.textContent='Loading…';let pack=books[i];try{if(!pack){if([0,1,2,4,9,10,11].includes(i))pack=await fetch(`book-${i}.json`).then(r=>r.json());else pack=await getLocal(PUBS[i].name);if(pack)books[i]=pack}}catch{}if(+pub.value!==i||+chapter.value!==c||!p.isConnected)return;pages=pack?pack.pages.filter(x=>c<0||x.page>=sec.start&&x.page<=sec.end):c<0?PUBS[i].sections.flatMap(s=>s.pages||[]):sec.pages||[];if(!pages.length){pages=(c<0?PUBS[i].sections:[sec]).flatMap(s=>s.cards.map(a=>({page:a[3],text:'Study question: '+a[0]+'\nAnswer: '+a[1]+'\n'+a[2]})));status.textContent='Study-card narration only. Import the local text pack for full pages.'}else status.textContent='Extracted PDF text • diagrams and scanned pages may be missing.';page.replaceChildren(...pages.map((x,i)=>new Option('PDF page '+x.page,i)));show()}function fill(){chapter.replaceChildren(new Option('Entire publication','-1'));PUBS[+pub.value].sections.forEach((s,i)=>chapter.add(new Option(s.title,i)));load()}pub.onchange=fill;chapter.onchange=load;page.onchange=show;function play(){stop();if(!window.speechSynthesis)return;let token=audioToken;function nextPage(){if(token!==audioToken||panel.hidden||!reading.isConnected)return;let text=pages[+page.value]?.text||'';reading.textContent=text;localStorage.setItem('ls74-reading',JSON.stringify({p:pub.value,c:chapter.value,page:page.value}));chunks=text.match(/[^.!?\n]+[.!?\n]*/g)||[];chunk=0;function next(){if(token!==audioToken||panel.hidden||!reading.isConnected)return;if(chunk>=chunks.length){if(+page.value+1<pages.length){page.value=+page.value+1;nextPage()}return}let u=new SpeechSynthesisUtterance(chunks[chunk++]);u.rate=+rate.value;let v=speechSynthesis.getVoices().find(v=>v.name===voice.value);if(v)u.voice=v;u.onend=next;u.onerror=()=>{status.textContent='Speech interrupted. Try a device voice.'};speechSynthesis.speak(u)}next()}nextPage()}btn(p,'Play continuously',play);btn(p,'Pause',()=>window.speechSynthesis?.pause());btn(p,'Resume',()=>window.speechSynthesis?.resume());btn(p,'Stop',stop);btn(p,'Next page',()=>{if(+page.value+1<pages.length){page.value=+page.value+1;show()}});btn(p,'Resume saved page',async()=>{let r=JSON.parse(localStorage.getItem('ls74-reading')||'null');if(!r)return;pub.value=r.p;chapter.replaceChildren(new Option('Entire publication','-1'));PUBS[+pub.value].sections.forEach((s,i)=>chapter.add(new Option(s.title,i)));chapter.value=r.c;await load();page.value=r.page;show()});el('label','Import local audio pack (keep off public GitHub)',p);let file=el('input','',p);file.type='file';file.accept='.json';file.onchange=async()=>{try{let a=JSON.parse(await file.files[0].text());if(!Array.isArray(a)||!a.every(v=>typeof v.name==='string'&&Array.isArray(v.pages)&&v.pages.every(x=>Number.isInteger(x.page)&&typeof x.text==='string')))throw Error('Invalid audio pack');for(let v of a)await putLocal(v);books={};await load()}catch(e){status.textContent=e.message}};fill()}
// Retain the original tiles and routes; replace only expanded modes.
let tiles=[...grid.children];tiles[0].onclick=story74;tiles[3].onclick=story74;tiles[8].onclick=audio74;for(let [name,sub,fn,art] of [['Forms training','Practice document fields',forms74,'tile-4.jpg'],['OOMA training','Material Control workstation',ooma74,'ooma-logo.jpg'],['AMSRR training','Import & reconcile',amsrr74,'tile-6.jpg']]){let b=btn(grid,'',()=>{taskReturn=null;fn()});el('strong',name,b);el('small',sub,b);b.style.setProperty('--tile',`url(${art})`)}let oldOpen=open;open=function(t){audioToken++;window.speechSynthesis?.cancel();return oldOpen(t)};let oldClose=close;close=function(){audioToken++;window.speechSynthesis?.cancel();taskReturn=null;oldClose()};nav.children[0].onclick=close;

// V8: persistent fictional workstation and bibliography-scoped study.
const bib8=[['COMNAVAIRFORINST 4440.2E',/4440\.2E/,['Chapter 1','Chapter 2','Chapter 4','Chapter 5','Chapter 6','Chapter 8','Chapter 10','Chapter 12','Appendix Q']],['NAMP 4790.2E',/4790\.2E/,['Chapter 5','Chapter 6']],['Surface Forces 4400.1C',/4400\.1C/,['Chapter 1','Chapter 5','Chapter 6','Chapter 7']],['NAVEDTRA 15004E',/15004E/,['Full reference']],['P-485 Volume I (BIB Rev 8; installed Rev 9)',/P-485 Vol I • Rev 9/,Array.from({length:9},(_,i)=>'Chapter '+(i+1))],['P-485 Volume II (BIB Rev 8; installed Rev 9)',/P-485 Vol II • Rev 9/,[1,2,4,5,7,8,9,18,30].map(i=>'Appendix '+i).concat('Glossary')],['NAVSUP P-488',/P-488/,['Cover']],['NAVSUPINST 4200.99D',/4200\.99D/,['Full reference']],['OPNAVINST 5100.19F',/5100\.19F/,['Chapter C11']]];
const topics8=[['Financial Management','Appropriations','Financial Resource Management','OPTAR Records, Logs & Files'],['Inventory Management','Inventory Procedures','Material Expenditures','Stock Record Management'],['Material Management','Material Handling & Shipment','Material Receipt Procedures','Material Stowage'],['Material Procurement','Configuration Management','Material Identification','Material Procurement Procedures','Requisition File Maintenance'],['Supply Organization, Admin & Reports','Navy Supply System','Supply Administration','Supply Correspondence & Publications']];
function select8(p,values){let s=el('select','',p);values.forEach((v,i)=>s.add(new Option(v,i)));return s}
function exam8(){let p=open('March 2027 • LS2 Advancement');el('p','October 2026 BIB • select a reference or occupational focus. Existing question bank is not independently validated.',p);let topic=select8(p,['All topics',...topics8.flatMap(g=>g.slice(1))]);let b=select8(p,bib8.map(x=>x[0])),s=el('select','',p),msg=el('p','',p);function fill(){s.replaceChildren(...bib8[+b.value][2].map((x,i)=>new Option(x,i)));msg.textContent=PUBS.some(x=>bib8[+b.value][1].test(x.name))?'Text/card pack available; section boundaries inherited.':'Reference pack missing; import authorized material in Study mode.'}b.onchange=fill;fill();function pool(){let entry=bib8[+b.value],i=PUBS.findIndex(x=>entry[1].test(x.name)),section=entry[2][+s.value];return all.filter(x=>x.p===i&&(section==='Full reference'||PUBS[i].sections[x.c].title.match(new RegExp('^'+section+'(?:\\s|$)'))))}btn(p,'175-question mixed exam • 3 hours',()=>{let cards=buildLS2FullExam121();if(!cards.length){msg.textContent='The full exam requires more questions in the five LS2 topics.';return}runExam(cards,10800/cards.length,true)});btn(p,'Previous exam review',()=>{let r=JSON.parse(localStorage.getItem('ls10-exam')||'null');let q=open('Previous exam review');if(!r)return el('p','No completed exam yet.',q);el('h3',r.score+' / '+r.total,q);r.answers.forEach(a=>{el('p',(a.ok?'Correct: ':'Incorrect: ')+a.v.a[0],q);el('small',a.v.a[1]+' • '+a.v.a[2]+' • '+a.v.pub+' • PDF page '+a.v.a[3],q)})});btn(p,'Practice selected section',()=>{let cards=pool();if(+topic.value){let words=topic.options[topic.selectedIndex].text.toLowerCase().split(/[^a-z]+/).filter(x=>x.length>4);cards=cards.filter(x=>words.some(w=>x.a.slice(0,3).join(' ').toLowerCase().includes(w)))}if(!cards.length)return msg.textContent='No matching cards. Try another section or all topics. Topic matching is keyword-based, not verified.';runExam(shuffle(cards.slice()).slice(0,25),90)});btn(p,'Read / listen to publication text',()=>{audio74();let i=PUBS.findIndex(x=>bib8[+b.value][1].test(x.name));if(i>=0){let selects=panel.querySelectorAll('select');selects[0].value=i;selects[0].onchange();let section=bib8[+b.value][2][+s.value];let j=PUBS[i].sections.findIndex(x=>x.title.match(new RegExp('^'+section+'(?:\\s|$)')));selects[1].value=j;selects[1].onchange()}});btn(p,'Original PDF library',pdf8);topics8.forEach(g=>{el('h3',g[0],p);el('p',g.slice(1).join(' • '),p)})}
function pdf8(){let p=open('Original publication PDFs • local library'),b=select8(p,bib8.map(x=>x[0])),f=el('input','',p);f.type='file';f.accept='application/pdf,.pdf';let msg=el('p','Import only authorized PDFs. Stored on this device, not uploaded.',p);f.onchange=async()=>{try{let file=f.files[0];if(!file||!file.name.toLowerCase().endsWith('.pdf'))throw Error('Choose a PDF');await putLocal({name:'v8pdf-'+b.value,file});msg.textContent='Saved locally: '+file.name}catch(e){msg.textContent=e.message}};btn(p,'Download bundled PDF for offline use',async()=>{let path={0:'4440.2E.pdf',2:'4400.1C.pdf'}[b.value];if(!path)return msg.textContent='No bundled PDF for this reference.';try{let r=await fetch(path);if(!r.ok)throw Error('Download failed');let file=await r.blob();await putLocal({name:'v8pdf-'+b.value,file});let a=el('a','Save PDF to Files',p);a.href=URL.createObjectURL(file);a.download=path;msg.textContent='Saved in local library. Tap link to save a separate copy.'}catch(e){msg.textContent=e.message}});btn(p,'Open saved PDF',async()=>{let x=await getLocal('v8pdf-'+b.value);let bundled={0:'4440.2E.pdf',2:'4400.1C.pdf'}[b.value];if(!x&&!bundled)return msg.textContent='No PDF imported for this reference.';let u=x?URL.createObjectURL(x.file):bundled,a=el('a','Open original PDF in browser',p);a.href=u;a.target='_blank';a.rel='noopener';let frame=el('iframe','',p);frame.src=u;frame.style.cssText='width:100%;height:70vh;background:white';msg.textContent='If inline viewing is limited on iPhone, use the browser link.'})}
let ws8;try{ws8=JSON.parse(localStorage.getItem('ls8-work')||'null')}catch{};ws8 ||= {rows:records.map((r,i)=>({...r,niin:'TRAIN-'+(i+1),qty:1,priority:'Routine',notes:'',due:'',report:'',form:{}})),log:[],day:1};function persist8(){localStorage.setItem('ls8-work',JSON.stringify(ws8))}function log8(t){ws8.log.unshift({time:new Date().toISOString(),text:t});persist8()}
function workstation8(tab='OOMA',id){let p=open('Virtual Supply Workstation'),w=el('div','',p);w.className='training74';el('small','TRAINING ONLY • fictional data and workflows • Watch '+ws8.day,w);let nav8=el('div','',w);['OOMA','AMSRR','Forms','History'].forEach(t=>btn(nav8,t,()=>workstation8(t,id)));btn(nav8,'Publication library',pdf8);if(tab==='Forms')btn(w,'Practice forms from publications',publicationForms121);if(tab==='History'){ws8.log.forEach(x=>el('p',x.time+' • '+x.text,w));return}let rows=ws8.rows.filter(r=>tab!=='AMSRR'||r.inReport);let search=el('input','',w);search.placeholder='Search document / material / NIIN';let list=el('div','',w);function draw(){list.replaceChildren();rows.filter(r=>[r.id,r.item,r.niin].join(' ').toLowerCase().includes(search.value.toLowerCase())).forEach(r=>btn(list,`${r.id} | ${r.item} | ${r.status}`,()=>workstation8(tab,r.id)))}search.oninput=draw;draw();if(tab==='OOMA'){btn(w,'New training requirement',()=>{let r={id:'TRN-'+String(Date.now()),item:'Training material',niin:'TRAIN',qty:1,priority:'Routine',status:'Pending review',notes:'',due:'',form:{}};ws8.rows.push(r);log8('Created '+r.id);workstation8(tab,r.id)});btn(w,'Transfer register to AMSRR',()=>{ws8.rows.forEach(r=>r.inReport=true);log8('Transferred register to AMSRR');workstation8('AMSRR',id)});btn(w,'Export training JSON',()=>download74('ooma-v8-training.json',{type:'LS8-FICTIONAL',records:ws8.rows}))}if(tab==='AMSRR'){let f=el('input','',w);f.type='file';f.accept='.json';f.onchange=async()=>{try{let v=JSON.parse(await f.files[0].text());if(v.type!=='LS8-FICTIONAL'||!Array.isArray(v.records)||v.records.length>500||!v.records.every(r=>typeof r.id==='string'&&/^TRN-\d+$/.test(r.id)&&typeof r.item==='string'))throw Error('Invalid training file');v.records.forEach(r=>{let old=ws8.rows.find(x=>x.id===r.id);if(old)old.inReport=true;else ws8.rows.push({...r,inReport:true})});log8('Imported report');workstation8(tab)}catch(e){alert(e.message)}};btn(w,'Export report',()=>download74('amsrr-v8-training.json',{type:'LS8-FICTIONAL',records:rows}));btn(w,'Advance watch',()=>{ws8.day++;log8('Watch advanced; outstanding records retained');workstation8(tab)})}let r=rows.find(x=>x.id===id)||(tab==='Forms'?rows[0]:undefined);if(!r){if(tab==='Forms'){el('p','Create a training requirement in OOMA to start a form.',w);btn(w,'Open OOMA',()=>workstation8('OOMA'))}return}el('h3',r.id,w);function field8(label,key,type='text',obj=r){el('label',label,w);let x=el('input','',w);x.type=type;x.value=obj[key]??'';x.oninput=()=>{obj[key]=x.value;persist8()};return x}if(tab==='Forms'){renderTrainingForm(w,r)}else{field8('Material','item');field8('Training NIIN','niin');field8('Quantity','qty','number');field8('Priority (training)','priority');field8('Estimated delivery','due','date');field8('Follow-up notes','notes');let status=select8(w,['Pending review','Reviewed','Ordered','Shipped','Received','Reconciled']);let k=['Pending review','Reviewed','Ordered','Shipped','Received','Reconciled'].indexOf(r.status);status.selectedIndex=Math.max(0,k);status.onchange=()=>{r.status=status.options[status.selectedIndex].text;log8(id+' status: '+r.status)};btn(w,'Save record / audit entry',()=>{log8('Updated '+id);alert('Saved locally')});btn(w,'Open associated form',()=>workstation8('Forms',id))}if(taskReturn)btn(w,'Return to mission debrief',()=>{let f=taskReturn;taskReturn=null;f()})}
const oldWork8=workstation8;

function renderTrainingForm(panel, record) {
  const draft = record.form ||= {};
  el('h4', 'DD 1348-1A practice form', panel);
  el('p', 'Select another requirement above to edit its form.', panel);
  const reference = el('details', '', panel);
  el('summary', 'Show publication example', reference);
  const image = el('img', '', reference);
  image.src = 'form-reference.png';
  image.alt = 'Publication example of DD 1348-1A';
  image.style.width = '100%';

  const fields = [
    ['Document number', 'doc'], ['Unit of issue', 'unit'], ['Quantity', 'qty'],
    ['Unit price', 'price'], ['Total price', 'total'], ['Nomenclature', 'name']
  ];
  const inputs = new Map();
  const feedback = el('p', '', panel);
  feedback.setAttribute('role', 'status');
  const setFeedback = message => { feedback.textContent = message; };

  for (const [caption, key] of fields) {
    const label = el('label', caption, panel);
    const input = el('input', '', label);
    input.value = draft[key] ?? '';
    if (['qty', 'price', 'total'].includes(key)) input.inputMode = key === 'qty' ? 'numeric' : 'decimal';
    input.oninput = () => {
      draft[key] = input.value;
      record.formSaved = false;
      persist8();
      setFeedback('Draft updated.');
    };
    inputs.set(key, input);
  }
  btn(panel, 'Populate from requirement', () => {
    for (const [key, value] of Object.entries({doc:record.id, qty:record.qty, name:record.item})) {
      inputs.get(key).value = draft[key] = String(value ?? '');
    }
    record.formSaved = false;
    persist8();
    setFeedback('Requirement details copied. Enter the unit and prices to finish.');
  });
  btn(panel, 'Validate and save training document', () => {
    if (fields.some(([, key]) => !String(draft[key] ?? '').trim())) {
      setFeedback('Complete all six fields before saving.');
      return;
    }
    const quantity = Number(draft.qty);
    const price = Number(draft.price);
    const total = Number(draft.total);
    if (!Number.isSafeInteger(quantity) || quantity <= 0 ||
        ![price, total].every(value => Number.isFinite(value) && value >= 0)) {
      setFeedback('Enter a positive whole quantity and valid nonnegative prices.');
      return;
    }
    const expected = Math.round(quantity * price * 100);
    if (!Number.isSafeInteger(expected) || expected !== Math.round(total * 100)) {
      setFeedback('Total price must match quantity × unit price.');
      return;
    }
    record.formSaved = true;
    log8('Saved training form ' + record.id);
    setFeedback('Training document saved.');
  });
  btn(panel, 'Export draft', () => download74(record.id + '-form.json', draft));
  setFeedback(record.formSaved ? 'Training document saved.' : '');
}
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
function exam6(){let p=open('LS1 • E-6 advancement');el('p','Study by reference. Starter bank; bibliography coverage and generated cards are not independently verified.',p);let refs=[...bib8,['DON SAP Guide',/DON SAP/,['Full reference']],['NAVSUPWSSINST 4441.15L',/4441\.15L/,['Full reference']]];let b=select8(p,['All available LS references',...refs.map(x=>x[0])]);let c=el('select','',p);function fill(){c.replaceChildren(new Option('All available sections','-1'));let r=refs[+b.value-1];if(r){let i=PUBS.findIndex(x=>r[1].test(x.name));if(i>=0)PUBS[i].sections.forEach((v,j)=>c.add(new Option(v.title,j)))}}b.onchange=fill;fill();let msg=el('p','',p);function pool6(){let r=refs[+b.value-1];return all.filter(x=>(r?r[1].test(PUBS[x.p].name):refs.some(y=>y[1].test(PUBS[x.p].name)))&&(+c.value<0||x.c===+c.value))}function launch(n,t){let cards=shuffle(pool6().slice()).slice(0,n);if(!cards.length)return msg.textContent='No cards available for this selection.';runExam(cards,t/cards.length,n===175)}btn(p,'Mixed practice • up to 175 questions • 3 hours',()=>launch(175,10800));btn(p,'Selected reference practice • up to 25 questions',()=>launch(25,2250));btn(p,'Previous E-6 exam review',()=>{let r=JSON.parse(localStorage.getItem('ls10-exam-E6')||'null'),q=open('E-6 exam review');if(!r)return el('p','No completed E-6 exam yet.',q);el('h3',r.score+' / '+r.total,q);r.answers.forEach(a=>{el('p',(a.ok?'Correct: ':'Incorrect: ')+a.v.a[0],q);el('small',a.v.a[1]+' • '+a.v.pub+' • source page '+a.v.a[3],q)})});for(let [name,path] of [['LS / LSS course · original PDF','15004C.pdf']]){let a=el('a',name,p);a.href=path;a.download=path;el('p','',p)}btn(p,'Read / listen to publications',audio74);}

// V11 career and reference expansion
const e6refs=[['SOM',/4440\.2E/, 'Chapter 2,3,8,11; Appendix D'],['NAMP',/4790\.2E/,'Chapter 3,5,6,16'],['Surface supply',/4400\.1C/,'Chapter 5,7,8; Appendix D,H'],['DON SAP',/DON SAP/,'Full reference'],['LS NAVEDTRA',/15004E/,'Full reference'],['P-485 II',/P-485 Vol II/,'Appendix 1,2,4,7,8,9,10,11,18,30; Glossary'],['P-485 I (BIB Rev 8; available Rev 9)',/P-485 Vol I.*Rev 9/,'Chapter 1,2,3,4,5,6,7,8,9'],['P-488',/P-488/,'Chapter 1,2,5; Appendix A'],['GPC',/4200\.99D/,'Full reference'],['AVCAL',/4441\.15L/,'Full reference'],['Safety',/5100\.19F/,'Chapter B3']];
const topics11={'Financial Management':['Appropriations','Financial Resource Management','OPTAR Records, Logs & Files'],'Inventory Management':['Inventory Procedures','Material Expenditures','Stock Record Management'],'Material Management':['Material Handling & Shipment','Material Receipt Procedures','Material Stowage'],'Material Procurement':['Configuration Management','Material Identification','Material Procurement Procedures','Requisition File Maintenance'],'Supply Organization, Admin & Reports':['Navy Supply System','Supply Administration','Supply Correspondence & Publications']};
function allowed11(r,t){return r[2]==='Full reference'||r[2].split('; ').some(g=>{let [kind,nums]=g.split(' ');return kind==='Glossary'?/^Glossary/i.test(t):nums.split(',').some(n=>new RegExp('^'+kind+' '+n+'(?:\\s|$)','i').test(t))})}
const oldE6=exam6;exam6=function(){let p=open('March 2027 • LS1 (E-6)');el('p','October 2026 bibliography. Practice only; topic matching is approximate, not official exam weighting.',p);let topic=select8(p,['All topics',...Object.entries(topics11).flatMap(([k,v])=>v.map(x=>k+' — '+x))]);let b=select8(p,['All bibliography references',...e6refs.map(r=>r[0])]),s=el('select','',p),msg=el('p','',p);function fill(){s.replaceChildren(new Option('All listed available sections','-1'));let r=e6refs[+b.value-1];if(r){let i=PUBS.findIndex(x=>r[1].test(x.name));if(i>=0)PUBS[i].sections.forEach((x,j)=>{if(allowed11(r,x.title))s.add(new Option(x.title,j))});msg.textContent=r[2]+(s.options.length===1?' • No matching sections in current pack':'')}}b.onchange=fill;fill();function pool(){let r=e6refs[+b.value-1];return all.filter(x=>{let pub=PUBS[x.p];return (r?[r]:e6refs).some(y=>y[1].test(pub.name)&&allowed11(y,pub.sections[x.c].title))&&(+s.value<0||x.c===+s.value)})}function launch(n,t,focus){let a=pool();if(focus&&+topic.value){let words=topic.options[topic.selectedIndex].text.split(' — ').pop().toLowerCase().match(/[a-z]{4,}/g)||[];a=a.filter(x=>words.some(w=>x.a.slice(0,3).join(' ').toLowerCase().includes(w)))}a=shuffle(a.slice()).slice(0,n);if(!a.length)return msg.textContent='No matching cards available.';runExam(a,t/a.length)}btn(p,'Mixed bibliography practice • up to 175 • 3 hours',()=>{b.value='0';fill();launch(175,10800,false)});btn(p,'Practice selected topic / reference',()=>launch(25,2250,true));btn(p,'Review previous E-6 exam',oldE6);el('h3','Bibliography coverage',p);e6refs.forEach(r=>el('p',r[0]+' — '+r[2],p));};
function ranks11(){let p=open('Rank recognition • enlisted and officers');let names=['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM','ENS','LTJG','LT','LCDR','CDR','CAPT','RDML','RADM','VADM','ADM'];let marks=['None','2 stripes','3 stripes','Eagle / 1 chevron','Eagle / 2 chevrons','Eagle / 3 chevrons','Fouled anchor / USN','Anchor / 1 star','Anchor / 2 stars','Gold bar','Silver bar','2 silver bars','Gold oak leaf','Silver oak leaf','Silver eagle','1 star','2 stars','3 stars','4 stars'];names.forEach((n,i)=>el('p',(i<9?'E-'+(i+1):'O-'+(i-8))+' • '+n+' — '+marks[i],p));el('small','Text recognition guide; not official insignia artwork. Warrant officers not yet included.',p)}
function portal11(){let p=open('Personnel access • local profile');el('img','',p).src='icon-192.png';el('p','Local training identity only. No password or online account is created. Your existing progress remains on this device.',p);let n=el('input','',p);n.value=profile.name;n.placeholder='Sailor name';btn(p,'Continue with local profile',()=>{profile.name=n.value.trim()||'Sailor';saveProfile();close()});btn(p,'Customize profile',creator)}
const chapters11=[['Supply orientation & forms','LS1 Rivera',['DD 1348-1A','Receipt documentation','Inventory count sheet','Discrepancy report']],['Material identification','LS2 Morgan',['Identify material','Verify item records']],['Procurement','LSC Taylor',['Review purchase request','Document market research']],['Receiving & stowage','LS1 Rivera',['Inspect receipt','Verify storage record']],['Inventory','LSC Taylor',['Recount discrepancy','Review stock records']],['Financial management','LT Morgan',['Review funding authorization','Reconcile records']],['Surface supply','LCDR Davis',['Review COSAL','Review expenditure records']],['Aviation supply & forms','LT Rivera',['Material request','Receipt documentation','Cancellation documentation','CANN replacement record']],['Aviation material control','LSC Taylor',['OOMA register','AMSRR reconciliation']],['Leadership & audit','CDR Davis',['Review audit trail','Mentor junior sailor']]];
function career11(){let p=open('Career campaign');let done=JSON.parse(localStorage.getItem('ls11-campaign')||'[]');chapters11.forEach((c,i)=>{let count=c[2].filter((_,j)=>done.includes(i+':'+j)).length;btn(p,`${i+1}. ${c[0]} • ${count}/${c[2].length}`,()=>chapter11(i))});btn(p,'Original continuous watches',story74)}
function chapter11(i){let c=chapters11[i],p=open('Chapter '+(i+1)+' • '+c[0]);storyCrest(p,i);c[2].forEach((m,j)=>btn(p,m,()=>mission11(i,j)));storyLegalCard(p,storyLegalNotes[i]?.[0],true)}
function mission11(i,j){let c=chapters11[i],m=c[2][j],p=open(m);el('h3',c[1]+' • Training mentor',p);el('p',`${profile.name}, your assignment is ${m.toLowerCase()}. Use fictional training records, verify the source documentation and record your review before submitting.`,p);let fields=['Training document reference','Material description','Quantity','Review notes'];let inputs=fields.map(x=>{el('label',x,p);return el('input','',p)});let msg=el('p','',p);btn(p,'Submit training worksheet',()=>{if(inputs.some(x=>!x.value.trim())||!Number.isInteger(+inputs[2].value)||+inputs[2].value<1)return msg.textContent='Complete all fields and enter a positive whole quantity.';let done=JSON.parse(localStorage.getItem('ls11-campaign')||'[]'),k=i+':'+j;if(!done.includes(k)){done.push(k);localStorage.setItem('ls11-campaign',JSON.stringify(done));reward(100,'Campaign: '+m)}msg.textContent='Worksheet recorded. Completion checks only; not an official form or procedural certification.';btn(p,'Next assignment',()=>j+1<c[2].length?mission11(i,j+1):career11())});if(i===0)btn(p,'Open existing DD 1348-1A / forms trainer',forms74);if(i===7||i===8){btn(p,'Open OOMA',ooma74);btn(p,'Open AMSRR',amsrr74)}btn(p,'Consult publications',audio74)}
function library11(){let p=open('Publication downloads');for(let path of ['4400.1C.pdf','15004C.pdf','p488-rev1.pdf','4200.99D.pdf']){let a=el('a',path,p);a.href=path;a.download=path;el('p','',p)}el('p','Share only documents authorized for public release. Downloads are static files, not player uploads.',p);btn(p,'Original library / local PDF import',pdf8);btn(p,'Read and listen',audio74)}
function tile11(name,sub,fn){let b=btn(grid,'',fn);el('strong',name,b);el('small',sub,b)}tile11('Personnel access','Local profile',portal11);tile11('Rank recognition','Enlisted and officer guide',ranks11);tiles[0].onclick=tiles[3].onclick=career11;tiles[9].onclick=nav.children[2].onclick=library11;title.lastChild.textContent=' LS Academy RPG V11';heroText.querySelector('small').textContent='FLEET CAREER SIMULATOR • V11';
if(window.__lsTest)window.__lsRun=async()=>{const results=[];const check=(name,fn)=>{try{if(!fn())throw Error('Assertion failed');results.push({name,status:'PASS',detail:'Game control and state assertion'});}catch(e){results.push({name,status:'FAIL',detail:e.message});}};const click=t=>{let b=[...panel.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||b.textContent)===t);if(!b)throw Error('Missing control: '+t);b.click()};const input=(label,v)=>{let l=[...panel.querySelectorAll('label')].find(x=>x.textContent===label);if(!l||!l.nextElementSibling)throw Error('Missing field: '+label);l.nextElementSibling.value=v};let id;check('OOMA create requisition',()=>{workstation8();click('New requirement');id=ws8.rows.at(-1).id;input('Quantity ordered',3);click('Save details / status');return ws8.rows.at(-1).qty===3});check('OOMA to AMSRR transfer',()=>{click('Transfer OOMA register to AMSRR');return ws8.rows.find(r=>r.id===id).inReport&&panel.textContent.includes(id)});check('Partial receipt',()=>{input('Transaction quantity',1);click('Receive quantity');let r=ws8.rows.find(r=>r.id===id);return r.received===1&&outstanding9(r)===2});check('CANN replacement',()=>{input('Other unit','999');click('CANN IN / track replacement');let r=ws8.rows.at(-1);return r.kind==='CANN IN'&&r.sourceDoc===id&&r.replacementDoc===r.id});check('Cancellation',()=>{workstation8('AMSRR',id);input('Transaction quantity',2);input('Receipt / cancellation reference or reason','Test');click('Cancel quantity');return outstanding9(ws8.rows.find(r=>r.id===id))===0});check('Character creation',()=>{creator();click('Service Details');let n=panel.querySelector('input');n.value='Diagnostic sailor';n.dispatchEvent(new Event('input'));click('Confirm');click('Save sailor');return JSON.parse(localStorage.getItem('ls-v7-profile')).name==='Diagnostic sailor'});check('Career worksheet progression',()=>{mission11(0,0);[...panel.querySelectorAll('input')].forEach((x,i)=>x.value=['TEST','Training filter','2','Reviewed'][i]);click('Submit training worksheet');return JSON.parse(localStorage.getItem('ls11-campaign')).includes('0:0')});for(const grade of ['E5','E6'])check(grade+' exam scoring and save',()=>{activeExamGrade=grade;let v=all[0];runExam([v],0);click(v.a[1]);let r=JSON.parse(localStorage.getItem(grade==='E6'?'ls10-exam-E6':'ls10-exam'));return r.score===1&&r.total===1});check('Publication download controls',()=>{library11();return [...panel.querySelectorAll('a[download]')].length===11});return results;};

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
    return '<svg aria-hidden="true" viewBox="0 0 100 110">' + renderPettyOfficerDevice(index+1) + '</svg>';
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
    storyCrest(panel,i);
    storyLegalCard(panel,storyLegalNotes[i]?.[j]);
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
  storyCrest(p,i);
  storyLegalCard(p,storyLegalNotes[i]?.[j]);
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
  ['15004C.pdf', 'LS and LSS Nonresident Training Course'],
  ['4400.1C.pdf', 'Surface Force Supply Procedures'],
  ['p488-rev1.pdf', 'COSAL Use and Maintenance Manual'],
  ['4200.99D.pdf', 'Government Purchase Card Policy']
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

const examKey12 = grade => grade === 'E5' ? 'ls10-exam' : 'ls10-exam-' + grade;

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
const sailorUniforms = [
  {id:'nwu',name:'NWU Type III',use:'Working',base:'Working uniform'},
  {id:'officer-khaki',name:'Service Khaki',use:'Officer reference',base:'Service uniform',reference:true},
  {id:'officer-white',name:'Service White',use:'Officer reference',base:'Dress uniform',reference:true},
  {id:'officer-blue',name:'Service Dress Blue',use:'Officer reference',base:'Dress uniform',reference:true},
  {id:'dress-blue',name:'Service Dress Blue',use:'Chief · E-7–E-9',minGrade:7,base:'Dress uniform'},
  {id:'dress-white',name:'Service Dress White',use:'Chief · E-7–E-9',minGrade:7,base:'Dress uniform'},
  {id:'service-khaki',name:'Service Khaki (Garrison)',use:'Chief · E-7–E-9',minGrade:7,base:'Service uniform'},
  {id:'working-white',name:'Working White',use:'Historical reference',base:'Service uniform',reference:true},
  {id:'crackerjack',name:'White Sailor Jumper',use:'E-1–E-6 dress',maxGrade:6,base:'Dress uniform'},
  {id:'jumper-blue',name:'Blue Sailor Jumper',use:'E-1–E-6 dress',maxGrade:6,base:'Dress uniform'},
  {id:'service',name:'Navy Service Uniform',use:'Enlisted',base:'Service uniform'},
  {id:'ptu',name:'Physical Training',use:'PTU',base:'Working uniform'}
];

function sailorUniformAllowed(uniform, grade) {
  return !uniform.reference && grade >= (uniform.minGrade ?? 1) && grade <= (uniform.maxGrade ?? 9);
}

function sailorUniformAtGrade(variant, grade) {
  if (variant === 'service-khaki' && grade < 7) return 'service';
  if (variant === 'dress-blue' || variant === 'jumper-blue') return grade >= 7 ? 'dress-blue' : 'jumper-blue';
  if (variant === 'dress-white' || variant === 'crackerjack') return grade >= 7 ? 'dress-white' : 'crackerjack';
  return variant;
}

function initialSailorUniform(profile) {
  return sailorUniforms.find(uniform => uniform.id === profile.uniformVariant && !uniform.reference) ||
    sailorUniforms.find(uniform => uniform.id === ({
      'Working uniform':'nwu', 'Service uniform':'service', 'Dress uniform':'dress-blue'
    }[profile.uniform] || 'nwu'));
}

creator = function () {
  const p = open('Create your sailor');
  p.classList.add('sailor-creator','uniform-creator');
  const original = profile;
  const draft = {
    ...themedSailorAppearance(original),
    gender: original.gender === 'Female' ? 'Female' : 'Male',
    uniformVariant: sailorUniformAtGrade(initialSailorUniform(original).id,
      ['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM'].indexOf(rank()) + 1),
    portraitStyle: themedSailorAppearance(original).portraitStyle || 'Template',
    portraitLight: original.portraitLight || 'Golden hour',
    eyeShape: original.eyeShape || 'Almond',
    lips: original.lips || 'Balanced',
    complexion: original.complexion || 'None'
  };
  const steps = ['Appearance','Service Details','Uniform','Background','Confirm'];
  const grades = ['Seaman Recruit (SR)','Seaman Apprentice (SA)','Seaman (SN)','Petty Officer Third Class (LS3)',
    'Petty Officer Second Class (LS2)','Petty Officer First Class (LS1)','Chief Petty Officer (LSC)',
    'Senior Chief Petty Officer (LSCS)','Master Chief Petty Officer (LSCM)'];
  p.replaceChildren();
  const header = el('header','',p);
  header.className = 'template-banner';
  header.setAttribute('aria-label','LS Academy RPG V12.1 · Logistics Specialist Training');
  const navigation = el('nav','',p);
  navigation.className = 'template-nav';
  navigation.setAttribute('aria-label','Academy navigation');
  for (const [label,action] of [
    ['Home',close],['Career',() => career11()],['Training',() => {close(); training('study');}],
    ['Publications',() => library121()],['Advancement',() => study121()],
    ['OOMA',() => workstation8('OOMA')],['AMSRR',() => workstation8('AMSRR')],['Settings',settings]
  ]) btn(navigation,label,action);
  const frame = el('div','',p);
  frame.className = 'template-frame';
  const stage = el('div','',frame);
  stage.className = 'template-stage';
  const heading = el('div','',stage);
  heading.className = 'template-heading';
  el('h2','Create your sailor',heading);
  el('p','Build a realistic Sailor and start your Logistics Specialist career.',heading);
  const tabs = el('div','',stage);
  tabs.className = 'creator-steps';
  tabs.setAttribute('aria-label','Creator steps');
  const layout = el('div','',stage);
  layout.className = 'creator-layout';
  const left = el('div','',frame);
  left.className = 'template-hero';
  const coverMarks = el('div','',left);
  coverMarks.className = 'template-cover-marks';
  coverMarks.setAttribute('aria-hidden','true');
  for (const sailor of ['male','female']) {
    const patch = el('span','',coverMarks);
    patch.className = 'template-cover-' + sailor;
    const emblem = el('img','',patch);
    emblem.src = 'nwu-ace.svg';
    emblem.alt = '';
  }
  const preview = el('aside','',left);
  preview.className = 'creator-preview';
  el('h3','Character Preview',preview);
  const portrait = el('div','',preview);
  portrait.id = 'avatarPreview';
  const caption = el('div','',preview);
  caption.className = 'template-identity';
  const identity = el('strong','',caption);
  const identityRate = el('small','LS · Logistics Specialist',caption);
  const appearanceName = el('small','',caption);
  const content = el('section','',layout);
  content.className = 'creator-pane';
  const details = el('aside','',layout);
  details.className = 'creator-service';
  el('h3','Select Rank (Starting)',details);
  const serviceFields = el('div','',details);
  serviceFields.className = 'template-service-fields';
  const name = el('input','',el('label','Sailor name',serviceFields));
  name.value = draft.name;
  name.maxLength = 30;
  name.oninput = () => { draft.name = name.value; paint(); };
  const rankControl = el('div','',details);
  rankControl.className = 'creator-rank';
  const rankRow = el('div','',rankControl);
  const previousRank = btn(rankRow,'‹',() => changeRank(-1));
  previousRank.setAttribute('aria-label','Previous rank');
  const rankSummary = el('div','',rankRow);
  rankSummary.className = 'creator-rank-summary';
  const rankDevice = el('div','',rankSummary);
  rankDevice.className = 'creator-rank-device';
  const rankLabel = el('span','',rankSummary);
  rankLabel.setAttribute('aria-live','polite');
  const nextRank = btn(rankRow,'›',() => changeRank(1));
  nextRank.setAttribute('aria-label','Next rank');
  el('h3','Rate / Designator',details);
  const rate = el('div','',details);
  rate.className = 'creator-rate';
  const icon = el('img','',rate);
  icon.src = 'ls-rating-mark.svg';
  icon.alt = 'LS crossed-key rating mark';
  el('span','LS · Logistics Specialist',rate);
  const command = el('input','',el('label','UIC / Command (optional)',serviceFields));
  command.maxLength = 35;
  command.value = draft.command || '';
  command.oninput = () => { draft.command = command.value; };
  const uniformHeading = el('h3','Uniform Selection',details);
  const uniformGallery = el('div','',details);
  const coverDetails = el('details','',details);
  coverDetails.className = 'cover-guide';
  el('summary','Cover and insignia placement',coverDetails);
  const coverImage = el('div','',coverDetails);
  const coverCopy = el('p','',coverDetails);
  const coverSource = el('a','Navy uniform regulations',coverDetails);
  coverSource.target = '_blank';
  coverSource.rel = 'noopener noreferrer';
  const uniformRegs = 'https://www.mynavyhr.navy.mil/References/US-Navy-Uniforms/Uniform-Regulations/';
  function updateCoverGuide(uniform, grade) {
    const cover = navyCoverFor(uniform.id,grade);
    const art = renderNavyCover(uniform.id,grade);
    coverImage.innerHTML = art ? '<svg viewBox="38 0 120 68" role="img" aria-label="Cover placement illustration">'+art+'</svg>' : '';
    const descriptions = {
      ace:['NWU Type III. The ACE emblem sits above the visor. E-4 and up wear their rank on the center chest tab.','Uniform-Components/3603_1/'],
      'enlisted-garrison':[grade >= 4 ? 'Place the eagle and chevrons on the wearer’s left, centered 2 inches from the front crease and 1½ inches above the bottom. The service shirt has devices on both collars.' : 'E-1 through E-3 wear a plain black garrison cap. E-2 and E-3 wear rate devices on both service-shirt collar points.','Chapter-4/4331/'],
      'chief-garrison':['Place the miniature fouled anchor on the wearer’s left, 2 inches from the front crease and 1½ inches above the bottom.','Chapter-4/4321/'],
      'chief-khaki-combination':['Center the Chief’s fouled anchor on the cap band. Silver stars identify Senior or Master Chief.','Chapter-4/4321/'],
      'chief-white-combination':['Center the Chief’s fouled anchor on the cap band. Silver stars identify Senior or Master Chief.','Chapter-4/4321/'],
      'officer-garrison':['Officer reference. The miniature officer device goes on the wearer’s left and the grade device on the right. Both are centered 2 inches from the front crease and 1½ inches above the bottom. The illustration uses lieutenant bars.','Chapter-4/4311/'],
      'officer-combination':['Officer reference. Center the eagle, shield and crossed-anchor device on the front band.','Chapter-4/4311/'],
      'white-hat':['The white enlisted dress hat is plain. The LS rating badge belongs on the wearer’s left sleeve.','Chapter-4/4221/']
    };
    const [text,path] = descriptions[cover] || ['This preview has no cover device.','Uniform-Components/3501_8/'];
    coverCopy.textContent = text;
    coverSource.href = uniformRegs + path;
  }
  const footer = el('div','',stage);
  footer.className = 'creator-actions';
  const random = btn(footer,'Randomize appearance',randomize);
  const back = btn(footer,'Back',() => go(active - 1));
  const next = btn(footer,'Next',() => go(active + 1));
  const save = btn(footer,'Save sailor',commit);
  const error = el('p','',stage);
  error.className = 'creator-status';
  error.setAttribute('role','status');
  let active = 0;
  function changeRank(delta) {
    draft.base = Math.min(9, Math.max(1,(Number(draft.base) || 1) + delta));
    paint();
  }
  function paint() {
    const uniform = sailorUniforms.find(item => item.id === draft.uniformVariant) || initialSailorUniform(draft);
    let effectiveGrade;
    profile = draft;
    try {
      effectiveGrade = ['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM'].indexOf(rank()) + 1;
      portrait.innerHTML = avatar(true);
      const uniformPortrait = content.querySelector('.creator-uniform-preview');
      if (uniformPortrait) uniformPortrait.innerHTML = avatar(true);
      identity.textContent = rank() + ' ' + (draft.name.trim() || 'Sailor');
    } finally { profile = original; }
    const startingGrade = Math.min(9,Math.max(1,Number(draft.base) || 1));
    rankDevice.innerHTML = rankMark12(startingGrade - 1);
    rankLabel.textContent = 'E-' + startingGrade + ' · ' + grades[startingGrade-1];
    previousRank.disabled = startingGrade === 1;
    nextRank.disabled = startingGrade === 9;
    const previewGrade = Math.max(uniform.minGrade ?? 1, Math.min(uniform.maxGrade ?? 9,effectiveGrade));
    const allowed = sailorUniformAllowed(uniform,effectiveGrade);
    uniformGallery.querySelectorAll('[data-uniform]').forEach(card => {
      const option = sailorUniforms.find(item => item.id === card.dataset.uniform);
      card.classList.toggle('rank-preview-only', !sailorUniformAllowed(option,effectiveGrade));
      const grade = Math.max(option.minGrade ?? 1, Math.min(option.maxGrade ?? 9,effectiveGrade));
      const thumb = card.querySelector('.uniform-thumb');
      thumb.innerHTML = renderSailorPortrait(draft,option.id,grade).replace('</svg>',
        renderNavyUniformInsignia(option.id,grade,hasTemplateServicePortrait(draft,option.id,grade)) + '</svg>');
    });
    updateCoverGuide(uniform,previewGrade);
    appearanceName.textContent = (uniform.id === 'service' && effectiveGrade >= 7 ? 'Service Khaki (Chief)' : uniform.name) + (uniform.reference ? ' · Reference preview' : '');
    identityRate.hidden = false;
    save.disabled = !allowed;
    error.textContent = uniform.reference ? 'Choose a playable uniform before saving this sailor.' :
      allowed ? '' : uniform.minGrade ? 'This Chief uniform can be equipped at E-7 through E-9.' :
      'Dress jumpers can be equipped at E-1 through E-6.';
    const summary = content.querySelector('.creator-confirm');
    if (summary) summary.textContent = [identity.textContent,appearanceName.textContent,draft.station,draft.command].filter(Boolean).join(' · ');
  }
  function field(parent,label,key,values,changed) {
    const select = el('select','',el('label',label,parent));
    select.replaceChildren(...values.map(value => new Option(value)));
    if (!values.includes(draft[key])) draft[key] = values[0];
    select.value = draft[key];
    select.onchange = () => {
      draft[key] = select.value;
      if (changed) changed();
      else paint();
    };
    return select;
  }
  function skinControls() {
    const fields = el('div','',content);
    fields.className = 'creator-fields';
    const gender = field(fields,'Gender','gender',['Male','Female'],() => {
      if (draft.gender === 'Female') draft.beard = 'Clean-shaven';
      go(active);
    });
    optionTiles(gender, value => ({label:value}));
    if (draft.portraitStyle === 'Cinematic') {
      btn(fields,'Match template',() => {
        draft.portraitStyle = 'Template';
        go(active);
      }).className = 'match-template';
    }
    const tones = {Fair:'Light',Light:'Light',Medium:'Medium',Tan:'Medium',Deep:'Deep',Dark:'Deep'};
    const current = draft.portraitPreset || draft.skin;
    const preset = el('select','',el('label','Face preset',fields));
    const cinematicPresets = ['Light','Medium','Deep'];
    for (const value of ['Template',...cinematicPresets]) preset.add(new Option(value,value));
    preset.value = draft.portraitStyle === 'Template' ? 'Template' : tones[current] || 'Medium';
    preset.onchange = () => {
      const style = preset.value === 'Template' ? 'Template' : 'Cinematic';
      if (style === 'Cinematic') draft.portraitPreset = preset.value;
      if (draft.portraitStyle !== style) {
        draft.portraitStyle = style;
        go(active);
      } else {
        updateHair();
        paint();
      }
    };
    const updateFaceTiles = optionTiles(preset,(value,index) => ({
      label:value,
      sprite:index === 0 ? 'template' : 'cinematic',
      position:index === 0
        ? (draft.gender === 'Female' ? '2.98% 31.14%' : '22.86% 20.96%')
        : ((index - 1) * 50) + '% ' + (draft.gender === 'Female' ? 100 : 0) + '%'
    }));
    optionTiles(field(fields,'Skin tone','cinematicTone',['Natural','Fair','Light','Warm','Tan','Deep']),
      value => ({label:value,color:skinColors[value]}));
    const styleLabels = draft.gender === 'Female' ? ['Short bob','Low bun','Natural curls'] : ['Side part','Cropped','Short curls'];
    const hairPreset = el('select','',el('label','Hair style (preset)',fields));
    styleLabels.forEach((label,index) => hairPreset.add(new Option(label,cinematicPresets[index])));
    hairPreset.value = preset.value;
    hairPreset.onchange = () => {
      preset.value = hairPreset.value;
      preset.dispatchEvent(new Event('change'));
    };
    const updateHair = () => {
      hairPreset.value = preset.value;
      updateHairTiles();
      updateFaceTiles();
    };
    const updateHairTiles = optionTiles(hairPreset,(_,index) => ({
      label:styleLabels[index],sprite:'cinematic',position:(index * 50) + '% ' + (draft.gender === 'Female' ? 100 : 0) + '%'
    }));
    if (draft.gender === 'Male') {
      optionTiles(field(fields,'Facial hair','cinematicBeard',['None','Mustache','Goatee','Beard']), (value,index) => ({
        label:value,sprite:'grooming',position:(index * (100/3)) + '% 0'
      }));
    }
    accentControls(fields);
    if (draft.portraitStyle === 'Template') {
      el('p','Template uses the original likeness. Select another face preset to edit individual appearance details.',fields).className = 'template-portrait-note';
    }
    field(fields,'Lighting','portraitLight',['Golden hour','Cool dusk','Studio neutral']);
    if (draft.portraitStyle === 'Template') {
      for (const label of fields.querySelectorAll('label')) {
        const caption = label.firstChild.textContent;
        if (['Gender','Face preset','Hair style (preset)'].includes(caption)) continue;
        const input = label.querySelector('select,input');
        if (input) input.disabled = true;
        if (label.classList.contains('template-option-label')) {
          for (const tile of label.nextElementSibling.querySelectorAll('button')) tile.disabled = true;
        }
      }
    }
    field(fields,'Portrait style','portraitStyle',['Template','Cinematic'],() => go(active));
  }
  const skinColors = {Natural:'#d6b59d',Fair:'#eed0b8',Light:'#c49e85',Medium:'#b48258',Warm:'#bd8c54',Tan:'#956947',Deep:'#604535',Dark:'#34231d'};
  function accentControls(fields) {
    const hairColors = {Black:'#171719',Brown:'#3e281c',Auburn:'#754a31',Blonde:'#cba37e',Gray:'#888b8e'};
    const eyeColors = {Brown:'#593c26',Hazel:'#86613b',Green:'#486d3d',Blue:'#236891',Gray:'#7c8790'};
    optionTiles(field(fields,'Hair color','color',Object.keys(hairColors)), value => ({label:value,color:hairColors[value]}));
    optionTiles(field(fields,'Eye color','eye',Object.keys(eyeColors)), value => ({label:value,color:eyeColors[value]}));
    const accessories = el('div','',fields);
    accessories.className = 'template-accessories';
    el('span','Accessories',accessories);
    const glassesLabel = el('label','Glasses',accessories);
    const glasses = el('input','',glassesLabel);
    glasses.type = 'checkbox';
    glasses.checked = Boolean(draft.glasses);
    glasses.onchange = () => { draft.glasses = glasses.checked; paint(); };
  }
  function optionTiles(select,model) {
    const label = select.parentElement;
    label.classList.add('template-option-label');
    select.classList.add('template-select');
    const group = el('div','',label.parentElement);
    group.className = 'template-options';
    group.setAttribute('role','group');
    group.setAttribute('aria-label',label.firstChild.textContent);
    const buttons = [...select.options].map((option,index) => {
      const item = model(option.value,index);
      const tile = btn(group,item.color || item.sprite ? '' : item.label,() => {
        select.value = option.value;
        select.dispatchEvent(new Event('change'));
      });
      tile.setAttribute('aria-label',item.label);
      if (item.color) {
        tile.classList.add('option-swatch');
        tile.style.setProperty('--swatch',item.color);
      }
      if (item.sprite) {
        tile.classList.add(item.sprite === 'grooming' ? 'option-grooming' : 'option-face');
        if (item.sprite === 'template') tile.classList.add('option-template-face');
        tile.style.backgroundPosition = item.position;
      }
      return tile;
    });
    const update = () => buttons.forEach((tile,index) => tile.setAttribute('aria-pressed',String(index === select.selectedIndex)));
    select.addEventListener('change',update);
    update();
    return update;
  }
  function selectUniforms() {
    uniformGallery.replaceChildren();
    const grid = el('div','',uniformGallery);
    grid.className = 'uniform-grid';
    const more = el('details','',uniformGallery);
    more.className = 'template-more-uniforms';
    el('summary','More uniforms',more);
    const extras = el('div','',more);
    extras.className = 'uniform-grid';
    const featured = ['nwu','officer-khaki','officer-white','officer-blue','dress-white','jumper-blue','crackerjack','ptu'];
    const options = [...featured.map(id => sailorUniforms.find(uniform => uniform.id === id)),
      ...sailorUniforms.filter(uniform => !featured.includes(uniform.id))];
    more.open = active === 2 || !featured.includes(draft.uniformVariant);
    for (const uniform of options) {
      const card = btn(featured.includes(uniform.id) ? grid : extras,'',() => {
        draft.uniformVariant = uniform.id;
        draft.uniform = uniform.base;
        for (const tile of uniformGallery.querySelectorAll('button')) tile.setAttribute('aria-pressed',String(tile === card));
        paint();
      });
      card.dataset.uniform = uniform.id;
      card.setAttribute('aria-pressed',String(uniform.id === draft.uniformVariant));
      const thumb = el('span','',card);
      thumb.className = 'uniform-thumb';
      thumb.setAttribute('aria-hidden','true');
      el('strong',uniform.name,card);
      el('small',uniform.use,card);
    }
  }
  function go(step) {
    active = Math.min(steps.length-1,Math.max(0,step));
    if (content.contains(serviceFields)) details.prepend(serviceFields);
    content.replaceChildren();
    el('h3',active === 2 ? 'Select Uniform' : steps[active],content);
    if (active === 0) skinControls();
    if (active === 1) {
      content.append(serviceFields);
      el('p','Career XP determines later promotions.',content);
    }
    if (active === 2) {
      const uniformPortrait = el('div','',content);
      uniformPortrait.className = 'creator-uniform-preview';
    }
    serviceFields.hidden = active !== 1;
    uniformHeading.textContent = 'Uniform Selection (Based on Rank)';
    selectUniforms();
    if (active === 3) field(content,'Duty station','station',stations);
    if (active === 4) el('p','',content).className = 'creator-confirm';
    [...tabs.children].forEach((tab,i) => tab.setAttribute('aria-current',i === active ? 'step' : 'false'));
    random.hidden = active !== 0 && active !== 2;
    random.textContent = active === 2 ? 'Randomize uniform' : 'Randomize appearance';
    back.hidden = active === 0;
    next.hidden = active === steps.length-1;
    save.hidden = active !== steps.length-1;
    paint();
  }
  function randomize() {
    if (active === 0 && draft.portraitStyle === 'Template') {
      draft.portraitStyle = 'Cinematic';
      go(active);
    }
    if (active === 2) {
      const previous = profile;
      profile = draft;
      let grade;
      try { grade = ['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM'].indexOf(rank()) + 1; }
      finally { profile = previous; }
      const choices = sailorUniforms.filter(uniform => sailorUniformAllowed(uniform,grade) && uniform.id !== draft.uniformVariant);
      const uniform = choices[Math.floor(Math.random() * choices.length)];
      draft.uniformVariant = uniform.id;
      draft.uniform = uniform.base;
      go(active);
      return;
    }
    for (const input of content.querySelectorAll('select')) {
      const label = input.closest('label').firstChild.textContent;
      if (['Portrait style','Character type','Facial hair'].includes(label)) continue;
      const offset = label === 'Face preset' && input.options[0].value === 'Template' ? 1 : 0;
      input.selectedIndex = offset + Math.floor(Math.random()*(input.options.length-offset));
      input.dispatchEvent(new Event('change'));
    }
    paint();
  }
  function commit() {
    if (save.disabled) return;
    Object.assign(original,draft,{name:name.value.trim() || 'Sailor', command:command.value.trim()});
    saveProfile();
    close();
  }
  steps.forEach((step,i) => {
    const button = btn(tabs,'',() => go(i));
    button.setAttribute('aria-label',step);
    const number = el('span',i+1,button);
    number.setAttribute('aria-hidden','true');
    el('b',step,button);
  });
  go(0);
};


const legacyOpen12 = open;
open = function (title) {
  panel.classList.remove('sailor-creator','uniform-creator');
  delete panel.dataset.storyChapter;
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
title.lastChild.textContent = ' LS Academy RPG V12.1';
heroText.querySelector('small').textContent = 'FLEET CAREER SIMULATOR · V12.1';
const heroEmblem12 = heroText.querySelector('img');
hero.classList.add('academy-masthead');
heroText.classList.add('academy-wordmark');
heroEmblem12.src = academyCrestPath();
heroEmblem12.alt = '';
const mastheadCopy = el('div','',heroText);
mastheadCopy.className = 'academy-wordmark-copy';
mastheadCopy.append(heroText.querySelector('h2'),heroText.querySelector('small'));
mastheadCopy.querySelector('small').textContent = 'Logistics Specialist Training';
el('span','V12.1',mastheadCopy).className = 'academy-wordmark-version';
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

  const catalog121 = [
    {id:'p485-i9', title:'NAVSUP P-485 Volume I · Revision 9', pdf:'p485-i-rev9.pdf', index:0},
    {id:'p485-ii9', title:'NAVSUP P-485 Volume II · Revision 9', pdf:'p485-ii-rev9.pdf', index:1},
    {id:'p485-i6', title:'NAVSUP P-485 Volume I · Revision 6 (historical)', index:5},
    {id:'p488-r1', title:'NAVSUP P-488 · Revision 1 (2025)', pdf:'p488-rev1.pdf'},
    {id:'p488-2014', title:'NAVSUP P-488 · 2014 (historical)', index:8},
    {id:'gpc', title:'NAVSUPINST 4200.99D · Purchase Card Policy', pdf:'4200.99D.pdf', index:4},
    {id:'safety', title:'OPNAVINST 5100.19F · Safety Afloat', pdf:'5100.19F.pdf', index:9},
    {id:'ls-c', title:'NAVEDTRA 15004C · LS / LSS', pdf:'15004C.pdf'},
    {id:'ls-e', title:'NAVEDTRA 15004E · LS', index:2},
    {id:'surface', title:'Surface Force Supply Procedures · 4400.1C', pdf:'4400.1C.pdf', index:11},
    {id:'namp', title:'COMNAVAIRFORINST 4790.2E · NAMP', index:3,
      official:'https://www.navair.navy.mil/sites/g/files/jejdrs536/files/document/%5Bfilename%5D/NAMP%204790.2E%2028October2024%20%28AMA%202024-04%20attached%29.pdf'},
    {id:'som', title:'COMNAVAIRFORINST 4440.2E · Aviation Supply Operations', pdf:'4440.2E.pdf', index:10},
    {id:'avcal', title:'NAVSUPWSSINST 4441.15L · AVCAL', index:13},
    {id:'sap', title:'DON SAP Guide · April 2018', index:12,
      official:'https://www.secnav.navy.mil/rda/DASN-P/Pages/Contracting-Resources.aspx'},
    {id:'eaws', title:'EAWS Common Core Study Guide', index:6},
    {id:'fmf', title:'FMF Study Guide', index:7},
    {id:'mcm2023',group:'ucmj',title:'Manual for Courts-Martial · 2023 Edition',pdf:'mcm-2023.pdf',
      note:'2023 edition with preface · 364 pages · Historical edition',
      official:'https://jsc.defense.gov/Portals/99/2023%20MCM%20%28w_%20preface%29%20%282023_09_15%29.pdf?ver=DYv_dgnVlSTjgwUwpO2piQ%3D%3D'},
    {id:'ucmj2025',group:'ucmj',title:'Amendments to the UCMJ Since 1950 · 2025 Edition',pdf:'ucmj-amendments-2025.pdf',
      note:'Legislative history · Updated June 25, 2025 · 457 pages',
      official:'https://jsc.defense.gov/Portals/99/UCMJ%20Amendments%202025.pdf'},
    {id:'ucmj2019',group:'ucmj',title:'Uniform Code of Military Justice · December 20, 2019',pdf:'ucmj-2019.pdf',
      note:'Historical text effective December 20, 2019 · 54 pages',
      official:'https://jsc.defense.gov/Portals/99/Documents/UCMJ%20-%2020December2019.pdf'}
  ];
  for (const entry of catalog121) entry.filename = entry.pdf || entry.id + '.pdf';

  const blankDD1155 = {id:'dd1155-blank',title:'Blank DD Form 1155',pdf:'dd1155-blank.pdf'};

  async function publicationForms121() {
    const p = open('Forms Training');
    el('p', 'Choose a form to learn when to use it, then open the publication page to practice with fictional entries.', p);
    const status = el('p', 'Loading form examples…', p);
    const [{formExamples, formLessons, formPracticePages} = {}, index] = await Promise.all([
      import('./forms-study.mjs'), fetch('./forms-index.json').then(response => {
        if (!response.ok) throw Error('Forms index unavailable');
        return response.json();
      })
    ]).catch(() => []);
    if (!status.isConnected) return;
    if (!index) {
      status.textContent = 'The publication form catalog could not load. Reopen Forms Training to retry.';
      return;
    }
    const byId = new Map();
    for (const entry of catalog121) {
      for (const [page, ids] of index?.[entry.pdf] || []) {
        for (const raw of ids) {
          const id = raw.replace(/ FORM /g,' ').replace(/^([A-Z]+)(?=\d)/,'$1 ');
          if (/^OF /.test(id) && !['OF 35','OF 1164'].includes(id)) continue;
          if (['OPNAV 4790','DD 1348-1','DD 577S'].includes(id)) continue;
          const sources = byId.get(id) || [];
          if (!sources.some(source => source.entry === entry && source.page === page)) sources.push({entry,page});
          byId.set(id,sources);
        }
      }
    }
    const search = el('input','',el('label','Find a form',p));
    search.type = 'search';
    const publication = el('select','',el('label','Filter by publication',p));
    publication.setAttribute('aria-label','Filter by publication');
    publication.add(new Option('All publications',''));
    for (const entry of catalog121.filter(entry => index[entry.pdf]?.length)) {
      publication.add(new Option(entry.title,entry.id));
    }
    const matches = el('div','',p);
    const sorted = [...byId].sort(([a],[b]) => a.localeCompare(b,undefined,{numeric:true}));
    function draw() {
      const query = search.value.toLowerCase().replace(/[^a-z0-9]/g,'');
      matches.replaceChildren();
      const filtered = sorted.filter(([id,sources]) => (!publication.value || sources.some(source => source.entry.id === publication.value)) && (id + (formExamples?.[id] || []).join(' ')).toLowerCase().replace(/[^a-z0-9]/g,'').includes(query));
      status.textContent = filtered.length + ' form numbers found in publication text.';
      for (const [id,sources] of filtered) {
        const card = el('details','',matches);
        const guide = formExamples?.[id];
        el('summary', id + (guide ? ' · ' + guide[0] : ''), card);
        if (guide) {
          el('strong','When to use it',card);
          el('p',guide[1],card);
        }
        el('strong','How to practice',card);
        el('p',formLessons?.[id] || (guide ? 'Open a cited page, identify the document number and any required signatures or approvals, then practice with fictional details.' :
          'Open a cited page and look for the purpose, triggering event, and instructions. Some citations are text references and may point you to an example on another page.'),card);
        const mapped = formPracticePages?.[id];
        const lesson = {id,guide,lesson:formLessons?.[id],mapped};
        if (mapped) {
          const [publicationId,examplePage] = mapped;
          const original = catalog121.find(entry => entry.id === publicationId);
          btn(card,'Fill out ' + id,() => id === 'DD 1155'
            ? source121(blankDD1155,1,{...lesson,usePdfFields:true}) : source121(original,examplePage,lesson));
        } else if (sources[0]) {
          const source = sources.find(source => source.entry.id === publication.value) || sources[0];
          btn(card,'Practice on the PDF',() => source121(source.entry,source.page,lesson));
        }
        for (const {entry,page} of sources) {
          if (!publication.value || entry.id === publication.value) {
            btn(card, entry.title + ' · PDF page ' + page, () => source121(entry,page,lesson));
          }
        }
      }
    }
    search.oninput = publication.onchange = draw;
    draw();
    const browse = el('details','',p);
    el('summary','Find a scanned form or import a publication',browse);
    const select = el('select','',el('label','Publication',browse));
    select.setAttribute('aria-label','Publication');
    for (const entry of catalog121) select.add(new Option(entry.title + (entry.pdf ? '' : ' · PDF import'),entry.id));
    btn(browse,'Browse publication pages',() => source121(catalog121.find(entry => entry.id === select.value),undefined,true));
  }

  function source121(entry, page, fromForms = false) {
    const p = open(entry.title);
    if (fromForms) {
      btn(p, 'Back to Forms Training', publicationForms121);
      if (fromForms.id) {
        el('h3',fromForms.id + (fromForms.guide ? ' · ' + fromForms.guide[0] : ''),p);
        if (fromForms.guide) el('p',fromForms.guide[1],p);
        if (fromForms.lesson) el('p',fromForms.lesson,p);
      }
    } else btn(p, 'Back to publication library', library121);
    if (entry.note) el('p',entry.note,p);
    if (entry.official) {
      const link = el('a', 'Open publisher source', p);
      link.href = entry.official;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    const status = el('p', 'Looking for the original PDF…', p);
    async function render(source) {
      try {
        const reader = await import('./publication-reader.mjs');
        if (!status.isConnected || p.hidden) return;
        // Keep the reader inside the game panel so navigation releases its worker.
        await reader.readPublication({el, btn, panel:p, startPractice:Boolean(fromForms.id), mappedForm:fromForms.mapped, usePdfFields:fromForms.usePdfFields}, entry, source, page);
        if (status.textContent === 'Looking for the original PDF…') status.textContent = 'Original PDF reader';
      } catch (error) {
        status.textContent = 'Reader unavailable. ' + error.message;
      }
    }
    if (entry.pdf) {
      const location = new URL('./' + entry.pdf, document.baseURI);
      let splitResponse;
      const loadSplit = () => splitResponse ||= loadDeploymentPdf(location.href).catch(error => {
        splitResponse = undefined;
        throw error;
      });
      btn(p, 'Save PDF for offline reading', async () => {
        status.textContent = 'Saving original PDF on this device…';
        try {
          const cache = await caches.open('ls-publications-v121');
          const response = entry.pdf === deploymentPdfName ? (await loadSplit()).clone() : await fetch(location);
          if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) throw Error('PDF download failed.');
          await cache.put('./' + entry.pdf, response);
          status.textContent = 'Original PDF saved for offline reading.';
        } catch (error) {
          status.textContent = 'Could not save PDF. ' + error.message;
        }
      });
      if (entry.pdf === deploymentPdfName) {
        loadSplit().then(async response => {
          if (status.isConnected && !p.hidden) render(await response.clone().blob());
        }).catch(error => { status.textContent = error.message; });
      } else {
        render('./' + entry.pdf);
      }
      return;
    }
    status.textContent = 'Open an authorized copy from this device.';
    const input = el('input', '', el('label', 'Import a PDF for this publication', p));
    input.type = 'file';
    input.accept = 'application/pdf,.pdf';
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        if (!(await file.slice(0, 8).text()).startsWith('%PDF-')) throw Error('Choose a valid PDF.');
        await putLocal({name:'ls121-pdf:' + entry.id, file});
        if (input.isConnected && !p.hidden) source121(entry, page, fromForms);
      } catch (error) {
        status.textContent = error.message;
      }
    };
    getLocal('ls121-pdf:' + entry.id).then(copy => {
      if (copy?.file && input.isConnected && !p.hidden) {
        input.parentElement.remove();
        btn(p, 'Manage or replace local copy', () => {
          const label = el('label', 'Replace PDF', p);
          label.append(input);
          input.value = '';
        });
        return render(copy.file);
      }
    }).catch(error => status.textContent = error.message);
  }

  function library121() {
    const p = open('Academy publication library');
    const search = el('input', '', el('label', 'Search publications', p));
    search.type = 'search';
    btn(p, 'Study cards and chapter reader', audio74);
    btn(p, 'Legacy local PDF imports', pdf8);
    const groups = [
      {key:'ucmj',label:'UCMJ References'},
      {key:undefined,label:'Academy publications'}
    ].map(({key,label}) => {
      const section = el('section','',p);
      section.className = 'library-group';
      section.setAttribute('aria-label',label);
      el('h3',label,section);
      if (key === 'ucmj') {
        const sources = el('p','',section);
        for (const [name,url] of [
          ['Current U.S. Code','https://uscode.house.gov/us/usc/t10/subtitleA-partII-chapter47.html'],
          ['Current MCM publications and updates','https://jsc.defense.gov/Military-Law/Current-Publications-and-Updates/Manual-for-Courts-Martial-MCM/']
        ]) {
          const link = el('a',name,sources);
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.style.marginInlineEnd = '1rem';
        }
      }
      const list = el('ul','',section);
      list.className = 'pub-downloads';
      return {key,label,section,list};
    });
    function draw() {
      const term = search.value.trim().toLowerCase();
      for (const {key,label,section,list} of groups) {
        list.replaceChildren();
        for (const entry of catalog121) {
          if (entry.group !== key || ![entry.title,entry.note,key && label].some(value => value?.toLowerCase().includes(term))) continue;
          const row = el('li','',list);
          btn(row,entry.title,() => source121(entry));
          el('small',entry.note || (entry.pdf ? 'Original PDF · offline save available' : entry.official ? 'Publisher source or authorized local copy' : 'Authorized local PDF import'),row);
          if (entry.pdf) {
            const download = el('a','Download PDF',row);
            download.href = './' + entry.pdf;
            download.download = entry.filename;
            if (entry.pdf === deploymentPdfName) {
              download.onclick = async event => {
                event.preventDefault();
                if (download.dataset.loading) return;
                download.dataset.loading = 'true';
                download.textContent = 'Preparing PDF…';
                try {
                  const response = await loadDeploymentPdf(download.href);
                  const url = URL.createObjectURL(await response.blob());
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = entry.filename;
                  link.click();
                  setTimeout(() => URL.revokeObjectURL(url),30000);
                  download.textContent = 'Download PDF';
                } catch {
                  download.textContent = 'Try PDF download again';
                } finally {
                  delete download.dataset.loading;
                }
              };
            }
          }
        }
        section.hidden = !list.childElementCount;
      }
    }
    search.oninput = draw;
    draw();
  }

  function academyCrestPath() {
    return 'ls-academy-crest.svg';
  }

  function storyCrest(parent,chapter) {
    const title = parent.querySelector('h2');
    if (!title) return;
    const heading = document.createElement('header');
    heading.className = 'academy-story-heading';
    title.before(heading);
    const mark = el('img','',heading);
    mark.src = academyCrestPath();
    mark.alt = '';
    heading.append(title);
    if (Number.isInteger(chapter)) parent.dataset.storyChapter = String(chapter);
  }

  function showCareerMilestone(message) {
    const heading = panel.querySelector('.academy-story-heading');
    if (!heading || panel.hidden) return;
    panel.querySelector('.academy-milestone')?.remove();
    const milestone = el('div','',panel);
    milestone.className = 'academy-milestone';
    milestone.setAttribute('role','status');
    const mark = el('img','',milestone);
    mark.src = academyCrestPath();
    mark.alt = '';
    el('strong',message,milestone);
    heading.after(milestone);
  }

  function announceCareerMilestone(label) {
    if (label.startsWith('Mission: ')) return showCareerMilestone('Watch complete');
    if (!label.startsWith('Campaign: ')) return;
    const chapter = Number(panel.dataset.storyChapter);
    const missions = chapters11[chapter]?.[2];
    if (missions) {
      const completed = new Set(JSON.parse(localStorage.getItem(campaignKey) || '[]'));
      if (missions.every((_,index) => completed.has(chapter+':'+index))) {
        return showCareerMilestone('Chapter complete');
      }
    }
    showCareerMilestone('Assignment complete');
  }

  const storyLegalTopics = {
    orders:['Article 92 · Orders and regulations','ucmj2019',35],
    statements:['Article 107 · False official statements','ucmj2019',38],
    property:['Article 108 · Military property','ucmj2019',38],
    inventory:['Article 121 · Larceny and wrongful appropriation','ucmj2019',44],
    rights:['Article 31 · Compulsory self-incrimination','ucmj2019',12],
    retaliation:['Article 132 · Retaliation','ucmj2019',48],
    evidence:['2023 MCM · Military Rule of Evidence 304','mcm2023',144],
    discipline:['2023 MCM · Part V, nonjudicial punishment procedure','mcm2023',346],
    changes:['2025 amendment history · Explanatory notes','ucmj2025',18],
    changes107:['2025 amendment history · Article 107 legislative text','ucmj2025',357],
    changes92:['2025 amendment history · Article 92','ucmj2025',338],
    changes108:['2025 amendment history · Article 108','ucmj2025',358],
    changes121:['2025 amendment history · Article 121','ucmj2025',395],
    changes31:['2025 amendment history · Article 31','ucmj2025',135]
  };
  const storyLegalNotes = [
    [['statements','Before signing the issue document, identify which quantities you verified and which are still pending.'],['statements','A delivery count differs from the expected quantity. Which record should support your receipt entry?'],['inventory','A balance is short. What source records could explain the difference before anyone draws a conclusion?'],['property','Keep the observed condition separate from any assumption about who caused the damage.']],
    [['orders','Identify the controlling instruction before approving a substitute item.'],['statements','Keep the item identification evidence with the record so the next watch can repeat your check.']],
    [['orders','Check which authority applies to a proposed purchase before approving it.'],['statements','Record why a quote was selected using the actual vendor responses.']],
    [['property','Record when and where the item was found damaged. What else would establish when custody changed?'],['statements','If two storage records disagree, preserve both and document how the discrepancy was resolved.']],
    [['inventory','A shortage has several possible explanations. Compare the physical count and transaction history before attributing it.'],['statements','Use the audit trail to explain late transactions. Keep the original count and the correction distinct.']],
    [['orders','Identify the funding authority and who can approve an exception before committing funds.'],['statements','When ledgers disagree, identify supporting entries rather than changing a total to force a reconciliation.']],
    [['property','Identify the equipment record and authorization that explain why controlled material is being carried.'],['statements','Keep the evidence supporting each issue or expenditure visible in turnover.']],
    [['orders','Confirm who authorized the material request before opening or forwarding it.'],['statements','Record what arrived and leave the outstanding balance visible.'],['statements','A cancellation changes the remaining obligation. Which historical entries still need to be preserved?'],['property','Link the replacement and source records so the transfer is traceable.']],
    [['statements','Distinguish verified register entries from unconfirmed statuses when handing off the watch.'],['statements','Back each correction with its source document and retain the original record.']],
    [['rights','If a routine document review raises a possible allegation, distinguish records review from questioning and flag the issue for qualified guidance.','evidence'],['retaliation','A junior sailor raises a discrepancy. How can you keep follow-up focused on the facts and protect their ability to report it?','discipline']],
    [['statements','Label unresolved issues clearly and preserve their ownership during turnover.'],['property','Keep custody documentation with the packages so transfer times and responsibility can be reconstructed.']],
    [['property','Keep the original custody and condition records when a damaged return is moved.'],['inventory','An unmatched return is an accountability gap. What records might link the return to its original issue?']],
    [['orders','Check which local safety instruction governs the hazard and record who received your report.'],['property','Document the damage and handoff separately so the repair or disposal decision stays traceable.']],
    [['statements','Document which purchase files lack receiving evidence and keep the original entries.'],['statements','Reconcile received quantities and invoices before treating a duplicate as intentional.']],
    [['inventory','A verified count and a ledger total can differ for routine reasons. Trace both before assigning responsibility.'],['statements','Record the time sequence of late postings and preserve the count as it was recorded.']],
    [['statements','Separate confirmed findings from open questions in the division briefing.'],['retaliation','Keep trainee performance feedback separate from any concern a sailor reported in good faith.','discipline']]
  ];

  function addStoryReferenceLink(parent, topic) {
    const [label,id,page] = storyLegalTopics[topic];
    const url = new URL('./',location.href);
    url.searchParams.set('reference',id);
    url.searchParams.set('page',String(page));
    const link = el('a',label,parent);
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  function storyLegalCard(parent, [topic,prompt,companion] = [], compact = false) {
    const card = el('details','',parent);
    card.className = 'story-ucmj';
    el('summary','UCMJ References',card);
    if (prompt) el('p',prompt,card);
    const links = el('ul','',card);
    const history = {orders:'changes92',statements:'changes107',property:'changes108',inventory:'changes121',rights:'changes31'};
    const topics = topic ? [topic,companion || history[topic] || 'changes']
      : ['orders','statements','evidence','discipline','changes'];
    for (const id of topics) addStoryReferenceLink(el('li','',links),id);
    if (!compact) el('small','Training references open separately so you can keep your assignment open.',card);
    return card;
  }

  function openStoryReference() {
    if (window.__lsTest) return;
    const url = new URL(location.href);
    const entry = catalog121.find(item => item.group === 'ucmj' && item.id === url.searchParams.get('reference'));
    if (!entry) return;
    const page = Number(url.searchParams.get('page'));
    source121(entry,Number.isSafeInteger(page) && page > 0 ? page : undefined);
  }


  async function miniExam121(grade) {
    const p = open(grade + ' 30-question mini exam');
    el('p','Study mode has no timer. Timed mode gives you 35 minutes total with review before submission. The exam submits automatically when time runs out.',p);
    const setup = el('div','',p);
    const {miniQuestions} = await import('./forms-study.mjs').catch(() => ({}));
    if (!setup.isConnected) return;
    if (!miniQuestions) return el('p','Mini exam data could not load.',setup);
    function start(timed) {
      setup.remove();
      const questions = shuffle(miniQuestions[grade].slice()).map(item => ({...item, options:shuffle(item.choices.slice())}));
      const answers = Array(questions.length).fill(null);
      const header = el('p','',p);
      const clock = el('p',timed ? '35:00 remaining' : 'Untimed',p);
      clock.setAttribute('role','timer');
      const screen = el('div','',p);
      let current = 0;
      let finished = false;
      let interval;
      let observer;
      const deadline = Date.now() + 35 * 60000;
      function finish(expired) {
        if (finished) return;
        finished = true;
        clearInterval(interval);
        observer?.disconnect();
        const tally = new Map();
        const correct = questions.filter((item,index) => {
          const key = item.topic[0];
          const row = tally.get(key) || [0,0];
          row[1]++;
          const ok = answers[index] === item.choices[0];
          if (ok) row[0]++;
          tally.set(key,row);
          return ok;
        }).length;
        header.textContent = correct + ' / ' + questions.length + ' correct';
        clock.textContent = (expired ? 'Time ended · ' : '') + answers.filter(answer => answer === null).length + ' unanswered';
        screen.replaceChildren();
        for (const [topic,[score,count]] of tally) el('p',topic + ' · ' + score + ' / ' + count,screen);
        const reference = catalog121.find(item => item.id === 'p485-i9');
        questions.forEach((item,index) => {
          const review = el('details','',screen);
          el('summary',(answers[index] === item.choices[0] ? 'Correct · ' : 'Review · ') + item.question,review);
          el('p',item.topic[0] + ' · ' + item.topic[1],review);
          el('p','Your answer: ' + (answers[index] ?? 'Unanswered'),review);
          el('p','Correct answer: ' + item.choices[0],review);
          btn(review,'Open NAVSUP P-485 Vol I',() => source121(reference));
          el('small',PUBS[0].sections[item.topic[2]].title,review);
        });
        btn(screen,'Start another mini exam',() => miniExam121(grade));
      }
      function show() {
        screen.replaceChildren();
        const item = questions[current];
        header.textContent = 'Question ' + (current + 1) + ' of ' + questions.length;
        el('small',item.topic[0] + ' · ' + item.topic[1],screen);
        const group = el('fieldset','',screen);
        el('legend',item.question,group);
        for (const [index,option] of item.options.entries()) {
          const label = el('label','',group);
          label.style.display = 'block';
          const input = el('input','',label);
          input.type = 'radio';
          input.name = 'mini-exam-answer';
          input.checked = answers[current] === option;
          label.append(document.createTextNode(String.fromCharCode(65+index)+'. '+option));
          input.onchange = () => { answers[current] = option; };
        }
        if (current > 0) btn(screen,'Previous question',() => { current--; show(); });
        if (current < questions.length-1) btn(screen,'Next question',() => { current++; show(); });
        btn(screen,'Review and submit',reviewAnswers);
      }
      function reviewAnswers() {
        screen.replaceChildren();
        header.textContent = 'Review before submitting';
        questions.forEach((item,index) => btn(screen,(index+1) + ' · ' + (answers[index] === null ? 'Unanswered' : 'Answered'),() => {
          current = index;
          show();
        }));
        btn(screen,'Submit mini exam',() => finish(false));
      }
      if (timed) {
        function tick() {
          const seconds = Math.max(0,Math.ceil((deadline-Date.now())/1000));
          if (!seconds) return finish(true);
          clock.textContent = Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0') + ' remaining';
        }
        interval = setInterval(tick,250);
        observer = new MutationObserver(() => {
          if (!screen.isConnected || p.hidden) {
            clearInterval(interval);
            observer.disconnect();
          }
        });
        observer.observe(p,{childList:true,attributes:true,attributeFilter:['hidden']});
      }
      show();
    }
    btn(setup,'Start untimed',() => start(false));
    btn(setup,'Start 35-minute timer',() => start(true));
  }

  function study121() {
    const p = open('Advancement study and practice');
    for (const [grade, name, setup] of [
      ['E4','LS3 · E-4', exam8], ['E5','LS2 · E-5', exam8], ['E6','LS1 · E-6', exam6]
    ]) {
      const row = el('section', '', p);
      row.className = 'study-grade';
      el('h3', name, row);
      el('small', {E4:'Receipts, inventory, stock identification and issue',E5:'Requisitions, reconciliation and discrepancies',E6:'Management, accountability and oversight'}[grade], row);
      btn(row, 'Source-based practice', () => {
        activeExamGrade = grade;
        runExam(questionSet121(grade), 90);
      });
      if (grade !== 'E4') btn(row, 'Latest full exam results', () => fullExamResults121(grade));
      if (grade !== 'E4') btn(row, '30-question mini exam', () => miniExam121(grade));
      if (grade !== 'E4') btn(row, 'Bibliography practice', () => {
        activeExamGrade = grade;
        setup();
      });
      btn(row, 'Review missed questions', () => review12(grade));
    }
  }

  const lsExamTopics121 = [
    ['Supply Organization, Admin & Reports',26,[0]],
    ['Financial Management',40,[8,9]],
    ['Material Procurement',40,[1,2]],
    ['Material Management',33,[3,4,6,7]],
    ['Inventory Management',36,[5]]
  ];

  function lsExamTopic121(card) {
    if (card.p === 0) return lsExamTopics121.find(([,,sections])=>sections.includes(card.c))?.[0];
    const title=PUBS[card.p]?.sections[card.c]?.title || '';
    if (/financ|disburs|fund code|purchase card/i.test(title)) return lsExamTopics121[1][0];
    if (/inventory|stock record|stock control/i.test(title)) return lsExamTopics121[4][0];
    if (/procurement|identification|requisition|acquisition|MILSTRIP/i.test(title)) return lsExamTopics121[2][0];
    if (/materi[ae]l|receipt|stowage|shipment|transport|repairable|packaging/i.test(title)) return lsExamTopics121[3][0];
    if (/organiz|admin|report|training|publication/i.test(title)) return lsExamTopics121[0][0];
    return 'Other exam references';
  }

  function buildLS2FullExam121() {
    const pools=lsExamTopics121.map(([,target,sections])=>{
      const seen=new Set();
      return shuffle(all.filter(card=>card.p===0&&sections.includes(card.c))).filter(card=>{
        const question=card.a[0];
        if(seen.has(question))return false;
        seen.add(question);
        return true;
      }).slice(0,target);
    });
    return pools.some((pool,i)=>pool.length!==lsExamTopics121[i][1]) ? [] : shuffle(pools.flat());
  }

  function fullExamKey121(grade) { return 'ls121-full-exam-' + grade; }
  function saveFullExam121(grade,data) {
    const previous=JSON.parse(localStorage.getItem(fullExamKey121(grade))||'null');
    const prior=previous?.history || (previous ? [{score:previous.score,total:previous.total}] : []);
    const history=[{score:data.score,total:data.total},...prior].slice(0,30);
    const saved={...data,history,edition:grade==='E5'?'ls2-profile-v1':'ls1-mixed-v1'};
    localStorage.setItem(fullExamKey121(grade),JSON.stringify(saved));
    return fullExamResults121(grade,saved);
  }

  function fullExamResults121(grade, result) {
    const p = open(grade.replace('E','E-') + ' Full Exam Results');
    btn(p,'Back to Advancement',study121);
    const data = result || JSON.parse(localStorage.getItem(fullExamKey121(grade)) || 'null');
    if (!data) return el('p','Complete a full exam to see your results here.',p);
    const unanswered = data.total - data.answers.length;
    const missed = data.answers.filter(answer=>!answer.ok);
    const sheet = el('section','',p);
    sheet.className = 'exam-profile-sheet';
    el('h3','LS ACADEMY RPG',sheet);
    el('p','ADVANCEMENT PRACTICE EXAM PROFILE',sheet).className = 'exam-profile-title';
    const identity = el('p','Practice profile · '+grade.replace('E','E-')+' · '+data.total+' questions',sheet);
    identity.className = 'exam-profile-meta';
    const overview = el('section','',sheet);
    overview.className = 'exam-report-overview';
    for (const [label,value] of [['Score',Math.round(data.score/data.total*100)+'%'],['Correct',data.score+' / '+data.total],['Incorrect',missed.length],['Unanswered',unanswered]]) {
      const tile=el('div','',overview); el('strong',value,tile); el('span',label,tile);
    }
    el('h4','EXAMINATION SCORE BREAKDOWN BY SECTION',sheet);
    const groups=new Map();
    function record(card,outcome) {
      const id=lsExamTopic121(card);
      let group=groups.get(id);
      if(!group){group={topic:id,correct:0,incorrect:0,unanswered:0};groups.set(id,group);}
      group[outcome]++;
    }
    data.answers.forEach(({v,ok})=>record(v,ok?'correct':'incorrect'));
    (data.unanswered || []).forEach(card=>record(card,'unanswered'));
    const sorted=[...groups.values()];
    const topicOrder=[...lsExamTopics121.map(([topic])=>topic),'Other exam references'];
    sorted.sort((a,b)=>topicOrder.indexOf(a.topic)-topicOrder.indexOf(b.topic));
    const comparable=(data.history || []).filter(attempt=>attempt.total===data.total);
    const rank=comparable.filter(attempt=>attempt.score>data.score).length+1;
    el('p',comparable.length ? 'Personal practice rank · '+rank+' of '+comparable.length+' attempts' :
      'Personal practice rank · No prior attempts recorded',sheet).className='exam-profile-meta';
    const body=el('div','',sheet);
    body.className='exam-profile-body';
    const scroll=el('div','',body);
    scroll.className='exam-profile-table-wrap';
    const table=el('table','',scroll);
    const headers=el('tr','',el('thead','',table));
    for(const label of ['No.','Topic','Questions','Correct','Wrong','Blank','Score']) {
      el('th',label,headers).scope='col';
    }
    const rows=el('tbody','',table);
    sorted.forEach(({topic,correct,incorrect,unanswered:skipped},index)=>{
      const total=correct+incorrect+skipped;
      const row=el('tr','',rows);
      el('td',index+1,row);
      el('th',topic,row).scope='row';
      for(const value of [total,correct,incorrect,skipped,Math.round(correct/total*100)+'%']) el('td',value,row);
    });
    const focus=el('aside','',body);
    el('h4','STUDY PRIORITIES',focus);
    const weak=sorted.filter(group=>group.incorrect>0).sort((a,b)=>
      a.correct/(a.correct+a.incorrect)-b.correct/(b.correct+b.incorrect) || b.incorrect-a.incorrect).slice(0,3);
    if(weak.length){
      const priorities=el('ol','',focus);
      for(const {topic,correct,incorrect} of weak) {
        el('li',topic+' ('+Math.round(correct/(correct+incorrect)*100)+'% of answered correct)',priorities);
      }
    } else el('p',unanswered?'Answer more questions to identify topics to review.':'No incorrect answers in this attempt.',focus);
    el('p','Study priorities use accuracy on answered questions. Blank counts are shown separately.',focus);
    el('p','Practice results use your answers from this attempt. Official advancement status and candidate percentiles require Navy exam data.',sheet).className='exam-profile-note';
    peerExamRanking121(sheet,grade,data);
    const details=el('details','',p);
    el('summary','Review incorrect answers ('+missed.length+')',details);
    for(const {v} of missed){
      const question=el('article','',details);
      el('h4',v.a[0],question);el('p','Correct answer · '+v.a[1],question);
      if(v.a[2])el('p',v.a[2],question);
      const entry=catalog121.find(item=>item.index===v.p);
      const page=Number(v.a[3]);
      if(entry?.pdf&&Number.isInteger(page)&&page>0)btn(question,'Open PDF page '+page,()=>source121(entry,page));
    }
  }

  function peerExamRanking121(sheet,grade,data) {
    const area=el('section','',sheet);
    area.className='exam-peer-rank';
    el('h4','GAME PRACTICE RANKING',area);
    const status=el('p','',area);
    status.setAttribute('role','status');
    if(data.total!==175 || !data.edition) {
      status.textContent='Complete a current 175-question full exam to join the practice ranking.';
      return;
    }
    const config=window.lsAcademyCloud || {};
    let server;
    try { server=new URL(config.url); } catch {}
    if(server?.protocol!=='https:' || !/^sb_publishable_[\w-]+$/.test(config.key || '')) {
      status.textContent='Game rankings are unavailable until online accounts are configured.';
      return;
    }
    if(!cloudSession121?.access_token) {
      status.textContent='Sign in under Personnel Access to compare scores with other players.';
      return;
    }
    const controls=el('div','',area);
    el('p','Share your best score to compare with players who took the same practice exam. Percentile is the share of other ranked players you scored higher than. Ties share a rank.',area);
    async function update(operation) {
      for(const button of controls.children) button.disabled=true;
      status.textContent='Loading practice ranking…';
      try {
        const response=await fetch(new URL('/rest/v1/rpc/academy_exam_rank',server),{
          method:'POST',
          headers:{apikey:config.key,Authorization:'Bearer '+cloudSession121.access_token,'Content-Type':'application/json'},
          body:JSON.stringify({exam_grade:grade,exam_edition:data.edition,practice_score:operation==='submit'?data.score:null,operation})
        });
        if(!response.ok) throw Error('Practice rankings unavailable');
        const rank=await response.json();
        if(rank.ranked) {
          const percentile=rank.percentile===null ? 'Percentile available once another player joins.' :
            'Scored higher than '+rank.percentile+'% of other ranked players.';
          status.textContent='Rank '+rank.rank+' of '+rank.players+' · '+percentile+' Best score '+rank.best+' / 175.';
        } else {
          status.textContent=rank.removed?'Score removed from the practice ranking.':'Share your score to see your rank and percentile.';
        }
      } catch { status.textContent='Practice rankings are unavailable right now. Check your connection or sign in again.'; }
      finally { for(const button of controls.children) button.disabled=false; }
    }
    btn(controls,'Share score and show rank',()=>update('submit'));
    btn(controls,'Remove my shared score',()=>update('remove'));
    update('view');
  }

  function questionSet121(grade) {
    const focus = {
      E4:/receipt|inventory|stowage|issue|identif|stock number/i,
      E5:/requisition|reconcil|discrepancy|material control|storage|shipment/i,
      E6:/management|accountab|oversight|audit|financial|procedur/i
    }[grade];
    const candidates = all.filter(v => v.p === 0 || v.p === 1 || v.p === 11);
    const selected = [];
    const seen = new Set();
    for (const v of shuffle(candidates.slice())) {
      if (!focus.test(PUBS[v.p].sections[v.c].title + ' ' + v.a[0]) || !Number.isInteger(Number(v.a[3])) || seen.has(v.a[0])) continue;
      seen.add(v.a[0]);
      selected.push(v);
      if (selected.length === 25) break;
    }
    return selected;
  }

  const legacyReview121 = review12;
  review12 = function (grade) {
    legacyReview121(grade);
    const saved = JSON.parse(localStorage.getItem(examKey12(grade)) || 'null');
    const missed = saved?.answers.filter(answer => !answer.ok && answer.v) || [];
    [...panel.querySelectorAll('article')].forEach((article, index) => {
      const v = missed[index].v;
      const entry = catalog121.find(item => item.index === v.p);
      const page = Number(v.a[3]);
      if (entry?.pdf && Number.isInteger(page) && page > 0) {
        btn(article, 'Open PDF page ' + page, () => source121(entry, page));
      }
    });
  };

  tiles[9].onclick = nav.children[2].onclick = library121;
  library11 = library121;
  tiles[6].onclick = study121;
  [...grid.querySelectorAll('button')].forEach(tile => {
    const label = tile.querySelector('strong')?.textContent || '';
    if (/advancement/i.test(label)) tile.onclick = study121;
    if (label === 'Forms training') {
      tile.onclick = () => { taskReturn = null; publicationForms121(); };
      tile.querySelector('small').textContent = 'Learn when and how to use Navy forms';
    }
  });

  const newWatches121 = [
    ['Supply department transfer', 'LS1 Rivera', [
      ['Rivera assigns you to a new training warehouse. The outgoing watch has four unresolved issue requests.', 'Review transfer queue', 'TRN-121', 'Open issue requests', 4, 'Carry open requests to turnover', 'Transfer the active queue with its source identifiers.'],
      ['The incoming shift finds three sealed packages at the receiving desk with no recorded handoff.', 'Record incoming custody', 'TRN-122', 'Sealed packages', 3, 'Record custody and verify receipts', 'Document custody and reconcile the associated paperwork.']]],
    ['Repairable accountability', 'LS2 Morgan', [
      ['Morgan has five returns. The condition tags identify two as awaiting inspection.', 'Segregate returns', 'TRN-123', 'Returns awaiting inspection', 2, 'Route flagged returns for inspection', 'Preserve the original identifiers on the two flagged returns.'],
      ['One item lacks the document number linking it to the original issue.', 'Trace a repairable return', 'TRN-124', 'Unmatched repairable', 1, 'Hold for document verification', 'Verify the source paperwork before closing the return.']]],
    ['Warehouse safety', 'LS1 Rivera', [
      ['Three training cartons obstruct a marked access lane. No stock record has changed.', 'Clear a marked access lane', 'TRN-125', 'Obstructing cartons', 3, 'Report and move cartons to approved staging', 'Record the staging move and confirm the lane is clear.'],
      ['Two boxes have visible damage and a supervisor has directed you to hold them.', 'Separate damaged stock', 'TRN-126', 'Damaged boxes', 2, 'Segregate and document damage', 'Keep the damaged material apart from issuable stock.']]],
    ['Procurement oversight', 'LSC Taylor', [
      ['Taylor finds two purchases without receiving evidence in the training review queue.', 'Review receipt evidence', 'TRN-127', 'Incomplete purchase files', 2, 'Request supporting receipt evidence', 'Leave both files open until the missing evidence is reviewed.'],
      ['Two copies of an invoice appear for the same fictional order.', 'Flag a possible duplicate', 'TRN-128', 'Potential duplicate invoices', 2, 'Flag and reconcile both copies', 'Tie both invoices back to the same order before disposition.']]],
    ['Stock record reconciliation', 'LCDR Davis', [
      ['A recount confirms seven training items where the locator expected eight.', 'Review a count variance', 'TRN-129', 'Verified stock count', 7, 'Record recount and investigate', 'Check pending receipts and issues before any adjustment.'],
      ['Three issues were recorded in the log after the inventory count was taken.', 'Verify late postings', 'TRN-130', 'Post-count issues', 3, 'Trace and reconcile source records', 'Use source identifiers and timestamps to explain the change.']]],
    ['Division leadership turnover', 'CDR Davis', [
      ['Davis wants a briefing on six active training requests before you transfer responsibility.', 'Brief the next watch', 'TRN-131', 'Open training requests', 6, 'Hand off open actions with owners', 'Record who is responsible for each outstanding action.'],
      ['Two trainees will perform the next practice watch. Their training sign-offs still need review.', 'Review trainee sign-offs', 'TRN-132', 'Trainee sign-off files', 2, 'Review evidence and assign follow-up', 'Record a follow-up task for each incomplete sign-off.']]]
  ];
  const rankGuide121 = ranks12;
  function ranks121() {
    rankGuide121();
    el('h3', 'Warrant officers', panel);
    const list = el('div', '', panel);
    list.className = 'rank-gallery';
    for (const [grade, title] of [['W-1','Warrant Officer 1'],['W-2','Chief Warrant Officer 2'],['W-3','Chief Warrant Officer 3'],['W-4','Chief Warrant Officer 4'],['W-5','Chief Warrant Officer 5']]) {
      const item = el('div', '', list);
      el('strong', grade, item);
      el('small', title, item);
    }
    const reference = el('a', 'Official Navy warrant officer insignia illustrations', panel);
    reference.href = 'https://www.mynavyhr.navy.mil/References/US-Navy-Uniforms/Uniform-Regulations/Chapter-4/4103/';
    reference.target = '_blank';
    reference.rel = 'noopener noreferrer';
  }
  ranks11 = ranks121;
  [...grid.querySelectorAll('button')].find(tile => tile.querySelector('strong')?.textContent === 'Rank recognition').onclick = ranks121;

  const originalScenario121 = scenario12;
  scenario12 = function (chapter, assignment) {
    const watch = newWatches121[chapter - 10]?.[2][assignment];
    return watch ? [watch[0], watch[1], ...watch.slice(2)] : originalScenario121(chapter, assignment);
  };
  for (const [name, mentor, watches] of newWatches121) {
    chapters11.push([name, mentor, watches.map(watch => watch[1])]);
  }

  let cloudSession121;
  let cloudRevision121;
  let cloudBaseline121;
  let cloudBusy121 = false;

  function cloud121(p) {
    const config = window.lsAcademyCloud || {};
    let server;
    try { server = new URL(config.url); } catch {}
    if (server?.protocol !== 'https:' || !/^sb_publishable_[\w-]+$/.test(config.key || '')) {
      el('p', 'Online accounts become available when the site administrator configures cloud saves.', p);
      return;
    }
    const area = el('section', '', p);
    area.className = 'watch-form';
    el('h3', 'Online account', area);
    const status = el('p', '', area);
    status.setAttribute('role','status');
    const credentials = el('form', '', area);
    const email = el('input', '', el('label', 'Email', credentials));
    email.type = 'email';
    email.autocomplete = 'username';
    email.required = true;
    const password = el('input', '', el('label', 'Password', credentials));
    password.type = 'password';
    password.autocomplete = 'current-password';
    password.required = true;
    const signIn = el('button', 'Sign in', credentials);
    const register = el('button', 'Create account', credentials);
    const controls = el('div', '', area);
    let remote;
    function draw(message) {
      credentials.hidden = Boolean(cloudSession121);
      controls.hidden = !cloudSession121;
      status.textContent = message || (cloudSession121 ? 'Signed in. Check your cloud save to begin.' : 'Sign in to sync game progress.');
    }
    async function api(route, options = {}, retry = true) {
      const response = await fetch(new URL(route, server), {
        method: options.method || 'GET',
        headers:{
          apikey:config.key,
          ...(cloudSession121?.access_token ? {Authorization:'Bearer ' + cloudSession121.access_token} : {}),
          ...(options.body ? {'Content-Type':'application/json'} : {})
        },
        body:options.body ? JSON.stringify(options.body) : undefined,
        signal:AbortSignal.timeout(15000)
      });
      const body = await response.json().catch(() => null);
      if (response.status === 401 && retry && route.startsWith('/rest/') && cloudSession121?.refresh_token) {
        cloudSession121 = await api('/auth/v1/token?grant_type=refresh_token', {method:'POST',body:{refresh_token:cloudSession121.refresh_token}}, false);
        return api(route, options, false);
      }
      if (!response.ok) throw Error(body?.message || body?.msg || 'Request failed (' + response.status + ').');
      return body;
    }
    async function operate(action) {
      if (cloudBusy121) return;
      cloudBusy121 = true;
      try { await action(); } catch (error) { draw(error.message); }
      finally { cloudBusy121 = false; }
    }
    const action = (label, callback) => btn(controls, label, () => operate(callback));
    async function checkRemote() {
      remote = (await api('/rest/v1/academy_saves?select=revision,payload&limit=1'))[0];
      draw(remote ? 'Cloud save revision ' + remote.revision + ' is available.' : 'This account has no cloud save.');
    }
    async function writeCloud(expected) {
      const snapshot = snapshot121();
      validateSave121(snapshot);
      const revision = await api('/rest/v1/rpc/save_academy_progress', {
        method:'POST',body:{expected_version:expected,new_payload:snapshot}
      });
      cloudRevision121 = revision;
      cloudBaseline121 = JSON.stringify(snapshot);
      remote = {revision,payload:snapshot};
      draw('Cloud save synced · revision ' + revision);
    }
    credentials.onsubmit = event => {
      event.preventDefault();
      const signup = event.submitter === register;
      const secret = password.value;
      password.value = '';
      operate(async () => {
        const body = await api(signup ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password', {
          method:'POST',body:{email:email.value.trim(),password:secret}
        });
        if (!body?.access_token) return draw('Check your email to confirm the account, then sign in.');
        cloudSession121 = body;
        cloudRevision121 = cloudBaseline121 = undefined;
        await checkRemote();
      });
    };
    action('Check cloud save', checkRemote);
    action('Save this device to cloud', async () => {
      await checkRemote();
      if (remote && !confirm('Replace your existing cloud save with this device’s progress?')) return;
      await writeCloud(remote?.revision || 0);
    });
    action('Restore cloud save on this device', async () => {
      await checkRemote();
      if (remote) restoreSave121(remote.payload);
    });
    action('Sign out', async () => {
      try { await api('/auth/v1/logout', {method:'POST'}); }
      finally {
        remote = cloudSession121 = cloudRevision121 = cloudBaseline121 = undefined;
        draw();
      }
    });
    clearInterval(cloudTimer121);
    cloudTimer121 = setInterval(() => {
      if (!cloudSession121 || cloudRevision121 === undefined || !navigator.onLine ||
          window.__lsTest || JSON.stringify(snapshot121()) === cloudBaseline121) return;
      operate(async () => {
        try { await writeCloud(cloudRevision121); }
        catch (error) {
          cloudRevision121 = undefined;
          draw('Automatic sync paused. ' + error.message + ' Check both saves before continuing.');
        }
      });
    }, 15000);
    draw();
  }
  let cloudTimer121;

  const handoffKey121 = 'ls121-aviation-handoff';
  const handoff121 = () => JSON.parse(localStorage.getItem(handoffKey121) || '{}');
  const handoffSteps121 = [
    ['Create and transfer a relay requirement', row => row?.inReport],
    ['Post one receipt and leave one open', row => row?.received === 1 && row.canceled === 0 && outstanding9(row) === 1],
    ['Cancel only the remaining balance', row => row?.received === 1 && row.canceled === 1 && outstanding9(row) === 0],
    ['Link a replacement record in AMSRR', (row, replacement) => replacement?.inReport && replacement.sourceDoc === row?.id],
    ['Verify the AMSRR turnover', (row, replacement) => row?.inReport && replacement?.inReport && outstanding9(replacement) > 0]
  ];

  function aviation121() {
    handoffActive121 = false;
    const p = open('Career assignment · Aviation turnover');
    storyCrest(p);
    const watch = handoff121();
    const step = watch.step || 0;
    const legalByTurnover = [
      ['orders','Confirm the authorizing request before creating an official record.'],
      ['statements','Record only the quantity physically received. Preserve the open balance.'],
      ['statements','Keep the cancellation reason and receipt history available to the next watch.'],
      ['property','Document the transfer and link the replacement to its source.'],
      ['statements','Verify both the closed record and linked replacement before signing over.']
    ];
    storyLegalCard(p,legalByTurnover[step] || ['statements','Retain enough evidence for someone else to reconstruct the handoff.']);
    const row = ws8.rows.find(record => record.id === watch.id);
    const replacement = row && ws8.rows.find(record => record.sourceDoc === row.id && record.kind === 'CANN OUT');
    if (step >= handoffSteps121.length) {
      el('p', 'LSC Taylor signed off your turnover. The source and replacement records remain in the training registers.', p);
      showCareerMilestone('Aviation turnover complete');
      return btn(p, 'Open AMSRR', () => workstation8('AMSRR', replacement?.id));
    }
    el('p', [
      'LT Rivera needs two simulated relay kits. Create the assigned training request and transfer it from OOMA to AMSRR.',
      'One of the two kits arrived. Use the recorded requisition to post one receipt and verify the open balance.',
      'The second kit is no longer needed. Cancel the remaining quantity and preserve the original receipt.',
      'A separate simulated transfer requires a replacement. Use CANN OUT on the original record to create the linked requirement.',
      'At turnover, verify that the closed order and open linked replacement both appear in AMSRR.'
    ][step], p);
    const status = el('p', row ? 'Assigned document ' + row.id : 'No training document opened yet.', p);
    status.setAttribute('role','status');
    function register(tab, id) {
      handoffActive121 = true;
      workstation8(tab, id);
    }
    btn(p, row ? 'Open assigned OOMA record' : 'Create assigned OOMA record', () => {
      if (!row) {
        const created = new9({item:'Training relay kit', niin:'TRAIN-121', pn:'KIT-121'}, {qty:2});
        localStorage.setItem(handoffKey121, JSON.stringify({id:created.id, step, best:watch.best || 0}));
        return register('OOMA', created.id);
      }
      register('OOMA', row.id);
    });
    if (row) btn(p, 'Open assigned AMSRR record', () => register('AMSRR', replacement?.id || row.id));
    btn(p, 'Check assignment', () => {
      if (!handoffSteps121[step][1](row, replacement)) {
        status.textContent = handoffSteps121[step][0] + ' before submitting this step.';
        return;
      }
      const best = Math.max(watch.best || 0, step + 1);
      localStorage.setItem(handoffKey121, JSON.stringify({id:row.id, step:step + 1,best}));
      if (best > (watch.best || 0)) reward(75, 'Aviation turnover · ' + handoffSteps121[step][0]);
      aviation121();
      if (step + 1 < handoffSteps121.length) showCareerMilestone('Turnover step complete');
    });
    if (row) btn(p, 'Start a new training record', () => {
      if (!confirm('Start this assignment over? Existing training register records and earned XP will be retained.')) return;
      localStorage.setItem(handoffKey121, JSON.stringify({step:0,best:watch.best || 0}));
      aviation121();
    });
    btn(p, 'Open NAMP reference', () => source121(catalog121.find(entry => entry.id === 'namp')));
  }

  let handoffActive121 = false;
  const close121 = close;
  close = function () {
    handoffActive121 = false;
    close121();
  };
  const workstation121 = workstation8;
  workstation8 = function (tab, id) {
    workstation121(tab, id);
    if (handoffActive121) btn(panel, 'Return to aviation assignment', aviation121);
  };
  const careerBase121 = career11;
  career11 = function () {
    careerBase121();
    storyCrest(panel);
    btn(panel, 'Aviation turnover · OOMA to AMSRR', aviation121);
    storyLegalCard(panel);
    const portrait = el('div', '', panel);
    portrait.className = 'career-portrait';
    portrait.innerHTML = avatar();
    el('p', rank() + ' ' + profile.name + ' · ' + profile.station, portrait);
  };
  tiles[0].onclick = tiles[3].onclick = career11;
  tile11('Aviation turnover', 'Linked OOMA and AMSRR assignment', aviation121);

  avatar = function (allowPreview = false) {
    const name = (String(profile.name || 'SAILOR').includes(',') ? String(profile.name).split(',')[0].trim() : String(profile.name || 'SAILOR').trim().split(/\s+/).at(-1)).replace(/[^\p{L}\p{N} .'-]/gu,'').trim().slice(0,14).toUpperCase();
    const grade = ['SR','SA','SN','LS3','LS2','LS1','LSC','LSCS','LSCM'].indexOf(rank());
    const choice = initialSailorUniform(profile);
    const requested = allowPreview && sailorUniforms.find(uniform => uniform.id === profile.uniformVariant);
    const variant = requested?.id || sailorUniformAtGrade(choice.id,grade+1);
    const portraitGrade = requested ? Math.max(requested.minGrade ?? 1, Math.min(requested.maxGrade ?? 9,grade+1)) : grade+1;
    const original = renderSailorPortrait(profile,variant,portraitGrade);
    const working = variant === 'nwu';
    const tape = !working ? '' : '<g data-placement="nwu-tapes" fill="#273021">' +
      '<rect x="33" y="205" width="48" height="9" rx=".8" fill="#777a5a"/>' +
      '<rect x="111" y="205" width="48" height="9" rx=".8" fill="#777a5a"/>' +
      '<g font-size="5.3" font-weight="700" text-anchor="middle"><text x="57" y="211.6">' + name +
      '</text><text x="135" y="211.6">U.S. NAVY</text></g></g>';
    const servicePortrait = hasTemplateServicePortrait(profile,variant,portraitGrade);
    const badge = renderNavyUniformInsignia(variant,portraitGrade,servicePortrait);
    const award = ['dress-blue','dress-white','jumper-blue','crackerjack'].includes(variant) && JSON.parse(localStorage.getItem(handoffKey121) || '{}').step >= handoffSteps121.length ?
      '<g aria-label="Aviation turnover training ribbon"><rect x="119" y="190" width="15" height="5" fill="#d2a95e"/><path d="M124 190v5m5-5v5" stroke="#324c7c" stroke-width="2"/></g>' : '';
    return original.replace('</svg>', tape + badge + award + '</svg>');
  };

  tiles[1].onclick = nav.children[1].onclick = () => creator();

  const saveKeys121 = [
    'ls-study-v2','ls-rpg-v3','ls-v7-profile','ls8-work','ls11-campaign','ls10-exam',
    'ls10-exam-E4','ls10-exam-E6',fullExamKey121('E5'),fullExamKey121('E6'),'ls74-journal','ls74-reading','ls74-records','ls-publication-packs',
    handoffKey121,...catalog121.map(entry => 'ls121-reader:' + entry.id)
  ];

  function publicationDraftKey121(key) {
    return [...catalog121,blankDD1155].some(entry => key.startsWith('ls121-form-page:' + entry.id + ':')) &&
      /^ls121-form-page:[a-z0-9-]+:[a-f0-9]+:[1-9]\d*$/i.test(key);
  }

  function worksheetKey121(key) {
    return /^ls121-form-worksheet:(?:DD (?:1348-1A|1149|1155|250|200|1384)|SF (?:364|368))$/.test(key);
  }

  function snapshot121() {
    const keys = [...saveKeys121, ...Object.keys(localStorage).filter(key => publicationDraftKey121(key) || worksheetKey121(key)).sort()];
    return {schema:1, saves:Object.fromEntries(keys.map(key => [key, localStorage.getItem(key)]))};
  }

  function validateSave121(backup) {
    if (!backup || backup.schema !== 1 || !backup.saves || Array.isArray(backup.saves)) throw Error('Choose an Academy V12.1 backup.');
    const entries = Object.entries(backup.saves);
    if (JSON.stringify(backup).length > 4000000 || !entries.some(([,value]) => value !== null)) throw Error('Backup is empty or too large.');
    for (const [key, value] of entries) {
      if ((!saveKeys121.includes(key) && !publicationDraftKey121(key) && !worksheetKey121(key)) || (value !== null && typeof value !== 'string')) throw Error('The backup contains an unsupported save entry.');
      if (value === null) continue;
      const data = JSON.parse(value);
      if (!data || typeof data !== 'object') throw Error('Invalid save data in ' + key);
      if (worksheetKey121(key) && (Array.isArray(data) || Object.entries(data).some(([index,value]) =>
        !/^[0-7]$/.test(index) || typeof value !== 'string' || value.length > 160))) {
        throw Error('Invalid practice worksheet.');
      }
      if (publicationDraftKey121(key) && (!Array.isArray(data) || data.some(item =>
        !item || typeof item.value !== 'string' || item.value.length > 160 ||
        ![item.x,item.y].every(value => Number.isFinite(value) && value >= 0 && value <= 98)))) {
        throw Error('Invalid publication form draft.');
      }
      if (key === 'ls8-work' && (!Array.isArray(data.rows) || !Array.isArray(data.log))) throw Error('Invalid training register.');
      if (key === 'ls11-campaign' && !Array.isArray(data)) throw Error('Invalid campaign progress.');
      if (key.startsWith('ls10-exam') && !Array.isArray(data.answers)) throw Error('Invalid exam history.');
    }
  }

  function downloadSave121() {
    const blob = new Blob([JSON.stringify(snapshot121(), null, 2)], {type:'application/json'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'LS-Academy-player-backup.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }

  function restoreSave121(backup) {
    validateSave121(backup);
    if (!confirm('Replace this browser’s Academy progress with the selected save?')) return false;
    const before = snapshot121().saves;
    const entries = Object.entries(backup.saves);
    try {
      for (const [key, value] of entries) {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      }
    } catch (error) {
      for (const [key, value] of entries) localStorage.removeItem(key);
      for (const [key] of entries) if (typeof before[key] === 'string') localStorage.setItem(key, before[key]);
      throw error;
    }
    location.reload();
    return true;
  }

  function personnel121() {
    portal12();
    const p = panel;
    const status = el('p', 'Transfer gameplay and bookmarks between browsers with a save file.', p);
    status.setAttribute('role','status');
    btn(p, 'Export player backup', downloadSave121);
    const input = el('input', '', el('label', 'Restore player backup', p));
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async () => {
      try {
        const file = input.files[0];
        if (!file) return;
        if (file.size > 8000000) throw Error('Backup file is too large.');
        restoreSave121(JSON.parse(await file.text()));
      } catch (error) {
        status.textContent = 'Restore failed. ' + error.message;
      } finally {
        input.value = '';
      }
    };
    cloud121(p);
  }

  [...grid.querySelectorAll('button')].forEach(tile => {
    if (tile.querySelector('strong')?.textContent === 'Personnel access') {
      tile.onclick = personnel121;
      tile.querySelector('small').textContent = 'Profile and saves';
    }
  });
  refresh();
  openStoryReference();

})();










