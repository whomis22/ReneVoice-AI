/* ===== Fill these in before going live ===== */
const CONFIG={
 email:"22intheshade@gmail.com",                // TEMPORARY: swap for the business email when it is ready. Enquiries go here and it is shown on the page
 address:"",                                    // business address for the footer, e.g. "Storgata 1, 0155 Oslo, Norway"
 org:"Org. no. 935 482 682",                    // company registration number
 booking:"https://cal.com/renevoice.ai",        // booking page for calls
 formspree:"",                                  // optional. Empty = Netlify Forms (form "contact", emails set in Netlify). Or a Formspree endpoint, e.g. "https://formspree.io/f/abcdwxyz"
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
  ["web","Websites","$399","A one-of-one site, designed from scratch around your business and your own photos. Live in 7 days."],
  ["redo","Redesigns","$99","Already have a site? We give it a fresh one-page design that is current and works on every phone. One-time price."],
  ["copy","Copywriting","In the care plan","Clear words that explain what you do and why people should choose you, written for you."],
  ["seo","Local SEO","In the care plan","Show up when people nearby search for what you do, with page titles, descriptions and keywords kept current."],
  ["book","Booking and payments","In the care plan","Let customers book a slot or pay online, straight from your site, any time of day."],
  ["news","Monthly content","In the care plan","New posts, offers and updates each month, so Google and your customers see you are active."]
 ],
 soon:[["AI chat assistant","Answers questions on your website and takes bookings, day and night."],["AI phone receptionist","Picks up when you can't, answers common questions and books appointments."]],
 plans:[
  {n:"Website",p:399,pop:1,k:"Live in 7 days",u:"one-time",t:"Designed from scratch for you. No two are the same.",f:["One-page website, built around your own photos","Custom animation","Contact form, map and social links","We tidy up your text","Two rounds of changes","Yours once it is paid for"],a:"Get your website",pick:"Website · $399"},
  {n:"Care plan",p:49.99,k:"Optional · monthly",u:"/ month",t:"Only with a new website or a redesign. Cancel any time.",f:["Copywriting","Local SEO","Online booking and payments","Monthly content: new posts and offers","Edits and changes to your site"],a:"Add the care plan",pick:"Website + care plan · $399 + $49.99/month"}
 ],
 terms:"Already have a website? We redesign it for $99, one-time. A new website is one payment of $399, after you approve your design. No deposit, no commitment. The care plan is optional, comes only with a new website or a redesign, and you can cancel any time. You buy your domain, use your own hosting account, and we connect everything. Extra pages and larger features are quoted at a fixed price first. Booking and payment providers may charge their own fees. Prices in US dollars.",
 steps:[
  ["Email your details","Tell me about your business: what you do, your prices, hours and photos."],
  ["Get a free mockup","I design a preview of your new website and send it to you, free."],
  ["Approve or edit","Happy with it? Approve it. If not, tell me what to change."],
  ["Pay once, it's yours","One payment of $399, and the website is transferred to you."]
 ],
 quote:"I started ReneVoice AI to give local businesses the kind of website big brands have, without the big-agency price or the months of waiting.",
 bio:"When you work with ReneVoice, you deal with me directly, from your free mockup to the day your site goes live and beyond.",
 faqs:[
  ["Do I need to know anything technical?","No. We design and build everything, help with your text, and connect your domain for you. You just answer a few questions about your business."],
  ["Can you work with businesses outside my country?","Yes. ReneVoice works fully online by email and video call, with businesses anywhere."],
  ["What if I already have a website?","We redesign it for $99, one-time. You get a fresh one-page design that works well on phones, and you keep your web address."],
  ["Do I need my own domain?","Yes, you buy your domain (usually around $10–20 a year) and we connect it for you. You also need a hosting account, and we help you set it up."],
  ["Who owns the website?","You do. Once it's paid for, the site and its content are yours."],
  ["What does the care plan cover?","Copywriting, local SEO, online booking and payments, monthly content, and edits and changes to your site. It costs $49.99 a month and you can cancel any time. New pages and larger features are quoted separately at a fixed price."],
  ["Do I have to take the care plan?","No, it is optional. You can buy a website or a redesign on its own."],
  ["Can I buy the care plan on its own?","The care plan comes with a new website ($399) or a redesign ($99). If you only want some of the features, get in touch and we discuss it case by case."],
  ["The website is one page. Is that enough?","For many local businesses, yes: one page can show what you do, your prices, reviews, a map and a contact form. If you need more pages, we quote a fixed price first."],
  ["When will the AI assistant and receptionist be ready?","We expect them in June 2027. Pick them in the form to join the waitlist and you'll hear first when they launch."]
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
const FORM=`<form id="f" name="contact" method="POST" novalidate>
 <input type="hidden" name="form-name" value="contact">
 <div class="two"><label>Your name<input name="name" required autocomplete="name"></label><label>Business name<input name="business" required autocomplete="organization"></label></div>
 <div class="two"><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Current website, if any<input name="website" type="url" placeholder="https://"></label></div>
 <label>Interested in<select id="p" name="package"><option>Not sure yet</option><option>Website · $399</option><option>Website + care plan · $399 + $49.99/month</option><option>Redesign of my current site · $99</option><option>Redesign + care plan · $99 + $49.99/month</option><option>AI assistant or receptionist (waitlist)</option></select></label>
 <label>What does your business do?<textarea name="message" rows="3"></textarea></label>
 <label class="hp" aria-hidden="true">Leave this empty<input name="bot-field" tabindex="-1" autocomplete="off"></label>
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
  send.disabled=true;send.textContent="Sending…";done.hidden=true;
  try{
   const fs=/^https:\/\/formspree\.io\/f\//.test(CONFIG.formspree);
   const r=fs?await fetch(CONFIG.formspree,{method:"POST",body:d,headers:{Accept:"application/json"}})
            :await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(d).toString()});
   if(!r.ok)throw 0;
   f.reset();say("One step closer to building your dream. Your request is in, and Yana will reply within one working day.",true);
  }catch(_){say("That didn't send. Please try again, or email "+CONFIG.email+".",false)}
  finally{send.disabled=false;send.textContent="Send request";done.scrollIntoView({block:"center",behavior:"smooth"})}
 });
}

/* run fn(progress) for an element while it scrolls through the viewport */
const scrubbers=[];
function scrub(el,fn){scrubbers.push([el,fn])}
let ticking=false;
function runScrub(){ticking=false;const vh=innerHeight;for(const [el,fn] of scrubbers){const r=el.getBoundingClientRect();if(r.bottom<-vh||r.top>vh*2)continue;fn(r,vh)}}
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(runScrub)}},{passive:true});
addEventListener("resize",()=>requestAnimationFrame(runScrub));
