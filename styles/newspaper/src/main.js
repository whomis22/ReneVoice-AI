const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,main=$("roll");
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const sheets=$$(".sheet"),two=n=>n.toLocaleString("en-US");
root.dataset.edition=store("rv-ed")||(matchMedia("(prefers-color-scheme: dark)").matches?"night":"day");
let motion=!matchMedia("(prefers-reduced-motion: reduce)").matches&&store("rv-mo")!="off";

/* ---- content ---- */
$("date").textContent=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).replace(",","");$("yr").textContent=new Date().getFullYear();
$("mail").textContent=CONFIG.email;$("mail").href="mailto:"+CONFIG.email;$$("[data-book]").forEach(a=>{a.href=CONFIG.booking;a.target="_blank";a.rel="noopener"});
$("idx").innerHTML=sheets.map((s,i)=>`<li><a href="#${s.id}">${s.dataset.name}</a><i></i><b>${i==sheets.length-1?"Last":i+1}</b></li>`).join("")+`<li><a data-x href="${CONFIG.booking}" target="_blank" rel="noopener">Book a call</a><i></i><b>☞</b></li>`;
$("works").innerHTML=DATA.works.map(w=>`<a class="s2 work" href="${CONFIG.portfolio}${w[0]}.html" target="_blank" rel="noopener"><span class="shot" style="display:block"><canvas data-photo="${w[0]}" data-ar=".625"></canvas><img src="${IMG[w[0]]}" alt="${w[1]} example website"></span><h3 class="hed h2">${w[1]}</h3><p><span class="dl">${w[2]}.</span> ${w[3]}</p><p class="lk ag" style="margin-top:.5rem;text-decoration:underline">Open the example ☞</p></a>`).join("");
$("menu").innerHTML=DATA.menu.map((m,i)=>`<li><span class="ag">No. ${i+1}</span><div><h4 class="hed h2">${m[0]}</h4><p>${m[2]}</p></div><span class="pr${m[1][0]=="$"?"":" ag"}">${m[1]}</span></li>`).join("");
$("steps").innerHTML=DATA.steps.map((s,i)=>`<li class="stp"><div class="ld s6" style="grid-column:1/-1"><i></i></div><span class="n">${i+1}</span><h3 class="hed h1">${s[0]}</h3><p>${s[1]}</p></li>`).join("");
$("coupons").innerHTML=DATA.plans.map(p=>`<article class="s2 coupon" data-id="${p.id}"><span class="lb">${p.k}</span><span class="hed p">${p.p}</span><h3 class="hed h2">${p.n}</h3><ul class="ag">${p.f.map(f=>`<li>${f}</li>`).join("")}</ul><button class="btn o" aria-pressed="false">✂ Cut out</button></article>`).join("");
$("terms").textContent=DATA.terms;$("qa").innerHTML=[0,1].map(k=>`<div class="s3">${DATA.qa.filter((_,i)=>i%2==k).map(q=>`<details><summary><span class="hed h3">${q[0]}</span><i></i></summary><p>${q[1]}</p></details>`).join("")}</div>`).join("");
const REG=`<svg class="reg" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor"/><path d="M10 0v20M0 10h20" fill="none" stroke="currentColor"/></svg>`;
sheets.forEach((s,i)=>{s.style.setProperty("--plate",`var(--${s.dataset.plate})`);const last=i==sheets.length-1;
 s.querySelector("[data-top]").innerHTML=`<nav class="cbar lb" aria-label="Pages">${sheets.map((t,j)=>`<a href="#${t.id}"${i==j?' aria-current="page"':""} aria-label="${t.dataset.name}"><canvas data-pat="${i==j?"solid":"dots"}" data-c="${t.dataset.plate}"></canvas><span>${t.dataset.name}</span></a>`).join("")}</nav>${REG}`;
 s.insertAdjacentHTML("beforeend",`<i class="crop l"></i><i class="crop r"></i>`);if(i)$$(".crop",s).forEach(c=>c.style.top="5.6rem");
 const f=s.querySelector("[data-folio]");if(f)f.innerHTML=`<a href="#front" aria-label="ReneVoice AI, front page">${WM}</a><span>${last?"Last page":"Page "+(i+1)} · ${s.dataset.name}</span><a class="lk" href="#front">☜ Front page</a>`;
 const c=s.querySelector("[data-cut]");if(c){c.className="cut";c.innerHTML=`<i class="gap" hidden></i><span class="lb">Cut</span><u></u>${REG}<u></u><span class="lb">${last?"Last page":"Page "+(i+1)} ${s.dataset.name}</span>`;if(c.dataset.cut=="snip"){c.querySelector(".gap").hidden=false;c.insertAdjacentHTML("beforeend",`<svg class="snip" viewBox="0 0 46 30" hidden><g class="u"><path d="M17 16 45 11 44 14 20 19z"/><path fill-rule="evenodd" d="M12 15a6 6 0 1 0 3 8l6-5-3-4zM9 17a3.4 3.4 0 1 1-1 7 3.4 3.4 0 0 1 1-7z"/></g><g class="v"><path d="M17 14 45 19 44 16 20 11z"/><path fill-rule="evenodd" d="M12 15a6 6 0 1 1 3-8l6 5-3 4zM9 13a3.4 3.4 0 1 0-1-7 3.4 3.4 0 0 0 1 7z"/></g></svg>`)}}
});
$("clist").innerHTML=sheets.map((s,i)=>`<li style="--n:${i};--plate:var(--${s.dataset.plate})"><a href="#${s.id}"><span class="lb">${i==sheets.length-1?"Last page":"Page "+(i+1)}</span><i></i><span class="hed">${s.dataset.name}</span><em>${s.dataset.hed}</em></a></li>`).join("");

/* ---- type fitted to its column ---- */
function fit(){$$("[data-fit]").forEach(e=>{const p=e.closest(".ph")||e.parentElement,g=getComputedStyle(e.parentElement);let w=e.parentElement.clientWidth-parseFloat(g.paddingLeft)-parseFloat(g.paddingRight);if(p.matches(".ph")){const c=getComputedStyle(p).gridTemplateColumns.split(" ");w=parseFloat(c[0])}e.style.fontSize="100px";const n=e.getBoundingClientRect().width;e.style.fontSize=Math.floor(w/n*99.2*10)/10+"px"})}

/* ---- pictures ---- */
const photo={};const live=new Set();
function draw(cv,t){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const n=cv.dataset.ht||cv.dataset.photo,r=cv.getBoundingClientRect(),aim=motion?cl((innerHeight-r.top)/(innerHeight+r.height)*1.15):1,q=cv._q=motion&&cv._q!=null?cv._q+(aim-cv._q)*.14:aim;
 if(cv.dataset.photo){const im=photo[n];if(im)halftone(cv,(c,w,h)=>c.drawImage(im,0,0,im.width,im.height,0,0,w,h),{w,h,p:w>380?4.2:3.4});return}
 halftone(cv,SCN[n],{w,h,p:w*h>150000?5.4:w<500&&h>200?3.6:4.6,t,q:n=="shop"||n=="paste"?cl(q*1.25-.12):q,spot:SPOT[n]})}
function pattern(cv){const d=2,w=cv.clientWidth||52,h=cv.clientHeight||24;cv.width=w*d;cv.height=h*d;const c=cv.getContext("2d");c.scale(d,d);c.fillStyle=css("paper");c.fillRect(0,0,w,h);c.fillStyle=css(cv.dataset.c);if(cv.dataset.pat=="solid")c.fillRect(0,0,w,h);else{c.beginPath();for(let y=1.5;y<h;y+=3)for(let x=1.5;x<w;x+=3){c.moveTo(x+1.15,y);c.arc(x,y,1.15,0,TAU)}c.fill()}}
function pictures(){$$("canvas[data-pat]").forEach(pattern);$$("canvas[data-ht],canvas[data-photo]").forEach(c=>{c.style.width="100%";const w=c.clientWidth;c.style.height=(c.dataset.ar?Math.round(w*c.dataset.ar):Math.min(+c.dataset.h,w*.7)|0)+"px";draw(c,c._t||1)})}
const pio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?live.add(e.target):live.delete(e.target)),{rootMargin:"60px"});

/* ---- the roll: scroll position to paper position. Each segment holds the page while the press takes over ---- */
let segs=[],P=0,off=0,cur=null,prog=0,H=0;
function map(y){let o=0;for(const s of segs){const a=s.at+o;if(y<a)break;if(y<a+s.len){const p=(y-a)/s.len;return{P:s.at+s.adv*s.run(p),seg:s,p}}o+=s.len-s.adv}return{P:y-o,seg:null,p:0}}
function toY(p){let o=0;for(const s of segs){if(p<=s.at)break;if(p<s.at+s.adv)return s.at+o+s.len;o+=s.len-s.adv}return p+o}
const topOf=e=>e.getBoundingClientRect().top-main.getBoundingClientRect().top;
function plan(){H=innerHeight;segs=[];if(motion&&Press.ok){const mk=(id,at,adv,len,run)=>segs.push({id,at,adv,len,run,lo:0});
  const c=topOf($("fold"))+12;mk("fold",Math.max(1,c-H+50),H*.5,H*1.9,p=>sm(.3,.92,p));segs[0].crease=c;
  for(const id of["process","contact"]){const t=topOf($(id));mk("run",t-H,H,H*2,p=>sm(.16,.86,p))}}
 $("room").style.height=segs.reduce((a,s)=>a+s.len-s.adv,0)+"px";loaded=null;reelc=null}
let loaded=null;
function texture(k,y0,y1){if(loaded==k.key)return;const w=Press.W,d=Math.min(devicePixelRatio||1,2),sc=Math.min(d,Press.max()/(y1-y0),Press.max()/w);Press.load(Painter.paint(y0,y1,sc));loaded=k.key;k.t0=y0;k.t1=y1}
function roll(s,p){s.key=s.id+Math.round(s.at);const W=Press.W,D=Press.dist(),b=sm(0,.3,p)*(1-sm(.72,1,p)),sc=s.at+s.adv*s.run(p)+Press.H/2;
 if(s.id=="fold"){texture(s,Math.max(0,s.at-H*.1),s.crease+H*1.5);const th=Math.PI*(1-sm(.24,.74,p)),pos=[-W*.42*b,-H*.1*b,D*(1+.62*b)],lk=[W*.03*b,-H*.1*b,0];Press.draw({sc,cam:Press.cam(pos,lk,.05*b),room:b,t0:s.t0,t1:s.t1,lo:s.t0,hi:s.t1,fold:{c:s.crease-sc,th,len:H*1.45}})}
 else{texture(s,s.at-H*.35,s.at+H*2.3);const e=Math.sin(p*Math.PI),pos=[W*.1*b*Math.cos(p*3),H*(.3*b*(1-p*1.1)),D*(1+.75*b)],lk=[0,H*.1*b,0];Press.draw({sc,cam:Press.cam(pos,lk,-.02*e*b),room:b,t0:s.t0,t1:s.t1})}}

/* ---- opening run ---- */
let intro=null;
function startIntro(){if(!motion||!Press.ok){root.classList.remove("cover");return}Press.size();const k={key:"intro"};const m=map(scrollY);if(m.seg){root.classList.remove("cover");return}P=m.P;const end=main.scrollHeight;texture(k,P,Math.min(end,P+H*2.6));intro={t:0,k,P,last:null,prev:null};root.classList.add("rolling");root.classList.remove("cover")}
function endIntro(){if(!intro)return;intro=null;loaded=null;root.classList.remove("rolling");warm()}
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function runIntro(dt){const o=intro;o.t+=Math.min(dt,.05);const T=5.2,t=cl(o.t/T),W=Press.W,h=Press.H,D=Press.dist(),{a,R,L}=Press.geo(),S=Math.max(W,h*.75);
 const K=[[0,S*.04,a+R+h*.1,-L*.12,0,a+R,-L,0],[.3,-S*.72,a+h*.42,S*.95,S*.05,a-h*.28,-L*.14,.06],[.62,-S*.16,h*.12,D*1.75,0,h*.04,0,.03],[.86,0,0,D*1.03,0,0,0,0],[1,0,0,D,0,0,0,0]];
 let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[Math.max(0,i-1)],B=K[i],C=K[i+1],E=K[Math.min(K.length-1,i+2)],f=sm(0,1,(t-B[0])/(C[0]-B[0]));const q=i?f:(t/C[0]);const v=B.map((_,j)=>i>=2?mix(B[j],C[j],f):cr(A[j],B[j],C[j],E[j],q));
 const go=h*17,ease=x=>1-Math.pow(1-x,2.5),sc=o.P+h/2-go*(1-ease(cl(t/.9)));const blur=o.prev==null?h*.3:Math.min(h*.5,Math.abs(sc-o.prev)/Math.max(dt,.008)*.016);o.prev=sc;
 Press.draw({sc,cam:Press.cam(v.slice(1,4),v.slice(4,7),v[7]),room:1-sm(.74,.97,t),blur:blur<3?0:blur,t0:o.k.t0,t1:o.k.t1});if(t>=1)endIntro()}

/* ---- the reels: the Work page curls round a roller at the head and foot of the screen ---- */
const reels=["top","bottom"].map(k=>{const c=document.createElement("canvas");c.className="reel";document.body.append(c);return{k,c}});let reelc=null;const RH=86,BAR=36;
function curl(){const s=$("work"),a=s.offsetTop,b=a+s.offsetHeight,on=motion&&!intro&&!cur&&innerWidth>767;const kt=on?sm(40,260,P-a)*sm(0,160,b-P-60):0,kb=on?sm(0,200,P+H-a-260)*sm(-40,160,b-P-H+60):0;
 if((kt||kb)&&!reelc)reelc=Painter.paint(a-60,b+60,Math.min(devicePixelRatio||1,1.5));
 reels.forEach(({k,c})=>{const q=k=="top"?kt:kb;if(q<.02){c.style.visibility="hidden";return}const W=main.clientWidth,h=Math.round(RH*q),d=Math.min(devicePixelRatio||1,1.5),z=reelc.width/W;c.style.visibility="visible";const w=Math.round(W*d),hh=Math.round(RH*d);if(c.width!=w||c.height!=hh){c.width=w;c.height=hh;c.style.width=W+"px";c.style.height=RH+"px"}c.style[k]=k=="top"?0:BAR+"px";
  const x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,RH);const inner=k=="top"?P+h:P+H-BAR-h;
  x.fillStyle="#151312";x.fillRect(0,k=="top"?0:RH-h,W,h);const st=1/d*1.5;for(let i=0;i<h;i+=st){const th=Math.asin(cl((i+st)/h)),src=h*th,zz=h*(1-Math.cos(th)),sw=W*(1-zz*zz/(h*h)*.032),o=i;const sy=k=="top"?inner-src:inner+src,y=k=="top"?h-o-st:RH-h+o;
   x.drawImage(reelc,0,Math.max(0,(sy-(a-60))*z),reelc.width,Math.max(1,st*z),(W-sw)/2,y,sw,st+.5);x.fillStyle=`rgba(16,14,12,${(1-Math.cos(th))*.78})`;x.fillRect((W-sw)/2,y,sw,st)}})}

/* ---- words stamped on as they come up the page ---- */
const INK=["cyan","mag","yel","ink"];let inkN=0;
function stamp(e){e.classList.remove("wait");if(cur||intro||!motion||e._s)return;e._s=1;const html=e.innerHTML,ws=[];const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType==3&&c.data.trim()){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const s=document.createElement("span");s.className="st";s.textContent=t;ws.push(s);f.append(s)});c.replaceWith(f)}else if(c.nodeType==1&&!/^(svg|canvas)$/i.test(c.tagName))walk(c)});
 if(e.querySelector("canvas,svg,input"))return;walk(e);const g=Math.min(.045,.75/ws.length),k=INK[inkN++%4];ws.forEach((s,i)=>{s.style.setProperty("--at",(i*g).toFixed(3)+"s");s.style.setProperty("--k",`var(--${INK[(INK.indexOf(k)+(i>>2))%4]})`)});setTimeout(()=>{e.innerHTML=html},600+ws.length*g*1000)}
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;sio.unobserve(e.target);const t=e.target;if(t.matches(".wait"))stamp(t);else if(t.matches(".slab")){if(motion&&!cur&&!intro){t.classList.add("blk");setTimeout(()=>t.classList.remove("blk"),760)}}else if(t.matches(".pc1,.pc2,.pc3")){if(motion&&!cur&&!intro)t.classList.add("drop")}else t.classList.add("on")}),{rootMargin:"0px 0px -7% 0px",threshold:.01});
function arm(){const F=innerHeight*1.02;$$(".sheet:not([data-still]) :is(p,h3,h4,figcaption,dd,blockquote,.figs b,.figs .lb,.menu .pr)").forEach(e=>{if(e._s||e.closest("#said,.note,.coupon,details,.end,form")||e.querySelector("p,h3,h4,dd,dl,svg"))return;if(motion&&e.getBoundingClientRect().top>F)e.classList.add("wait");sio.observe(e)});$$(".sheet .slab,.pc1,.pc2,.pc3").forEach(e=>{if(e.getBoundingClientRect().top>F)sio.observe(e)});$$(".wavy,.pen").forEach(e=>{e.querySelector("svg").parentElement.classList.add("draw");sio.observe(e)});$$(".stp").forEach(e=>sio.observe(e))}

/* ---- each frame ---- */
let lenis=null,lt=0,ly=scrollY,vel=0,mis=0,frame=0;
function warm(){/* paint the next stretch of paper before it is needed */if(!motion||!Press.ok||cur||intro)return;const s=segs.find(s=>P<s.at&&s.at-P<H*1.6)||segs.slice().reverse().find(s=>P>=s.at+s.adv&&P-s.at-s.adv<H*1.2);if(s&&loaded!=(s.id+Math.round(s.at)))roll(s,0)}
function step(t){requestAnimationFrame(step);const dt=Math.min(.1,(t-lt)/1000||.016);lt=t;lenis&&lenis.raf(t);const y=Math.max(0,scrollY);vel=mix(vel,(y-ly)/dt,.35);ly=y;
 const m=map(y);P=m.P;const o=Math.round((y-P)*100)/100;if(o!=off){off=o;main.style.transform=o?`translateY(${o}px)`:""}
 if(m.seg!=cur){cur=m.seg;if(cur)intro=null;root.classList.toggle("rolling",!!cur||!!intro)}
 if(cur){Press.size();roll(cur,m.p)}else if(intro){Press.size();runIntro(dt)}
 curl();
 const k=motion&&!cur&&!intro?Math.round(cl((Math.abs(vel)-500)/3800)*12)/2:0;if(k!=mis){mis=k;root.style.setProperty("--mx",k*.8+"px");root.style.setProperty("--my",-k+"px");root.style.setProperty("--mo",k?"80%":"0%")}
 frame++;if(motion&&!cur&&!intro&&frame%3==0&&!document.hidden)live.forEach(c=>{if(c.dataset.ht){c._t=t/1000;draw(c,c._t)}});
 if(motion){const c=document.querySelector('[data-cut="snip"]'),r=c.getBoundingClientRect(),p=cl((innerHeight*.92-r.top)/(innerHeight*.72)),s=c.querySelector(".snip");if(r.top>-60&&r.top<innerHeight+60){s.removeAttribute("hidden");s.style.transform=`translateX(${p*r.width}px)`;const g=Math.abs(Math.sin(p*46))*17;s.querySelector(".u").style.transform=`rotate(${g*.5}deg)`;s.querySelector(".v").style.transformOrigin="20px 15px";s.querySelector(".v").style.transform=`rotate(${-g*.5}deg)`;c.querySelector(".gap").style.transform=`scaleX(${Math.max(0,p-.012)})`}}
 if(frame%6==0)bar();if(frame%20==0&&Math.abs(vel)<2500)warm()}
let shown=-1;
function bar(){const mid=P+innerHeight*.45;let i=0;sheets.forEach((s,j)=>{if(s.offsetTop<=mid)i=j});const s=sheets[i],q=cl((P-s.offsetTop)/Math.max(1,s.offsetHeight-innerHeight));$("ru").style.transform=`scaleX(${q})`;$("rt").textContent=intro||cur?(cur&&cur.id=="fold"?"Unfolding":"On the press"):i==0?(P+H*.5<topOf($("fold"))?"Above the fold":"Below the fold"):Math.round(q*100)+"% read";
 if(i!=shown){shown=i;$("cn").textContent=innerWidth<768?s.dataset.name:(i==sheets.length-1?"Last page":"Page "+(i+1))+" · "+s.dataset.name;$("cp").style.background=`var(--${s.dataset.plate})`;$$("#clist a").forEach((a,j)=>j==i?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"))}}

/* ---- controls ---- */
function go(id,now){const e=$(id);if(!e)return;const y=toY(e.offsetTop);if(lenis&&!now)lenis.scrollTo(y,{duration:Math.min(2.4,.9+Math.abs(y-scrollY)/9000),force:true});else scrollTo(0,y)}
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();open(false);if(a.dataset.pick)$("pkg").value=a.dataset.pick;go(a.getAttribute("href").slice(1))}else if(!e.target.closest("#contents,#cbtn"))open(false)});
function open(v){$("contents").classList.toggle("open",v);$("cbtn").setAttribute("aria-expanded",v)}
$("cbtn").addEventListener("click",()=>open($("cbtn").getAttribute("aria-expanded")!="true"));
addEventListener("keydown",e=>{if(e.key=="Escape"){open(false);endIntro()}});for(const k of["wheel","touchmove"])addEventListener(k,()=>intro&&intro.t>.3&&endIntro(),{passive:true});
document.addEventListener("focusin",e=>{if(!main.contains(e.target))return;const r=e.target.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight-40||cur){const p=topOf(e.target);scrollTo(0,toY(Math.max(0,p-innerHeight*.4)))}});
function labels(){$("ed").querySelector("b").textContent=root.dataset.edition=="night"?"NIGHT":"DAY";$("mot").querySelector("b").textContent=motion?"ON":"OFF";root.classList.toggle("still",!motion)}
$("ed").addEventListener("click",async()=>{root.dataset.edition=root.dataset.edition=="night"?"day":"night";store("rv-ed",root.dataset.edition);labels();pictures();await Painter.prep();loaded=null;reelc=null});
function smooth(){if(motion&&!lenis&&window.Lenis)lenis=new Lenis({lerp:.11,autoRaf:false});else if(!motion&&lenis){lenis.destroy();lenis=null}}
$("mot").addEventListener("click",()=>{const p=P;endIntro();motion=!motion;store("rv-mo",motion?"on":"off");if(!motion)$$(".wait").forEach(e=>e.classList.remove("wait"));labels();smooth();plan();scrollTo(0,toY(p))});
$("run").addEventListener("click",()=>{if(!motion)$("mot").click();if(!cur&&!intro)startIntro()});

/* ---- prices: cut a coupon out and it is pasted on the order ---- */
const order={base:null,care:false};
function showOrder(){const s=[];if(order.base=="web")s.push(["Website $399",0]);if(order.base=="redo")s.push(["Redesign $99",0]);if(order.care)s.push(["Care plan $49.99/month",1]);$("slips").innerHTML=s.length?s.map((x,i)=>`<span class="slip${x[1]?" y":""}" style="transform:rotate(${i?1.5:-1.5}deg)">${x[0]}</span>`).join(""):`<span class="ag" style="color:var(--soft)">Cut out a price and it is pasted here.</span>`;
 const b=order.base=="web"?"$399":order.base=="redo"?"$99":"";$("total").textContent=b+(order.care?" + $49.99 a month":"");$("order").dataset.pick=!order.base?"Not sure yet":order.base=="web"?(order.care?"Website + care plan · $399 + $49.99/month":"Website · $399"):order.care?"Redesign + care plan · $99 + $49.99/month":"Redesign of my current site · $99";
 $$(".coupon").forEach(c=>{const on=c.dataset.id=="care"?order.care:order.base==c.dataset.id;c.classList.toggle("in",on);const b=c.querySelector("button");b.setAttribute("aria-pressed",on);b.textContent=on?"Put it back":"✂ Cut out"})}
$("coupons").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const c=b.closest(".coupon"),id=c.dataset.id,was=order.care+"|"+order.base;if(id=="care"){order.care=!order.care;if(order.care&&!order.base)order.base="web"}else{order.base=order.base==id?null:id;if(!order.base)order.care=false}showOrder();
 const on=b.getAttribute("aria-pressed")=="true";if(on&&motion){const t=$$(".slip").find(s=>s.classList.contains("y")==(id=="care")),a=c.querySelector(".p").getBoundingClientRect(),z=t.getBoundingClientRect(),f=t.cloneNode(true);f.classList.add("fly");document.body.append(f);t.style.visibility="hidden";f.animate([{transform:`translate(${a.left}px,${a.top}px) scale(2.1) rotate(-7deg)`},{transform:`translate(${(a.left+z.left)/2}px,${Math.min(a.top,z.top)-50}px) scale(1.6) rotate(6deg)`,offset:.5},{transform:`translate(${z.left}px,${z.top}px) scale(1) rotate(-1deg)`}],{duration:620,easing:"cubic-bezier(.3,0,.1,1)"}).onfinish=()=>{f.remove();t.style.visibility=""}}});
$("f").addEventListener("submit",async e=>{e.preventDefault();const s=$("said"),say=m=>s.innerHTML=`<span class="said">${m}</span>`;if(CONFIG.draft){say("Draft only. Nothing was sent.");return}try{const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(e.target)).toString()});if(!r.ok)throw 0;e.target.reset();say("One step closer to building your dream. Yana will reply within one working day.")}catch(_){say("That didn’t send. Please email "+CONFIG.email)}});

/* ---- start ---- */
(async()=>{if(motion)root.classList.add("cover");labels();showOrder();
 try{await Promise.race([Promise.all([document.fonts.load('400 40px "Instrument Serif"'),document.fonts.load('400 17px "Newsreader Variable"'),document.fonts.load('italic 400 17px "Newsreader Variable"'),document.fonts.load('750 12px "Hanken Grotesk Variable"'),...DATA.works.map(async w=>{const i=new Image();i.src=IMG[w[0]];await i.decode();photo[w[0]]=i})]),new Promise(r=>setTimeout(r,4000))])}catch(e){}
 let gl=false;try{gl=Press.init()}catch(e){console.warn("press off",e)}Press.size();
 const lay=()=>{fit();pictures()};lay();await Painter.prep();plan();$$("canvas[data-ht]").forEach(c=>pio.observe(c));smooth();
 const h=location.hash.slice(1);if(h)go(h,true);arm();let lw=innerWidth,lh=main.offsetHeight;
 new ResizeObserver(()=>{const w=innerWidth,n=main.offsetHeight;if(w!=lw){lw=w;const p=P;lay();Painter.prep();plan();scrollTo(0,toY(p))}else if(Math.abs(n-lh)>1)plan();lh=main.offsetHeight}).observe(main);
 startIntro();lt=performance.now();requestAnimationFrame(step)})();
