/* Follow the River: behaviour for the whole site. No libraries, no build step. */
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
root.classList.add('js');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const QS=new URLSearchParams(location.search),SHOT=QS.has('shot');
let L='bn';const bn=()=>L==='bn';
const t=k=>bn()?I18N[k][0]:(EXTRA[L]&&EXTRA[L][k])||I18N[k][1];
const pick=(a,b)=>bn()?a:b,num=n=>{const s=bn()?n.toLocaleString('en-IN'):n.toLocaleString('en-US');return bn()?s.replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]):s};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const P=Object.fromEntries(PL.map(p=>[p[0],p]));const nm=id=>pick(P[id][2],P[id][3]),ty=id=>pick(P[id][4],P[id][5]);
const divn=id=>{const d=DIV.find(d=>d[0]===P[id][1]);return pick(d[1],d[2])};
const FEAT=['cox','sundarbans','ratargul','sajek','paharpur','martin','lalbagh','sixty'];
/* ---------- photos ---------- */
const alt=id=>pick(PHOTO[id][5],PHOTO[id][6]);
const pic=(id,sizes='(max-width:760px) 100vw, 50vw',eager)=>{const p=PHOTO[id];return `<img src="assets/img/${id}.webp" srcset="assets/img/${id}-s.webp 900w, assets/img/${id}.webp 1920w" sizes="${sizes}" width="${p[0]}" height="${p[1]}" alt="${esc(alt(id))}" ${eager||SHOT?'':'loading="lazy"'} decoding="${SHOT?'sync':'async'}">`};
const paint=()=>$$('[data-p]').forEach(e=>e.innerHTML=pic(e.dataset.p));
const credit=id=>{const p=PHOTO[id];return `<a href="${esc(p[4])}" target="_blank" rel="noopener">${esc(p[2])}</a>${p[3]?', '+p[3]:''}`};
const credits=()=>$('#credits').innerHTML=Object.keys(PHOTO).map(k=>`<li>${esc(alt(k))}: ${credit(k)}</li>`).join('');
/* Places without a photo in this repo look one up on Wikimedia Commons, with author and licence. */
const API='https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|size|extmetadata&iiextmetadatafilter=Artist|LicenseShortName&iiurlwidth=1280&generator=search&gsrnamespace=6&gsrlimit=30&gsrsearch=';
const strip=h=>new DOMParser().parseFromString(h||'','text/html').body.textContent.trim().replace(/\s+/g,' ').slice(0,90);
const cache={};const search=async q=>{if(cache[q])return cache[q];const r=await fetch(API+encodeURIComponent(q+' filetype:bitmap filew:>1500'));if(!r.ok)throw Error(r.status);const j=await r.json();
 return cache[q]=Object.values((j.query&&j.query.pages)||{}).sort((a,b)=>a.index-b.index).map(p=>{const i=(p.imageinfo||[])[0];if(!i)return;const m=i.extmetadata||{};return{src:i.thumburl||i.url,page:i.descriptionurl,r:i.width/i.height,by:strip(m.Artist&&m.Artist.value)||'Wikimedia Commons',lic:strip(m.LicenseShortName&&m.LicenseShortName.value)}}).filter(x=>x&&x.r>1.2&&x.r<2.4&&/^(CC|Public|PD|No rest)/i.test(x.lic)).slice(0,10)};
/* ---------- render ---------- */
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;
let car=1,sea=4,dv='khulna',tab=0,still=SHOT||matchMedia('(prefers-reduced-motion: reduce)').matches,sc=0;
function text(){root.lang=L;$$('[data-t]').forEach(e=>{const s=t(e.dataset.t);e.innerHTML=esc(s).replace(/\n/g,'<br>')});$$('[data-ta]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ta)));$('#q').placeholder=t('whereph');
 $('#when').innerHTML=SEAS.map((s,i)=>`<option value="${i}" ${i===sea?'selected':''}>${pick(s[0],s[1])}</option>`).join('');$('#days').innerHTML=[1,3,5,7].map(n=>`<option ${n===3?'selected':''}>${pick(num(n)+' দিন',n+(n>1?' days':' day'))}</option>`).join('');
 $('#still b').textContent=t(still?'moving':'still');$('#langnow').textContent={bn:'বাংলা',en:'English',zh:'中文',ja:'日本語',it:'Italiano',de:'Deutsch'}[L];$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===L));
 scenes();cards();season();mapv();gallery();stats();notes();near();paint();credits();live();$('#mq').innerHTML=(FEAT.concat(['kuakata','sreemangal','kantajew','panam']).map(i=>nm(i)+'<i>~</i>').join('')).repeat(2);title()}
const title=()=>document.title=(location.hash==='#/pass'?t('s1')+' | ':'')+t('brand');
function cards(){$('#cards').innerHTML=FEAT.map((id,i)=>`<button class="pc" data-i="${i}" data-place="${id}"><span class="ph">${pic(id)}</span><span class="cap"><b>${nm(id)}</b><span>${divn(id)}, ${ty(id)}</span></span></button>`).join('');place()}
function place(){const n=FEAT.length;$$('#cards .pc').forEach((c,i)=>{let d=((i-car)%n+n)%n;if(d>n/2)d-=n;c.style.setProperty('--d',d);c.style.setProperty('--a',Math.abs(d));c.classList.toggle('on',d===0);c.tabIndex=Math.abs(d)<2?0:-1;c.setAttribute('aria-hidden',Math.abs(d)>1)});$('#count').textContent=num(car+1)+' / '+num(n)}
const move=d=>{car=(car+d+FEAT.length)%FEAT.length;place()};
function season(){const s=SEAS[sea];$('#chips').innerHTML=SEAS.map((x,i)=>`<button class="chip" aria-pressed="${i===sea}" data-sea="${i}">${pick(x[0],x[1])}</button>`).join('');const pn=$('#seaimg');const old=$('.ph',pn);const e=document.createElement('div');e.className='ph in';e.innerHTML=pic(s[6]);pn.append(e);if(old)setTimeout(()=>old.remove(),still?0:700);
 $('#seatext').innerHTML=`<h3>${pick(s[0]+': '+s[2],s[1]+': '+s[3])}</h3><p>${pick(s[4],s[5])}</p>`+s[7].map(p=>`<button class="lnk" data-place="${p}">${ic('right')}${nm(p)}</button>`).join('')}
function mapv(){$('#bd').innerHTML=DIV.map(d=>{const m=MAP[d[0]];return `<g role="button" tabindex="0" data-div="${d[0]}" aria-pressed="${d[0]===dv}" aria-label="${pick(d[1],d[2])}"><path d="${m.d}"/><text x="${m.c[0]}" y="${m.c[1]}">${pick(d[1],d[2])}</text><text x="${m.c[0]}" y="${m.c[1]+20}">${num(PL.filter(p=>p[1]===d[0]).length)}${t('spots')}</text></g>`}).join('');
 const l=LEAD[dv],h=$('#dlead');h.classList.toggle('none',!l);if(l)h.innerHTML=pic(l);
 $('#plist').innerHTML=PL.filter(p=>p[1]===dv).map(p=>`<button class="row" data-place="${p[0]}"><span><b>${nm(p[0])}</b><small>${ty(p[0])}</small></span>${ic('right')}</button>`).join('')}
function gallery(){const n=innerWidth<=980?2:4,c=Array.from({length:n},()=>[]),h=Array(n).fill(0);GALLERY.forEach(id=>{const p=PHOTO[id],r=Math.min(1.3,Math.max(.66,p[1]/p[0])),k=h.indexOf(Math.min(...h));h[k]+=r;c[k].push(`<button class="g" data-zoom="${id}" data-c="${esc(alt(id))}" aria-label="${esc(alt(id))}"><span class="ph" style="aspect-ratio:1/${r.toFixed(3)}">${pic(id,'(max-width:980px) 50vw, 25vw')}</span></button>`)});$('#cols').innerHTML=c.map((x,i)=>`<div class="col" style="--s:${[-46,34,-18,52][i]}">${x.join('')}</div>`).join('')}
function scenes(){$('#scenes').innerHTML=SCENES.map(s=>`<div class="scene">${pic(s[0],'100vw',1)}</div>`).join('');$('#jt').innerHTML=`<div><h1>${t('h1')}</h1><p class="lead">${bn()||L==='en'?t('hero2'):t('lead')}</p></div>`+SCENES.slice(1).map(s=>`<div><h2><small>${pick(s[1],s[3])}</small>${pick(s[2],s[4])}</h2></div>`).join('');$('#rail').innerHTML=SCENES.map((s,i)=>`<button class="stop" data-stop="${i}">${pick(s[2],s[4])}</button>`).join('');setScene(sc,1)}
function setScene(i,force){if(i===sc&&!force&&!still)return;sc=i;$$('#jt>div').forEach((e,k)=>e.classList.toggle('on',k===i));$$('.stop').forEach((e,k)=>e.setAttribute('aria-current',k===i));if(still){$$('.scene').forEach((e,k)=>{e.style.setProperty('--in',k<=i?1:0);e.style.setProperty('--out',0)});$$('.stop').forEach((e,k)=>e.style.setProperty('--f',k<=i?1:0))}}
function live(){const d=new Date,m=d.getMonth()+1,o=m>10||m<3||(m===3&&d.getDate()<=15);$('#live').textContent=t(o?'open1':'open0');$('#live').classList.toggle('off',!o)}
function stats(){$('#n1').textContent=num(585145);$('#n2').textContent=num(194609);$('#n3').textContent=pick('+৪৪.৪%','+44.4%');$('#bars').innerHTML=CTY.map(c=>`<li><span>${pick(c[0],c[1])}</span><i style="--w:${c[2]/CTY[0][2]*100}%"></i><b>${num(c[2])}</b></li>`).join('')}
function notes(){$$('[data-tab]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.tab===tab));$('#notes').innerHTML=NOTE[tab].map(n=>`<div class="note"><b>${pick(n[0],n[1])}</b><span>${pick(n[2],n[3])}</span></div>`).join('')}
function near(){$('#near').innerHTML=['cox','sajek'].map(id=>`<button class="pc flat" data-place="${id}"><span class="ph">${pic(id)}</span><span class="cap"><b>${nm(id)}</b><span>${divn(id)}, ${ty(id)}</span></span></button>`).join('')}
/* ---------- place dialog ---------- */
const dlg=$('#dlg');let dk=0;
const shell=(media,body)=>{dlg.innerHTML=`${media}<div class="dtx">${body}</div>`;if(!dlg.open)dlg.showModal()};
function zoom(id){++dk;const i=GALLERY.indexOf(id),n=GALLERY.length;shell(`<div class="dph"><div class="ph">${pic(id,'100vw',1)}</div></div>`,`<h2>${esc(alt(id))}</h2><p class="small">${pick('ছবি','Photo')}: ${credit(id)}</p><div class="btns"><button class="btn sec" data-zoom="${GALLERY[(i-1+n)%n]}">${ic('left')}${t('prev')}</button><button class="btn sec" data-zoom="${GALLERY[(i+1)%n]}">${t('next')}${ic('right')}</button><button class="btn pri" data-close>${t('close')}</button></div>`)}
async function openPlace(id){const key=++dk,has=PHOTO[id];shell(`<div class="dph"><div class="ph">${has?pic(id,'100vw',1):art(P[id][7])}</div></div>`,`<h2>${nm(id)}</h2><p>${divn(id)}, ${ty(id)}</p><p id="dcr" class="small">${has?pick('ছবি','Photo')+': '+credit(id):t('loading')}</p><div class="btns">${id==='martin'?`<button class="btn sec" data-svc="s1">${t('s1')}</button>`:''}${has?'':`<button class="btn sec" id="dnx">${t('next')}${ic('right')}</button>`}<button class="btn pri" data-close>${t('close')}</button></div>`);
 if(has)return;let o=[],i=0;const show=()=>{const p=o[i],h=$('.dph .ph',dlg);let im=$('img',h);if(!im){im=new Image;h.append(im)}im.src=p.src;im.alt=nm(id);$('#dcr').innerHTML=`${pick('ছবি','Photo')} ${num(i+1)} / ${num(o.length)}: <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a>, ${esc(p.lic)}`};
 $('#dnx').onclick=()=>{if(o.length){i=(i+1)%o.length;show()}};try{o=await search(P[id][6])}catch{}if(key!==dk)return;o.length?show():$('#dcr').textContent=t('noph')}
function openInfo(k){++dk;dlg.innerHTML=`<div class="dtx"><h2>${t(k)}</h2><p>${t('proto')}</p><div class="btns"><a class="btn pri" href="https://tourismboard.gov.bd/" target="_blank" rel="noopener">${t('official')}</a><button class="btn sec" data-close>${t('close')}</button></div></div>`;dlg.showModal()}
/* ---------- search ---------- */
function find(e){e.preventDefault();const q=$('#q').value.trim().toLowerCase(),out=$('#hits');const sv=['s1','s2','s3','s4','s5','s6'].filter(k=>I18N[k].concat(I18N[k+'s']).some(x=>x.toLowerCase().includes(q)));
 const s=SEAS[+$('#when').value];let pl=q?PL.filter(p=>[p[2],p[3],p[4],p[5],divn(p[0])].concat(DIV.find(d=>d[0]===p[1]).slice(1,3)).some(x=>x.toLowerCase().includes(q))):s[7].map(i=>P[i]);
 const h=(q?sv.map(k=>`<button class="hit" data-svc="${k}">${ic('ticket')}${t(k)}</button>`):[]).concat(pl.slice(0,8).map(p=>`<button class="hit" data-place="${p[0]}">${ic('map')}${nm(p[0])}</button>`));out.innerHTML=h.length?h.join(''):`<p>${t('none')}</p>`;out.hidden=false}
function service(k){if(dlg.open)dlg.close();if(k==='s1')location.hash='#/pass';else if(k==='s5')go('map');else openInfo(k)}
const go=id=>{if(location.hash==='#/pass'){location.hash='#/';setTimeout(()=>go(id),60);return}$('#'+id).scrollIntoView({behavior:still?'auto':'smooth'})};
/* ---------- routing, motion ---------- */
function route(){const p=location.hash==='#/pass';$('#home').hidden=p;$('#pass').hidden=!p;$('#nav').classList.remove('open');scrollTo(0,0);title();river();seen()}
function river(){const m=$('main:not([hidden])'),s=$('.river',m);if(!s)return;const W=m.clientWidth,top=s.getBoundingClientRect().top-m.getBoundingClientRect().top;s.style.height="0";const H=m.offsetHeight-top;if(!W)return;const mb=W<760,n=mb?8:5,st=H/n;let x=W*.86,d=`M${x} 0`;for(let i=0;i<n;i++){const nx=i%2?W*.88:W*.1;d+=`C${x} ${st*(i+.5)} ${nx} ${st*(i+.5)} ${nx} ${st*(i+1)}`;x=nx}s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';const p=$('path',s);p.setAttribute('d',d);p.setAttribute('stroke-width',mb?46:120);const l=p.getTotalLength();p.style.strokeDasharray=l;s._l=l;scrolls()}
function scrolls(){const m=$('main:not([hidden])'),s=$('.river',m);if(s&&s._l){const r=s.getBoundingClientRect(),k=still?1:Math.min(1,Math.max(0,(innerHeight*.85-r.top)/r.height));$('path',s).style.strokeDashoffset=s._l*(1-k)}
 if($('#home').hidden)return;
 const pr=$('#pin').getBoundingClientRect();$('#pin').style.setProperty('--lift',SHOT?0:Math.max(0,Math.min(200,pr.bottom-innerHeight))+'px');
 if(!still){const j=$('#journey').getBoundingClientRect(),q=Math.min(1,Math.max(0,-j.top/(j.height-innerHeight)))*3.35;$$('.scene').forEach((e,i)=>{const k=i?Math.min(1,Math.max(0,(q-(i-1)-.35)/.65)):1;e.style.setProperty('--in',i?k*k*(3-2*k):1);e.style.setProperty('--out',Math.min(1,Math.max(0,(q-i-.35)/.65)))});$$('.stop').forEach((e,i)=>e.style.setProperty('--f',i?Math.min(1,Math.max(0,(q-(i-1)-.35)/.65)):1));setScene(Math.min(3,Math.floor(q+.32)))}
 const mid=e=>{const r=$(e).getBoundingClientRect();return Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/(innerHeight/2+r.height/2)))};if(!still){$('#cols').style.setProperty('--g',mid('#cols'));$('#wild').style.setProperty('--w',mid('#wild'))}else $('#cols').style.setProperty('--g',0)}
let tick=0;addEventListener('scroll',()=>{if(!tick){tick=1;requestAnimationFrame(()=>{tick=0;scrolls()})}},{passive:true});
let io;function seen(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e))}
function motion(v){still=v;root.classList.toggle('still',v);$('#still b').textContent=t(v?'moving':'still');$('#still').setAttribute('aria-pressed',v);setScene(v?sc:0,1);river();scrolls()}
let msg;function status(s){const e=$('#toast');e.textContent=s;e.classList.add('on');clearTimeout(msg);msg=setTimeout(()=>e.classList.remove('on'),4500)}
let fs=1;function size(d){fs=Math.min(1.3,Math.max(.9,+(fs+d).toFixed(1)));root.style.fontSize=fs*100+'%';setTimeout(river,50)}
function speak(){const S=window.speechSynthesis;if(!S)return status(t('novoice'));if(S.speaking){S.cancel();return}const code={bn:'bn',en:'en',zh:'zh',ja:'ja',it:'it',de:'de'}[L],v=S.getVoices().find(v=>v.lang.toLowerCase().startsWith(code));if(!v&&S.getVoices().length)return status(t('novoice'));const u=new SpeechSynthesisUtterance($$('h1,h2,.lead',$('main:not([hidden])')).map(e=>e.textContent).join('। '));u.lang=v?v.lang:code;if(v)u.voice=v;S.speak(u)}
/* ---------- events ---------- */
document.addEventListener('click',e=>{const c=s=>e.target.closest(s);let b;if(!c('#search')||c('.hit'))$('#hits').hidden=true;
 if(b=c('[data-lang]')){L=b.dataset.lang;$('#langs').hidden=true;$('#langbtn').setAttribute('aria-expanded',false);text();motion(still);setTimeout(river,50);return}
 if(c('#langbtn')){const o=$('#langs').hidden;$('#langs').hidden=!o;$('#langbtn').setAttribute('aria-expanded',o);return}$('#langs').hidden=true;
 if(b=c('#cards .pc')){const i=+b.dataset.i;if(i!==car){car=i;place();return}}
 if(b=c('[data-place]'))return openPlace(b.dataset.place);if(b=c('[data-svc]'))return service(b.dataset.svc);
 if(b=c('[data-go]')){$('#nav').classList.remove('open');e.preventDefault();return go(b.dataset.go)}if(b=c('[data-sea]')){sea=+b.dataset.sea;season();return}
 if(b=c('[data-div]')){dv=b.dataset.div;mapv();return}if(b=c('[data-tab]')){tab=+b.dataset.tab;notes();return}if(c('[data-close]')||e.target===dlg)return dlg.close();
 if(b=c('[data-info]'))return openInfo(b.dataset.info);if(b=c('[data-zoom]'))return zoom(b.dataset.zoom);if(b=c('[data-stop]')){const i=+b.dataset.stop;if(still)setScene(i);else{const j=$('#journey');scrollTo({top:j.offsetTop+(j.offsetHeight-innerHeight)*(i/3.35+(i?.01:0)),behavior:'smooth'})}}});
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);$('#stage').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
let sx=null;$('#stage').addEventListener('pointerdown',e=>sx=e.clientX);addEventListener('pointerup',e=>{if(sx!==null){const d=e.clientX-sx;sx=null;if(Math.abs(d)>45)move(d<0?1:-1)}});
$('#search').onsubmit=find;addEventListener('keydown',e=>{if(e.key==='Escape')$('#hits').hidden=true});$('#still').onclick=()=>motion(!still);$('#minus').onclick=()=>size(-.1);$('#plus').onclick=()=>size(.1);$('#con').onclick=e=>{const v=root.classList.toggle('hc');e.currentTarget.setAttribute('aria-pressed',v)};$('#speak').onclick=speak;$('#burger').onclick=()=>$('#nav').classList.toggle('open');
$('#bd').addEventListener('keydown',e=>{const g=e.target.closest('[data-div]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();dv=g.dataset.div;mapv();$(`#bd [data-div=${dv}]`).focus()}});
addEventListener('hashchange',()=>document.startViewTransition&&!still?document.startViewTransition(route):route());let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{river();const n=innerWidth<=980?2:4;if($$('.col').length!==n)gallery()},120)});
if(SHOT)root.classList.add('shot',...(innerWidth<760?['m']:[]));
text();motion(still);route();document.fonts&&document.fonts.ready.then(river);
