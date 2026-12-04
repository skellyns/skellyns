/* SONDA53 core: language, sound, sky, cursor, router, forms. Each site calls S53.start(config). */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const SITES=[
 {id:"hub",href:"index.html",c:"linear-gradient(135deg,#E6C99A,#001F34)",vc:"#001F34"},
 {id:"ass",href:"assessoria.html",c:"linear-gradient(135deg,#B9925B,#0a3a5c)",vc:"#001F34"},
 {id:"edu",href:"edu.html",c:"linear-gradient(135deg,#E6C99A,#441A1B)",vc:"#2a0e10"},
 {id:"esp",href:"esports.html",c:"conic-gradient(from 200deg,#B9925B,#441A1B,#05080c,#B9925B)",vc:"#05080c"}];
const COMMON={
pt:{menu:"Menu",snd_on:"Ligar som",snd_off:"Desligar som",eco:"Sites da SONDA53",s_hub:"Portal SONDA53",s_hub_d:"A marca e a missão",s_ass:"SONDA53 Assessoria",s_ass_d:"Marketing, sites e audiovisual",s_edu:"SONDA53 EDU",s_edu_d:"Treinamentos para empresas",s_esp:"SONDA E-sports",s_esp_d:"Campeonatos e lutas ao vivo",next:"Continuar",back:"Voltar",send:"Lançar",done:"Quase lá, {n}!",done_n:"Envie o pedido pelo WhatsApp e respondemos com uma proposta sob medida.",wa_send:"Enviar pelo WhatsApp",wa_msg:"Olá! Sou {n} e vim pelo site {s}. Tenho interesse em: {c}. Meu contato: {k}.",sv_inc:"O que inclui",sv_for:"Para quem é",sv_rel:"Veja também",more:"Saiba mais →",q1:"Como podemos te chamar?",q3:"Seu melhor e-mail ou WhatsApp",play:"Ver",direct:"Prefere falar direto?",wa:"WhatsApp comercial",all:"Todos",close:"Fechar",ask:"Pedir proposta",consult:"Sob consulta",f_sites:"Sites",f_social:"Redes",f_contact:"Contato",f_copy:"© 2026 SONDA53. Todos os direitos reservados.",boot:"Toque para decolar · som ligado",to_portal:"Portal SONDA53",k_video:"Vídeo",k_photo:"Foto",o_prev:"Anterior",o_next:"Próximo",follow:"Siga a missão",o_hint:"Arraste, use as setas ou clique para abrir"},
en:{menu:"Menu",snd_on:"Turn sound on",snd_off:"Turn sound off",eco:"SONDA53 sites",s_hub:"SONDA53 Portal",s_hub_d:"The brand and the mission",s_ass:"SONDA53 Agency",s_ass_d:"Marketing, websites and video",s_edu:"SONDA53 EDU",s_edu_d:"Corporate training",s_esp:"SONDA E-sports",s_esp_d:"Live tournaments and fights",next:"Continue",back:"Back",send:"Launch",done:"Almost there, {n}!",done_n:"Send your request on WhatsApp and we will reply with a tailored proposal.",wa_send:"Send on WhatsApp",wa_msg:"Hi! I'm {n} and found you on the {s} website. I'm interested in: {c}. My contact: {k}.",sv_inc:"What's included",sv_for:"Who it's for",sv_rel:"See also",more:"Learn more →",q1:"What should we call you?",q3:"Your best email or WhatsApp",play:"View",direct:"Rather talk directly?",wa:"Sales WhatsApp",all:"All",close:"Close",ask:"Request a proposal",consult:"On request",f_sites:"Sites",f_social:"Social",f_contact:"Contact",f_copy:"© 2026 SONDA53. All rights reserved.",boot:"Tap to lift off · sound on",to_portal:"SONDA53 Portal",k_video:"Video",k_photo:"Photo",o_prev:"Previous",o_next:"Next",follow:"Follow the mission",o_hint:"Drag, use the arrows or click to open"},
es:{menu:"Menú",snd_on:"Activar sonido",snd_off:"Desactivar sonido",eco:"Sitios de SONDA53",s_hub:"Portal SONDA53",s_hub_d:"La marca y la misión",s_ass:"SONDA53 Agencia",s_ass_d:"Marketing, webs y audiovisual",s_edu:"SONDA53 EDU",s_edu_d:"Capacitación para empresas",s_esp:"SONDA E-sports",s_esp_d:"Torneos y luchas en vivo",next:"Continuar",back:"Volver",send:"Lanzar",done:"¡Casi listo, {n}!",done_n:"Envía tu pedido por WhatsApp y respondemos con una propuesta a medida.",wa_send:"Enviar por WhatsApp",wa_msg:"¡Hola! Soy {n} y llegué por el sitio de {s}. Me interesa: {c}. Mi contacto: {k}.",sv_inc:"Qué incluye",sv_for:"Para quién es",sv_rel:"Mira también",more:"Saber más →",q1:"¿Cómo te llamamos?",q3:"Tu mejor e-mail o WhatsApp",play:"Ver",direct:"¿Prefieres hablar directo?",wa:"WhatsApp comercial",all:"Todos",close:"Cerrar",ask:"Pedir propuesta",consult:"A consultar",f_sites:"Sitios",f_social:"Redes",f_contact:"Contacto",f_copy:"© 2026 SONDA53. Todos los derechos reservados.",boot:"Toca para despegar · sonido activado",to_portal:"Portal SONDA53",k_video:"Video",k_photo:"Foto",o_prev:"Anterior",o_next:"Siguiente",follow:"Sigue la misión",o_hint:"Arrastra, usa las flechas o haz clic para abrir"}};
/* people: roles kept to similar length so cards side by side stay level */
const PEOPLE={
 rafao:{n:"Rafão de Menezes",k:"Rafael",ig:"rafaodemenezes",i:"RM",r:["Sócio idealizador · comercial","Founding partner · sales","Socio fundador · comercial"]},
 jp:{n:"João Pedro",k:"JP · ou PJ",ig:"jp_saants",i:"JP",r:["Sócio · financeiro e captações","Partner · finance and shoots","Socio · finanzas y rodajes"]},
 greicy:{n:"Greicy Kelly Serafim",k:"Greicy",ig:"greicyserafins",i:"GK",r:["Sócia · operações, IA e automação","Partner · operations, AI, automation","Socia · operaciones, IA, automatización"]},
 nathalie:{n:"Nathalie",k:"",i:"N",r:["Social media","Social media","Social media"]},
 kimberly:{n:"Kimberly",k:"",i:"K",r:["Social media · postagens","Social media · posting","Social media · posteos"]},
 lukas:{n:"Lukas",k:"",i:"L",r:["Videomaker","Videomaker","Videomaker"]},
 bergs:{n:"Bergs",k:"",i:"B",r:["Videomaker","Videomaker","Videomaker"]},
 flop:{n:"Flop",k:"Cláudio",i:"F",r:["Editor de vídeo · podcasts","Video editor · podcasts","Editor de video · podcasts"]}};
const PART={rafao:"radial-gradient(circle at 30% 20%,#E6C99A,transparent 55%),linear-gradient(150deg,#441A1B,#001F34)",jp:"conic-gradient(from 210deg at 60% 40%,#B9925B,#441A1B,#001F34,#B9925B)",greicy:"radial-gradient(circle at 70% 25%,#B9925B,transparent 55%),linear-gradient(160deg,#0d4a73,#001F34)",nathalie:"linear-gradient(160deg,#6b2a2c,#441A1B)",kimberly:"radial-gradient(circle at 80% 80%,#E6C99A,transparent 50%),#441A1B",lukas:"linear-gradient(160deg,#0a3a5c,#001F34)",bergs:"linear-gradient(200deg,#032a45,#000b14)",flop:"radial-gradient(circle at 50% 0%,#B9925B,transparent 60%),#2a0d0e"};
const LI=["pt","en","es"];
/* static mode: the published build embeds a map of real URLs (one page per section and language) */
const MAP=window.S53MAP||(()=>{try{const s=document.getElementById("s53map");return s?JSON.parse(s.textContent):null}catch(e){return null}})();
const SITEF={"index.html":"hub","assessoria.html":"ass","edu.html":"edu","esports.html":"esp"};
const ICO={ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="f" cx="17.2" cy="6.8" r="1.1"/></svg>',
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5l1.2-3.6A7.8 7.8 0 1 1 8.4 18.5z"/><path class="f" d="M9.2 8.4c.2 3.1 3.3 6.2 6.4 6.4l1-1.5-2-1-.9.8a4.2 4.2 0 0 1-2.1-2.1l.8-.9-1-2z"/></svg>',
 yt:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path class="f" d="M10 9.2v5.6l4.8-2.8z"/></svg>'};
const SOC={ass:["ig","sondaassessoria"],edu:["ig","sonda53edu"],esp:["ig","sondaesports"]};
function social(box){const v=box.dataset.social,list=(v==="all"?["ass","edu","esp"]:[v]).map(k=>SOC[k]).filter(Boolean);list.push(["wa","5598981603956"]);
 box.classList.add("socials");box.replaceChildren(...list.map(([t,h])=>{const a=document.createElement("a");a.className="soc";a.target="_blank";a.rel="noopener";a.href=t==="ig"?"https://www.instagram.com/"+h+"/":"https://wa.me/"+h;a.setAttribute("aria-label",t==="ig"?"Instagram @"+h:"WhatsApp +55 98 98160-3956");a.innerHTML=ICO[t]+"<span></span>";a.querySelector("span").textContent=t==="ig"?"@"+h:"WhatsApp";return a}))}

function start(cfg){
 let L="pt";if(MAP)L=MAP.lang;else try{const s=localStorage.getItem("s53lang");if(LI.includes(s))L=s}catch(e){}
 const D=()=>Object.assign({},COMMON[L],cfg.dict[L]);
 const chipSel=new Map();
 /* ---------- sound (on by default; starts after first tap/key) ---------- */
 const SND={on:true,ctx:null,master:null,f:null};
 try{if(localStorage.getItem("s53snd")==="0")SND.on=false}catch(e){}
 const tone=cfg.tone||55;
 function noise(c,d){const b=c.createBuffer(1,Math.round(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;return s}
 function whoosh(d=1.4,v=.16){const c=SND.ctx;if(!c)return;const s=noise(c,d),bp=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;bp.type="bandpass";bp.Q.value=1.1;bp.frequency.setValueAtTime(180,t);bp.frequency.exponentialRampToValueAtTime(2600,t+d*.85);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(bp);bp.connect(g);g.connect(SND.master);s.start(t);s.stop(t+d)}
 function blip(f=760,v=.035){const c=SND.ctx;if(!c||!SND.on)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type="sine";o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+.07);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g);g.connect(SND.master);o.start(t);o.stop(t+.18)}
 function audioInit(){if(SND.ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let c;try{c=new AC()}catch(e){return}SND.ctx=c;
  const m=c.createGain();m.gain.value=SND.on?1:0;m.connect(c.destination);SND.master=m;
  const f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=300;f.Q.value=5;const g=c.createGain();g.gain.value=0;f.connect(g);g.connect(m);
  [[tone,"sawtooth",.22],[tone*1.5,"sawtooth",.18],[tone*2,"sine",.5]].forEach(([hz,ty,v])=>{const o=c.createOscillator(),og=c.createGain();o.type=ty;o.frequency.value=hz;og.gain.value=v;o.connect(og);og.connect(f);o.start()});
  const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.07;lg.gain.value=110;lfo.connect(lg);lg.connect(f.frequency);lfo.start();
  g.gain.linearRampToValueAtTime(.045,c.currentTime+3);SND.f=f;whoosh(1.4,.16)}
 const unlock=()=>{audioInit();if(SND.ctx&&SND.on&&SND.ctx.state==="suspended")SND.ctx.resume()};
 ["pointerdown","keydown","touchend"].forEach(ev=>addEventListener(ev,unlock,{passive:true}));
 function setSnd(on){SND.on=on;try{localStorage.setItem("s53snd",on?"1":"0")}catch(e){}const b=$("#snd");if(b){b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",D()[on?"snd_off":"snd_on"])}if(SND.ctx){if(on&&SND.ctx.state==="suspended")SND.ctx.resume();SND.master.gain.setTargetAtTime(on?1:0,SND.ctx.currentTime,.12)}}
 $("#snd")?.addEventListener("click",()=>setSnd(!SND.on));
 let lastHov=null;const HOV=".more,.btn,.card,.lang button,.chips button,.arrows button,.mate,.proj,.snd,.icon,.links a,.eco a,.soc,.backb,.o-ui button";
 addEventListener("pointerover",e=>{const el=e.target.closest(HOV);if(el&&el!==lastHov)blip(el.matches(".card,.proj,.mate")?520:820);lastHov=el},{passive:true});

 /* ---------- render ---------- */
 function mate(id){const p=PEOPLE[id],li=LI.indexOf(L),a=document.createElement("article");a.className="mate glass";a.innerHTML='<div class="ph"></div><h3 class="l1"></h3><small class="l1"></small><p class="l2"></p>';const ph=a.querySelector(".ph");ph.style.setProperty("--art",PART[id]);ph.textContent=p.i;a.querySelector("h3").textContent=p.n;a.querySelector("small").textContent=p.k;a.querySelector("p").textContent=p.r[li];
  if(p.ig){const l=document.createElement("a");l.href="https://www.instagram.com/"+p.ig+"/";l.target="_blank";l.rel="noopener";l.textContent="@"+p.ig;a.append(l)}else{const s=document.createElement("span");s.className="noig";a.append(s)}return a}
 function chips(box,arr){if(!Array.isArray(arr))return;const key=box.id||box.dataset.chips;if(!chipSel.has(key))chipSel.set(key,new Set());const sel=chipSel.get(key),single=box.hasAttribute("data-single");box.replaceChildren(...arr.map((c,i)=>{const b=document.createElement("button");b.type="button";b.textContent=c;b.setAttribute("aria-pressed",sel.has(i));b.onclick=()=>{if(single){sel.clear();box.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"))}sel.has(i)&&!single?sel.delete(i):sel.add(i);b.setAttribute("aria-pressed",sel.has(i));box.dispatchEvent(new CustomEvent("pick",{detail:[...sel]}))};return b}))}
 function eco(){const box=$("#eco");if(!box)return;const d=D();box.replaceChildren(...SITES.map(s=>{const a=document.createElement("a");a.href=MAP?MAP.sites[s.id]:s.href;a.dataset.go=s.vc;if(s.id===cfg.id)a.setAttribute("aria-current","page");a.innerHTML='<span class="sw"></span><span><b></b><small></small></span>';a.querySelector(".sw").style.setProperty("--c",s.c);a.querySelector("b").textContent=d["s_"+s.id];a.querySelector("small").textContent=d["s_"+s.id+"_d"];return a}))}
 function foot(){const f=$("#foot");if(!f)return;const d=D();f.className="band";f.style.paddingBlock="40px";f.innerHTML='<div class="wrap"><div><span class="brand"></span><p class="fc" style="margin:0;max-width:36ch"></p><p class="cp note"></p></div><div><h4 class="h1"></h4><nav class="s"></nav></div><div><h4 class="h2"></h4><div class="r"></div></div></div>';
  f.querySelector(".fc").textContent=d["s_"+cfg.id]+" · "+d["s_"+cfg.id+"_d"];f.querySelector(".cp").textContent=d.f_copy;f.querySelector(".h1").textContent=d.f_sites;f.querySelector(".h2").textContent=d.f_social+" · "+d.f_contact;
  f.querySelector(".s").replaceChildren(...SITES.map(s=>{const a=document.createElement("a");a.href=MAP?MAP.sites[s.id]:s.href;a.dataset.go=s.vc;a.textContent=d["s_"+s.id];return a}));
  const r=f.querySelector(".r");r.dataset.social=cfg.id==="hub"?"all":cfg.id;r.classList.add("col");social(r)}
 /* ---------- continuous orbit: project cards circle a discreet golden planet, like worlds around a sun ---------- */
 const RINGS=new Set(),LAP=40,TAU=Math.PI*2;
 function ring(box,items,reset){
  if(!box)return;let R=box._ring;const d=D();
  if(!R){R=box._ring={th:0,spd:1,tgt:null,inert:0,hover:false,vis:false,box,items:[],cards:[],fly:null,drag:null,front:-1};RINGS.add(R);
   box.classList.add("orbit");box.tabIndex=0;
   box.innerHTML='<div class="o-sky"><div class="o-sun" aria-hidden="true"><span class="brand"></span></div></div><div class="o-ui"><button type="button" class="o-prev">←</button><span class="o-hint"></span><button type="button" class="o-next">→</button></div>';
   const sky=box.querySelector(".o-sky");R.sky=sky;
   box.querySelector(".o-prev").onclick=()=>step(R,-1);box.querySelector(".o-next").onclick=()=>step(R,1);
   box.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();step(R,1)}if(e.key==="ArrowLeft"){e.preventDefault();step(R,-1)}if(e.key==="Enter"&&R.cards[R.front])openCin(R.cards[R.front])});
   sky.addEventListener("pointerover",e=>{R.hover=!!e.target.closest(".o-card")});
   sky.addEventListener("pointerleave",()=>{R.hover=false});
   sky.addEventListener("pointerdown",e=>{if(e.button)return;R.drag={x:e.clientX,t:performance.now(),moved:0};R.inert=0;R.tgt=null;R.open=null});
   addEventListener("pointermove",e=>{const g=R.drag;if(!g)return;const dx=e.clientX-g.x,now=performance.now(),dt=Math.max(8,now-g.t)/1000,dth=-dx/R.rx;g.moved+=Math.abs(dx);R.th+=dth;R.inert=R.inert*.5+(dth/dt)*.5;g.x=e.clientX;g.t=now;if(RM)draw(R)},{passive:true});
   addEventListener("pointerup",()=>{const g=R.drag;if(!g)return;R.drag=null;if(g.moved>8){R.sup=true;setTimeout(()=>{R.sup=false},0)}else R.inert=0});
   sky.addEventListener("click",e=>{if(R.sup)return;const c=e.target.closest(".o-card");if(!c)return;const st=TAU/R.cards.length;let t=+c.dataset.k*st;t+=Math.round((R.th-t)/TAU)*TAU;blip(900);if(RM){R.th=t;draw(R);openCin(c);return}R.tgt=t;R.open=c});
   new IntersectionObserver(es=>es.forEach(x=>{R.vis=x.isIntersecting}),{threshold:.1}).observe(box);
   new ResizeObserver(()=>measure(R)).observe(box);
  }
  box.querySelector(".o-prev").setAttribute("aria-label",d.o_prev);box.querySelector(".o-next").setAttribute("aria-label",d.o_next);box.querySelector(".o-hint").textContent=d.o_hint;
  const apply=()=>{R.items=items;R.cards.forEach(c=>c.remove());R.cards=items.map((it,k)=>{const a=document.createElement("article");a.className="o-card proj";a.dataset.k=k;a.style.setProperty("--art",it.art);a.innerHTML='<div class="art"></div><div class="sym"></div><span class="kind"></span><div class="o-txt"><small class="l1"></small><h3 class="l2"></h3></div>';a.querySelector(".kind").textContent=it.kind==="v"?"▶ "+d.k_video:d.k_photo;a.querySelector("small").textContent=it.cat+" · "+(it.kind==="v"?d.k_video:d.k_photo);a.querySelector("h3").textContent=it.title;R.sky.append(a);return a});R.front=-1;measure(R)};
  if(reset&&R.cards.length&&!RM){R.fly={t0:performance.now(),dir:"out",then:()=>{apply();R.tgt=null;R.fly={t0:performance.now(),dir:"in"}}}}
  else{const first=!R.cards.length;apply();if(first&&!RM)R.fly={t0:performance.now(),dir:"in"}}
 }
 function step(R,dir){const n=R.cards.length;if(!n)return;const st=TAU/n,base=R.tgt!=null?R.tgt:Math.round(R.th/st)*st;R.tgt=base+dir*st;R.open=null;R.inert=0;blip(dir>0?900:700);if(RM){R.th=R.tgt;R.tgt=null;draw(R)}}
 function measure(R){const c=R.cards[0];R.W=R.box.clientWidth;R.H=R.sky.clientHeight;R.w=c?c.offsetWidth:200;R.h=c?c.offsetHeight:250;
  const mob=R.W<700;R.rx=R.W*(mob?.62:.4);R.cy=R.H*.4;R.ry=Math.max(40,Math.min(R.H*.34,R.H-R.cy-R.h*.58-10,R.cy-R.h*.22-6));R.sky.style.setProperty("--cy",R.cy+"px");draw(R)}
 function draw(R){const n=R.cards.length;if(!n||!R.rx)return;const st=TAU/n;let m=1,op=null;
  if(R.fly){const k=Math.min(1,(performance.now()-R.fly.t0)/480),e=k*k*(3-2*k);if(R.fly.dir==="out"){m=1+.9*e;op=1-e}else{m=1+.9*(1-e);op=e}if(k>=1){const f=R.fly;R.fly=null;op=1;if(f.then){f.then();return}}}
  let best=-2,bi=0;
  R.cards.forEach((c,k)=>{const a=R.th-k*st,co=Math.cos(a),dz=(co+1)/2,s=.4+.72*Math.pow(dz,1.3),x=-R.rx*m*Math.sin(a),y=R.ry*m*co;
   c.style.transform=`translate(${(x-R.w/2).toFixed(1)}px,${(y-R.h/2).toFixed(1)}px) scale(${s.toFixed(3)})`;c.style.zIndex=Math.round(dz*100);
   const dim=(1-dz).toFixed(2),tx=Math.max(0,Math.min(1,(dz-.62)/.3)).toFixed(2);if(c._d!==dim){c.style.setProperty("--dim",dim);c._d=dim}if(c._t!==tx){c.style.setProperty("--tx",tx);c._t=tx}
   if(op!=null)c.style.opacity=op===1?"":op;if(co>best){best=co;bi=k}});
  if(R.front!==bi){R.front=bi;R.cards.forEach((c,k)=>c.classList.toggle("front",k===bi))}
 }
 let lastT=0;
 function ringTick(){const now=performance.now(),dt=Math.min(.1,(now-(lastT||now))/1000);lastT=now;const cinOpen=document.getElementById("cinema")?.hidden===false;
  RINGS.forEach(R=>{if(!R.cards.length)return;if(R.fly&&!R.vis){draw(R);return}if(!R.vis||document.hidden)return;
   if(R.drag){draw(R);return}
   if(R.tgt!=null){const df=R.tgt-R.th;R.th+=df*Math.min(1,dt*6);if(Math.abs(df)<.002){R.th=R.tgt;R.tgt=null;R.spd=0;if(R.open){openCin(R.open);R.open=null}}draw(R);return}
   const want=R.hover||cinOpen?0:1;R.spd+=(want-R.spd)*Math.min(1,dt*(want?.9:4));
   const boost=Math.min(Math.abs(vel)*.02,2.5);
   R.th+=dt*R.spd*(TAU/LAP+boost)+R.inert*dt;R.inert*=Math.exp(-dt*2.2);if(Math.abs(R.inert)<.002)R.inert=0;
   draw(R)})}
 /* service pages: one template section filled from the site's srv list [slug,name,h1,lead,[includes],for whom,chip index] */
 let SLUG=MAP?MAP.slug:null;const VC=(SITES.find(s=>s.id===cfg.id)||SITES[0]).vc;
 function srvFill(){const sec=$('[data-page="servico"]');if(!sec)return;const d=D(),list=d.srv||[];if(!list.length)return;const s=list.find(x=>x[0]===SLUG)||list[0];
  $(".sv-k",sec).textContent=d.srv_k;$(".sv-h",sec).textContent=s[2];$(".sv-l",sec).textContent=s[3];$(".sv-f",sec).textContent=s[5];
  $(".sv-i",sec).replaceChildren(...s[4].map(t=>{const li=document.createElement("li");li.textContent=t;return li}));
  $(".sv-cta",sec).dataset.pick=cfg.pickBox+":"+s[6];
  $(".sv-r",sec).replaceChildren(...list.filter(x=>x!==s).map(x=>{const a=document.createElement("a");a.className="btn ghost sm mag";a.href="#servico/"+x[0];a.textContent=x[1];return a}));relink()}
 /* in the published build, turn #page and *.html links into the real page URLs */
 function relink(){if(!MAP)return;$$("a[href]").forEach(a=>{const h=a.getAttribute("href");if(h[0]==="#"){const u=MAP.pages[h.slice(1)];if(u!=null){a.setAttribute("href",u);a.dataset.go=VC}}else if(SITEF[h])a.setAttribute("href",MAP.sites[SITEF[h]])})}
 function render(){const d=D();document.documentElement.lang=L==="pt"?"pt-BR":L;
  $$("[data-i]").forEach(el=>{const v=d[el.dataset.i];if(typeof v==="string")el.textContent=v});
  $$("[data-ia]").forEach(el=>{const v=d[el.dataset.ia];if(v)el.setAttribute("aria-label",v)});
  $$(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===L));
  $$("[data-split]").forEach(h=>{const v=d[h.dataset.split];if(!v)return;h.replaceChildren();v.split(" ").forEach((w,i)=>{const s=document.createElement("span");s.className="w";s.textContent=w;s.style.transitionDelay=(i*70)+"ms";h.append(s," ")})});
  $$("[data-marq]").forEach(tk=>{const a=d[tk.dataset.marq];if(!a)return;tk.replaceChildren(...[...a,...a,...a,...a].map(w=>{const s=document.createElement("span");s.textContent=w;return s}))});
  $$("[data-crew]").forEach(box=>box.replaceChildren(...box.dataset.crew.split(",").map(mate)));
  $$("[data-chips]").forEach(box=>chips(box,d[box.dataset.chips]));
  $$("[data-mani]").forEach(m=>{const v=d[m.dataset.mani],g=d[m.dataset.mani+"_gold"]||[];m.replaceChildren();v.split(" ").forEach(w=>{const s=document.createElement("span");s.className="mw"+(g.includes(w)?" gold":"");s.textContent=w;m.append(s," ")})});
  eco();foot();$$("[data-social]").forEach(social);
  const b=$("#snd");if(b){b.setAttribute("aria-pressed",SND.on);b.setAttribute("aria-label",d[SND.on?"snd_off":"snd_on"])}
  cfg.build&&cfg.build(d,L,{chips,mate,ring});srvFill();relink();
 }
 $$(".lang button").forEach(b=>b.onclick=()=>{const l=b.dataset.l;try{localStorage.setItem("s53lang",l)}catch(e){}if(MAP){if(l!==L&&MAP.alt[l])location.href=MAP.alt[l];return}L=l;render();document.body.classList.add("ready")});
 $("#menu")?.addEventListener("click",()=>$("#links").classList.toggle("open"));
 $("#ecoBtn")?.addEventListener("click",e=>{e.stopPropagation();const p=$("#eco"),o=p.hidden;p.hidden=!o;$("#ecoBtn").setAttribute("aria-expanded",o)});
 document.addEventListener("click",e=>{const p=$("#eco");if(p&&!p.hidden&&!e.target.closest("#eco,#ecoBtn")){p.hidden=true;$("#ecoBtn").setAttribute("aria-expanded","false")}});
 /* back buttons on every inner page + a floating one when scrolled */
 const PG=$$("[data-page]"),HOME=MAP?MAP.homePage:(PG[0]&&PG[0].dataset.page),BACK=MAP?MAP.back:"#"+HOME;
 PG.forEach(p=>{if(p.dataset.page===HOME)return;const b=p.querySelector(".band");if(!b)return;const w=document.createElement("div");w.className="wrap backrow";const a=document.createElement("a");a.className="backb";a.href=BACK;a.dataset.back="";a.dataset.i="back";w.append(a);b.prepend(w)});
 let fab=null;if(PG.length&&!(MAP&&MAP.page===HOME)){fab=document.createElement("a");fab.id="backfab";fab.className="backb glass";fab.href=BACK;fab.dataset.back="";fab.dataset.i="back";document.body.append(fab)}
 const hist=[];
 document.addEventListener("click",e=>{const a=e.target.closest("[data-back]");if(!a)return;e.preventDefault();
  if(MAP){let same=false;try{same=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(x){}if(same&&history.length>1)history.back();else location.href=a.getAttribute("href");return}
  hist.pop();location.hash=hist.pop()||HOME});
 render();

 /* ---------- veil between sites ---------- */
 const veil=document.createElement("div");veil.id="veil";document.body.append(veil);
 document.addEventListener("click",e=>{const a=e.target.closest("a[data-go]");if(!a||e.metaKey||e.ctrlKey||a.target==="_blank")return;e.preventDefault();veil.style.setProperty("--vc",a.dataset.go||"#001F34");veil.style.setProperty("--vx",e.clientX+"px");veil.style.setProperty("--vy",e.clientY+"px");veil.classList.add("in");whoosh(.9,.18);let h=a.getAttribute("href");if(MAP&&a.dataset.pick)h=h.split("?")[0]+"?pick="+encodeURIComponent(a.dataset.pick);setTimeout(()=>{location.href=h},RM?0:520)});
 addEventListener("pageshow",()=>veil.classList.remove("in"));

 /* ---------- router (one site, several pages) ---------- */
 const pages=$$("[data-page]");let warp=0,warpT=0;const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||RM)return;const b=e.target,end=+b.dataset.n,t0=performance.now();io.unobserve(b);const st=t=>{const k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(end*(1-(1-k)**3));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.6});
 function route(first){if(!pages.length){$$("[data-n]").forEach(b=>io.observe(b));return}
  let id,slug=null;if(MAP){id=MAP.page;slug=MAP.slug}else{[id,slug=null]=location.hash.slice(1).split("/");if(!pages.some(p=>p.dataset.page===id)){id=HOME;slug=null}}
  if(id==="servico"){SLUG=slug;srvFill()}
  const key=slug?id+"/"+slug:id,nav=id==="servico"?cfg.srvList:id,navH=MAP?MAP.pages[nav]:"#"+nav;
  pages.forEach(p=>p.classList.toggle("on",p.dataset.page===id));$$("[data-nav]").forEach(a=>a.getAttribute("href")===navH?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  $("#links")?.classList.remove("open");if(!first){scrollTo({top:0,behavior:"instant"});warpT=performance.now();warp=1;whoosh(.6,.08)}
  if(hist[hist.length-1]!==key)hist.push(key);document.body.dataset.pg=id===HOME?"first":"inner";
  const pg=pages.find(p=>p.dataset.page===id);$$("[data-n]",pg).forEach(b=>{if(!RM)b.textContent="0";io.observe(b)});cfg.onRoute&&cfg.onRoute(id)}
 addEventListener("hashchange",()=>route(false));
 function applyPick(v){const [box,idx]=v.split(":"),el=$("#"+box);if(!el)return;const sel=chipSel.get(box)||new Set();sel.clear();sel.add(+idx);chipSel.set(box,sel);el.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-pressed",i===+idx))}
 document.addEventListener("click",e=>{const a=e.target.closest("[data-pick]");if(a&&!MAP)applyPick(a.dataset.pick)});
 route(true);
 if(MAP){const pk=new URLSearchParams(location.search).get("pick");if(pk&&/^[a-z_]+:\d+$/.test(pk))applyPick(pk)}

 /* ---------- boot ---------- */
 const boot=$("#boot");const ready=()=>{document.body.classList.add("ready");boot&&boot.classList.add("off")};
 if(boot&&!RM){let n=3;const iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);ready()}else $("#count").textContent=n},450);boot.onclick=()=>{clearInterval(iv);ready()}}else{boot&&(boot.hidden=true);setTimeout(ready,RM?0:(cfg.readyDelay||0))}

 /* ---------- sky, stars, LED, cursor ---------- */
 const cv=$("#stars"),cx=cv.getContext("2d");let W,H,stars=[],seed=53;
 const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 function size(){const dp=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dp;cv.height=H*dp;cx.setTransform(dp,0,0,dp,0,0);seed=53;stars=Array.from({length:Math.round(W*H/5200)},()=>({x:rnd()*W,y:rnd()*H*3,z:rnd()*.9+.1,p:rnd()*6.28}))}
 new ResizeObserver(size).observe(document.documentElement);size();
 let mx=innerWidth*.7,my=innerHeight*.3,tx=mx,ty=my,vel=0,lastY=scrollY,tt=0,mq=0,fc=0;
 addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY},{passive:true});
 const stops=cfg.sky||[[0,[68,26,27]],[.3,[0,31,52]],[.65,[0,10,19]],[1,[0,31,52]]];
 function sky(p){let a=stops[0],b=stops[stops.length-1];for(let i=0;i<stops.length-1;i++)if(p>=stops[i][0]&&p<=stops[i+1][0]){a=stops[i];b=stops[i+1];break}const k=(p-a[0])/((b[0]-a[0])||1);return`rgb(${a[1].map((v,i)=>Math.round(v+(b[1][i]-v)*k))})`}
 const cur=$("#cur"),led=$("#led"),skyEl=$("#sky"),starTint=cfg.stars||[255,235,200];
 function frame(){
  tt+=.016;mx+=(tx-mx)*.12;my+=(ty-my)*.12;const sy=scrollY;vel+=((sy-lastY)-vel)*.1;lastY=sy;warp=warpT?Math.max(0,1-(performance.now()-warpT)/550):0;
  const max=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=Math.min(1,sy/max);
  skyEl.style.background=`radial-gradient(120% 80% at 50% 0%,rgba(255,255,255,.06),transparent 60%),${sky(p)}`;
  led.style.setProperty("--x",mx+"px");led.style.setProperty("--y",my+"px");cur.style.transform=`translate(${mx}px,${my}px)`;
  cx.clearRect(0,0,W,H);const ox=mx/W-.5,oy=my/H-.5,st=warp*60;
  for(const s of stars){const y=((s.y-sy*s.z*.5)%(H*3)+H*3)%(H*3);if(y>H+4)continue;const a=.35+.65*Math.abs(Math.sin(tt*1.5+s.p))*s.z;cx.fillStyle=`rgba(${starTint[0]},${starTint[1]-s.z*30|0},${starTint[2]-s.z*40|0},${a})`;cx.fillRect(s.x-ox*30*s.z,y-oy*20*s.z-st*s.z,s.z*1.8,s.z*1.8+st*s.z*2)}
  mq-=1+Math.abs(vel)*.4;$$("[data-marq]").forEach(tk=>{const half=tk.scrollWidth/2;if(half&&-mq>half)mq+=half;tk.style.transform=`translateX(${mq}px)`});
  const mid=innerHeight*.62;$$(".mw").forEach(w=>{const r=w.getBoundingClientRect();w.classList.toggle("lit",r.top<mid)});
  if(SND.f&&SND.on&&(fc++%6===0))SND.f.frequency.setTargetAtTime(260+p*700+Math.min(Math.abs(vel)*25,1100)+warp*900,SND.ctx.currentTime,.25);
  ringTick();if(fab)fab.classList.toggle("show",document.body.dataset.pg==="inner"&&sy>380);
  cfg.onFrame&&cfg.onFrame({p,vel,mx,my,tt,W,H});
  if(!RM)requestAnimationFrame(frame);
 }
 frame();if(RM)addEventListener("scroll",()=>frame(),{passive:true});

 /* ---------- tilt, magnetic, cursor label (delegated so new content works) ---------- */
 let tiltEl=null,magEl=null;
 addEventListener("pointermove",e=>{
  const t=e.target.closest(".tilt");if(tiltEl&&tiltEl!==t){tiltEl.style.transform="";tiltEl=null}
  if(t){tiltEl=t;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;t.style.setProperty("--mx",x*100+"%");t.style.setProperty("--my",y*100+"%");if(!RM)t.style.transform=`rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*8}deg)`}
  const m=e.target.closest(".mag");if(magEl&&magEl!==m){magEl.style.transform="";magEl=null}
  if(m&&!RM){magEl=m;const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`}
  const pl=e.target.closest("[data-play],.o-card");cur.classList.toggle("big",!!pl);cur.textContent=pl?D().play:"";
 },{passive:true});

 /* ---------- cinema ---------- */
 const cin=document.createElement("div");cin.id="cinema";cin.hidden=true;cin.innerHTML='<div class="scr"><button class="btn sm ghost x" type="button"></button><div><h3></h3><p></p></div></div>';document.body.append(cin);
 const closeCin=()=>{cin.hidden=true};cin.addEventListener("click",e=>{if(e.target===cin||e.target.closest(".x"))closeCin()});addEventListener("keydown",e=>{if(e.key==="Escape")closeCin()});
 function openCin(pl){const d=D();cin.querySelector(".scr").style.setProperty("--art",getComputedStyle(pl).getPropertyValue("--art"));cin.querySelector("h3").textContent=pl.querySelector("h3")?.textContent||"";cin.querySelector("p").textContent=pl.querySelector("small")?.textContent||"";cin.querySelector(".x").textContent=d.close+" ✕";cin.hidden=false;whoosh(.7,.12)}
 document.addEventListener("click",e=>{const pl=e.target.closest("[data-play]");if(pl)openCin(pl)});

 /* ---------- carousels ---------- */
 $$(".carousel").forEach(c=>{const row=$(".row",c),mv=k=>{const it=row.querySelector(".proj");row.scrollBy({left:k*((it?it.offsetWidth:300)+20),behavior:"smooth"})};$("[data-prev]",c)?.addEventListener("click",()=>mv(-1));$("[data-next]",c)?.addEventListener("click",()=>mv(1));row.addEventListener("keydown",e=>{if(e.key==="ArrowRight")mv(1);if(e.key==="ArrowLeft")mv(-1)})});

 /* ---------- step forms ---------- */
 $$(".mform").forEach(f=>{let s=0;const steps=$$(".step",f),bar=$(".bar i",f),n=steps.length-1;
  const show=i=>{s=i;steps.forEach(x=>x.classList.toggle("on",+x.dataset.s===i));bar.style.width=Math.min(100,(i+1)*(100/n))+"%";const inp=steps[i].querySelector("input");if(inp)inp.focus({preventScroll:true})};
  $$(".nx",f).forEach(b=>b.onclick=()=>{const inp=steps[s].querySelector("input[required]");if(inp&&!inp.value.trim()){inp.focus();return}show(s+1)});
  $$(".bk",f).forEach(b=>b.onclick=()=>show(s-1));
  $$("input",f).forEach(inp=>inp.addEventListener("keydown",e=>{if(e.key==="Enter"&&!inp.closest(".step").querySelector("[type=submit]")){e.preventDefault();steps[s].querySelector(".nx")?.click()}}));
  f.addEventListener("submit",e=>{e.preventDefault();const last=steps[n-1].querySelector("input");if(last&&!last.value.trim()){last.focus();return}const nm=($("input[autocomplete=name]",f)?.value||"").trim().split(" ")[0];const d=D();$(".doneT",f).textContent=d.done.replace("{n}",nm);
   const picked=$$(".chips [aria-pressed=true]",f).map(b=>b.textContent).join(", ")||"-",full=($("input[autocomplete=name]",f)?.value||"").trim(),k=(last?.value||"").trim();
   const w=$(".waGo",f);if(w)w.href="https://wa.me/5598981603956?text="+encodeURIComponent(d.wa_msg.replace("{n}",full).replace("{s}",d["s_"+cfg.id]).replace("{c}",picked).replace("{k}",k));show(n);whoosh(2,.28);const ds=steps[n];ds.classList.remove("go");void ds.offsetWidth;ds.classList.add("go")});
  show(0)});

 /* ---------- protect media ---------- */
 document.addEventListener("contextmenu",e=>{if(e.target.closest(".proj,.rocket,.brand,.mate,img,.scr"))e.preventDefault()});
 return {L:()=>L,D};
}
window.S53={start,$,$$,RM};
})();
