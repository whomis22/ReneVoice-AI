/* ===== Fill these in before going live ===== */
const CONFIG={
 email:"22intheshade@gmail.com",                // TEMPORARY: swap for the business email when it is ready. Enquiries go here and it is shown on the page
 address:"",                                    // business address for the footer, e.g. "Storgata 1, 0155 Oslo, Norway"
 org:"Org. no. 935 482 682",                    // company registration number
 booking:"https://cal.com/renevoice.ai",        // booking page for calls
 formspree:"",                                  // Formspree form endpoint, e.g. "https://formspree.io/f/abcdwxyz"
 linkedin:"https://www.linkedin.com/in/yana22"  // founder's LinkedIn
};
/* =========================================== */
const P="{{P}}"; // folder that holds the example sites
const $=id=>document.getElementById(id);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const fmt=v=>"$"+v.toLocaleString("en-US");

const DATA={
 examples:[
  {file:"salon.html",name:"Maison Lune",tag:"Hair salon",url:"maisonlune.com",desc:"A soft, luxurious salon site with services, prices, stylists and booking."},
  {file:"barber.html",name:"Northside Barber Co.",tag:"Barbershop",url:"northsidebarber.co",desc:"Bold and dark, with a scrolling photo reel, price list and walk-in times."},
  {file:"cafe.html",name:"Little Fern Coffee",tag:"Café",url:"littlefern.coffee",desc:"Warm and playful, with the menu, opening hours, map and table bookings."}
 ],
 svcs:[
  ["web","Websites","From $320","Fast sites made for phones, designed and built for you. One page or ten, live in 7 to 21 days."],
  ["seo","Local SEO","From $150","Show up when people nearby search for what you do, with your Google Business profile set up and tidied."],
  ["copy","Copywriting","In Business and Growth","Clear words that explain what you do and why people should choose you."],
  ["redo","Redesigns","Quoted per project","Already have a site? We rebuild it so it is faster, current and works on every phone."],
  ["book","Booking and payments","$200 add-on","Let customers book a slot or pay online, straight from your site, any time of day."],
  ["news","Monthly content","$199 a month","New posts, offers and updates each month, so Google and your customers see you are active."]
 ],
 soon:[["AI chat assistant","Answers questions on your website and takes bookings, day and night."],["AI phone receptionist","Picks up when you can't, answers common questions and books appointments."]],
 plans:[
  {n:"Starter",p:320,d:"Live in 7 days",t:"A clear, professional presence.",f:["1-page website","Contact form","We tidy up your text"]},
  {n:"Business",p:849,d:"Live in 14 days",pop:1,t:"For businesses ready to grow.",f:["Up to 5 pages","Booking request or enquiry form","Help writing your text","Basic SEO setup"]},
  {n:"Growth",p:1999,d:"Live in 21 days",t:"The full package, done for you.",f:["Up to 10 pages","Live online booking or payments","All your text written for you","Full SEO setup","Google profile tidy-up","Custom animations"]}
 ],
 careBasic:"Hosting, security updates and up to 2 small fixes a month. Cancel any time.",
 promise:"Your website grows with your business. When your services, prices or goals change, we update your site and keep your SEO current, so you don't need anyone else for it.",
 plusSmall:"Covered by your 1 hour of edits a month. New pages and larger features are quoted separately at a fixed price. Includes hosting, security updates, a monthly visitor report and light monthly upkeep of your page titles, descriptions and keywords, adjusted as your business changes.",
 addons:[["Google Business profile setup","$150"],["Online booking or payments","$200"],["Extra page","$100"],["Monthly content","$199/mo"]],
 terms:"Every package works on phones and includes a map, links to your socials and Google profile, and two rounds of changes. You buy your domain and we connect it; hosting comes with a care plan. 50% deposit to start, 50% before your site goes live. Prices in US dollars.",
 steps:[
  ["Free mockup","Send your details and I design a quick preview of your new homepage, free."],
  ["Fixed quote","Pick a package. Pay a 50% deposit and we get started."],
  ["We build it","I write, design and set everything up. You review it and ask for changes."],
  ["Go live","Pay the balance, we launch your site and I show you how it works."]
 ],
 quote:"I started ReneVoice AI to give local businesses the kind of website big brands have, without the big-agency price or the months of waiting.",
 bio:"When you work with ReneVoice, you deal with me directly, from your free mockup to the day your site goes live and beyond.",
 faqs:[
  ["Do I need to know anything technical?","No. We design and build everything, help with your text, and connect your domain for you. You just answer a few questions about your business."],
  ["Can you work with businesses outside my country?","Yes. ReneVoice works fully online by email and video call, with businesses anywhere."],
  ["What if I already have a website?","We can rebuild it so it's faster, easier to use on phones and better at turning visitors into customers."],
  ["Do I need my own domain?","Yes, you buy your domain (usually around $10–20 a year) and we connect it for you. Hosting is included with a care plan."],
  ["Who owns the website?","You do. Once it's paid for, the site and its content are yours."],
  ["What do the care plans cover?","Care Basic ($49/month) covers hosting, security updates and up to 2 small fixes a month. Care Plus ($149/month) keeps your site growing with your business: when your services, prices or goals change, we update your site and keep your SEO current, using your 1 hour of edits a month. It also includes hosting, security, a monthly visitor report and light upkeep of your page titles, descriptions and keywords. New pages and larger features are quoted separately at a fixed price. You can cancel either any time."],
  ["The Starter package is one page. Is that enough?","For many local businesses, yes: one page can show what you do, your prices, reviews, a map and a contact form. You can add pages later for $100 each."],
  ["When will the AI assistant and receptionist be ready?","They're in the works. Pick them in the form to join the waitlist and you'll hear first when they launch."]
 ],
 trades:["Hair salons","Barbers","Cafés","Plumbers","Nail studios","Dentists","Gyms","Florists","Electricians","Bakeries","Physios","Restaurants"]
};
const ICO={
 web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
 seo:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M11 8v6M8 11h6"/>',
 copy:'<path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/>',
 redo:'<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
 book:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8 14l2.5 2.5L16 12"/>',
 news:'<path d="M5 4h14v16H5zM9 8h6M9 12h6M9 16h4"/>'
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
const frame=(ex,w=1280,lazy=false)=>`<div class="screen" data-w="${w}"><iframe src="${P}${ex.file}" title="${ex.name} example website" loading="${lazy?"lazy":"eager"}" tabindex="-1" aria-hidden="true"></iframe></div>`;
const faqHTML=()=>DATA.faqs.map(q=>`<details><summary>${q[0]}</summary><div class="ans"><p>${q[1]}</p></div></details>`).join("");
const FORM=`<form id="f" novalidate>
 <div class="two"><label>Your name<input name="name" required autocomplete="name"></label><label>Business name<input name="business" required autocomplete="organization"></label></div>
 <div class="two"><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Current website, if any<input name="website" type="url" placeholder="https://"></label></div>
 <label>Interested in<select id="p" name="package"><option>Not sure yet</option><option>Starter · $320</option><option>Business · $849</option><option>Growth · $1,999</option><option>Care Basic · $49/month</option><option>Care Plus · $149/month</option><option>Redesign of my current site</option><option>SEO, copywriting or monthly content</option><option>AI assistant or receptionist (waitlist)</option></select></label>
 <label>What does your business do?<textarea name="message" rows="3"></textarea></label>
 <label class="hp" aria-hidden="true">Leave this empty<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
 <div class="fend"><button class="btn primary" type="submit" id="send">Send request</button><span class="fine">Your details are only used to reply to you.</span></div>
 <div id="done" role="status" hidden></div>
</form>`;

/* split headings into words for staggered reveals */
function splitWords(el){
 let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{
  if(c.nodeType===3){const frag=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){frag.append(t);return}const o=document.createElement("span");o.className="w";const s=document.createElement("span");s.textContent=t;s.style.setProperty("--i",i++);o.append(s);frag.append(o)});c.replaceWith(frag)}
  else if(c.nodeType===1)walk(c)})};
 walk(el);
}

function boot(){
 /* config */
 $$('[data-cfg="email"]').forEach(a=>{a.textContent=CONFIG.email;a.href="mailto:"+CONFIG.email});
 $$('[data-cfg="mail"]').forEach(a=>a.href="mailto:"+CONFIG.email);
 $$('[data-cfg="li"]').forEach(a=>{a.href=CONFIG.linkedin;a.target="_blank";a.rel="noopener"});
 $$('[data-cfg="org"]').forEach(e=>e.textContent=(CONFIG.address?CONFIG.address+(CONFIG.org?" · ":""):"")+CONFIG.org);
 $$('[data-cfg="yr"]').forEach(e=>e.textContent=new Date().getFullYear());
 if(/^https:\/\//.test(CONFIG.booking))$$('[data-cfg="book"]').forEach(a=>{a.href=CONFIG.booking;a.target="_blank";a.rel="noopener"});
 else $$('[data-cfg="book"][data-hide]').forEach(a=>a.hidden=true);
 document.addEventListener("click",e=>{const a=e.target.closest("[data-pick]");if(a&&$("p"))$("p").value=a.dataset.pick});

 /* live previews scaled to their frames */
 const fit=sc=>{const f=sc.querySelector("iframe"),w=+sc.dataset.w,s=sc.clientWidth/w;if(!s)return;f.style.width=w+"px";f.style.height=Math.ceil(sc.clientHeight/s)+"px";f.style.transform=`scale(${s})`};
 const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
 $$(".screen[data-w]").forEach(s=>{fit(s);ro.observe(s)});

 /* reveals */
 $$("[data-split]").forEach(splitWords);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -8% 0px"});
 $$(".rv,[data-split],[data-io]").forEach(el=>RM?el.classList.add("in"):io.observe(el));

 /* counters */
 const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.count,pre=el.dataset.pre||"",suf=el.dataset.suf||"";if(RM){el.textContent=pre+to.toLocaleString("en-US")+suf;return}const rvp=el.closest(".rv"),dl=rvp?(parseFloat(getComputedStyle(rvp).getPropertyValue("--d"))||0)*1000+250:0;const t0=performance.now()+dl;const step=t=>{const k=clamp((t-t0)/1600),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=pre+v.toLocaleString("en-US")+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
 $$("[data-count]").forEach(el=>{if(!RM)el.textContent=(el.dataset.pre||"")+"0"+(el.dataset.suf||"");cio.observe(el)});

 /* header + menu */
 const hdr=$("hdr");if(hdr){const f=()=>hdr.classList.toggle("sc",scrollY>10);addEventListener("scroll",f,{passive:true});f()}
 const bg=$("burger"),mn=$("mnav");
 if(bg&&mn){bg.addEventListener("click",()=>{const o=document.body.classList.toggle("menu");bg.setAttribute("aria-expanded",o)});mn.addEventListener("click",e=>{if(e.target.closest("a")){document.body.classList.remove("menu");bg.setAttribute("aria-expanded","false")}})}

 /* form */
 const f=$("f");if(!f)return;const done=$("done"),send=$("send");
 const say=(m,ok)=>{done.hidden=false;done.className=ok?"ok":"err";done.textContent=m};
 f.addEventListener("submit",async e=>{
  e.preventDefault();if(!f.reportValidity())return;
  const d=new FormData(f);
  if(!/^https:\/\/formspree\.io\/f\//.test(CONFIG.formspree)){
   const body=`Name: ${d.get("name")}\nBusiness: ${d.get("business")}\nEmail: ${d.get("email")}\nWebsite: ${d.get("website")}\nInterested in: ${d.get("package")}\n\n${d.get("message")}`;
   location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Website enquiry from "+d.get("business"))}&body=${encodeURIComponent(body)}`;
   say("Your email app should open with your request filled in. Press send to finish. If it didn't open, email "+CONFIG.email+".",true);return;
  }
  send.disabled=true;send.textContent="Sending…";
  try{const r=await fetch(CONFIG.formspree,{method:"POST",body:d,headers:{Accept:"application/json"}});if(!r.ok)throw 0;f.reset();say("Thank you. Your request has arrived and I'll reply within one working day. Yana",true)}
  catch(_){say("That didn't send. Please try again or email "+CONFIG.email+".",false)}
  finally{send.disabled=false;send.textContent="Send request"}
 });
}

/* run fn(progress) for an element while it scrolls through the viewport */
const scrubbers=[];
function scrub(el,fn){scrubbers.push([el,fn])}
let ticking=false;
function runScrub(){ticking=false;const vh=innerHeight;for(const [el,fn] of scrubbers){const r=el.getBoundingClientRect();if(r.bottom<-vh||r.top>vh*2)continue;fn(r,vh)}}
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(runScrub)}},{passive:true});
addEventListener("resize",()=>requestAnimationFrame(runScrub));
