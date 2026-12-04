(function(){
"use strict";
var $=function(s){return document.querySelector(s)};

/* ---------- figuras SVG ---------- */
var PI2=Math.PI*2;
function svg(inner,label){return '<svg viewBox="0 0 360 150" role="img" aria-label="'+label+'">'+inner+'</svg>'}
function T(x,y,s,a,c){return '<text class="'+(c||'t')+'" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'">'+s+'</text>'}
function poly(n,f,x0,x1,cls){var p=[],i;for(i=0;i<=n;i++){p.push((x0+(x1-x0)*i/n).toFixed(1)+','+f(i/n,i).toFixed(1))}return '<polyline class="'+(cls||'s1')+'" points="'+p.join(' ')+'"/>'}
function axis(y,x0,x1){return '<line class="ax" x1="'+(x0||8)+'" x2="'+(x1||352)+'" y1="'+y+'" y2="'+y+'"/>'}
function arrow(x1,x2,y,n){var d=x2>x1?1:-1;return '<line class="s'+n+'" x1="'+x1+'" x2="'+(x2-d*6)+'" y1="'+y+'" y2="'+y+'"/><path class="ah'+n+'" d="M'+x2+' '+y+' l'+(-8*d)+' -5 v10z"/>'}
function boxes(){return '<rect class="bx" x="14" y="20" width="64" height="110" rx="6"/><rect class="bx" x="282" y="20" width="64" height="110" rx="6"/>'+T(46,80,'A','middle','tq')+T(314,80,'B','middle','tq')}
function bitsRow(bits,y){var s='',k;for(k=0;k<bits.length;k++){s+=T(10+340*(k+.5)/bits.length,y,bits[k])}return s}
var BITS5=[1,0,1,1,0];
var FIG={
 analog:function(){return svg(axis(75)+poly(300,function(t){return 75-50*Math.sin(PI2*2.5*t)},10,350)+T(180,144,'tempo'),'Onda sinusoidal contínua')},
 ask:function(){var s='',k;for(k=1;k<5;k++){s+='<line class="dash" x1="'+(10+68*k)+'" x2="'+(10+68*k)+'" y1="14" y2="128"/>'}
  return svg(s+axis(75)+poly(500,function(t){var b=BITS5[Math.min(4,Math.floor(t*5))];return 75-(b?50:18)*Math.sin(PI2*25*t)},10,350)+bitsRow(BITS5,144),'Portadora cuja amplitude varia entre dois níveis para os bits 1 0 1 1 0')},
 fsk:function(){var ph=0,s='',k;for(k=1;k<5;k++){s+='<line class="dash" x1="'+(10+68*k)+'" x2="'+(10+68*k)+'" y1="14" y2="128"/>'}
  return svg(s+axis(75)+poly(500,function(t,i){var b=BITS5[Math.min(4,Math.floor(t*5))];ph+=PI2*(b?9:4)/100;return 75-45*Math.sin(ph)},10,350)+bitsRow(BITS5,144),'Portadora de amplitude constante com duas frequências diferentes para os bits 1 0 1 1 0')},
 att:function(){return svg(axis(75,8,160)+axis(75,200,352)+poly(150,function(t){return 75-48*Math.sin(PI2*3*t)},10,150)+poly(150,function(t){return 75-16*Math.sin(PI2*3*t)},210,350,'s2')+arrow(164,196,75,1)+T(80,142,'à saída do emissor')+T(280,142,'no recetor')+T(180,66,'canal'),'Onda à saída do emissor e a mesma onda com menor amplitude no recetor')},
 dist:function(){return svg(axis(75,8,160)+axis(75,200,352)+poly(150,function(t){return 75-46*Math.sin(PI2*2*t)},10,150)+poly(150,function(t){return 75-46*Math.tanh(4*Math.sin(PI2*2*t))},210,350,'s2')+arrow(164,196,75,1)+T(80,142,'à saída do emissor')+T(280,142,'no recetor')+T(180,66,'canal'),'Onda sinusoidal à saída do emissor e onda de forma alterada no recetor')},
 noise:function(){var r=function(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
  return svg(axis(75)+poly(300,function(t,i){return 75-38*Math.sin(PI2*2.5*t)+(r(i)-.5)*28},10,350)+T(180,144,'sinal recebido'),'Onda sinusoidal com pequenas variações aleatórias sobrepostas')},
 simplex:function(){return svg(boxes()+arrow(92,268,75,1),'Dois equipamentos com uma seta de A para B')},
 half:function(){return svg(boxes()+T(180,36,'instante t₁')+arrow(92,268,46,1)+T(180,92,'instante t₂')+arrow(268,92,104,2),'Dois equipamentos que transmitem em sentidos opostos, em instantes diferentes')},
 full:function(){return svg(boxes()+T(180,36,'mesmo instante t₁')+arrow(92,268,56,1)+arrow(268,92,96,2),'Dois equipamentos que transmitem em sentidos opostos ao mesmo tempo')},
 tdm:function(){var s='',k;for(k=0;k<6;k++){s+='<rect class="f'+(k%3+1)+'" x="'+(20+53*k)+'" y="40" width="50" height="50" rx="3"/>'+T(45+53*k,70,'F'+(k%3+1),'middle','tw')}
  return svg(s+axis(104,14,346)+T(330,126,'tempo →','end')+T(20,126,'F1, F2 e F3: fontes','start'),'Três fontes a ocupar o mesmo canal em intervalos de tempo alternados')},
 fdm:function(){var s='',k;for(k=0;k<3;k++){s+='<rect class="f'+(k+1)+'" x="'+(40+100*k)+'" y="30" width="70" height="76" rx="3"/>'+T(75+100*k,72,'S'+(k+1),'middle','tw')}
  return svg(s+axis(112,14,346)+T(330,134,'frequência →','end')+T(20,134,'S1, S2 e S3: sinais','start'),'Três sinais lado a lado, cada um numa faixa de frequências diferente')},
 trama:function(){return svg('<path class="ax" d="M14 62 V50 H346 V62"/>'+T(180,38,'?','middle','tq')+'<rect class="bx" x="14" y="72" width="92" height="46"/><rect class="bx" x="110" y="72" width="140" height="46"/><rect class="bx" x="254" y="72" width="92" height="46"/>'+T(60,100,'Cabeçalho','middle','ti')+T(180,100,'Dados','middle','ti')+T(300,100,'Terminação','middle','ti'),'Bloco com cabeçalho, dados e terminação')},
 nrz:function(){var b=[1,0,1,1,0,0,1],d='M10 '+(b[0]?40:110),k,s='';for(k=0;k<7;k++){if(k>0)d+=' V'+(b[k]?40:110);d+=' H'+(10+340*(k+1)/7);s+='<line class="dash" x1="'+(10+340*k/7)+'" x2="'+(10+340*k/7)+'" y1="28" y2="130"/>'}
  return svg(s+'<path class="s1" d="'+d+'"/>'+bitsRow(b,20),'Sinal com nível alto para o bit 1 e nível baixo para o bit 0, sem transição a meio do bit')},
 man:function(){var b=[1,0,1,1,0,0,1],hi=40,lo=110,d='',k,s='',x0,xm,x1,a,c;for(k=0;k<7;k++){x0=10+340*k/7;xm=x0+340/14;x1=x0+340/7;a=b[k]?lo:hi;c=b[k]?hi:lo;d+=(k?' V'+a:'M'+x0+' '+a)+' H'+xm+' V'+c+' H'+x1;s+='<line class="dash" x1="'+x0+'" x2="'+x0+'" y1="28" y2="130"/>'}
  return svg(s+'<path class="s1" d="'+d+'"/>'+bitsRow(b,20),'Sinal com uma transição no meio de cada bit')}
};

/* ---------- perguntas: carregadas de perguntas.json (a resposta certa está sempre em o[0]; é baralhada em jogo) ---------- */
var Q=[];

/* ---------- estado ---------- */
var COLS=[{n:"Azul",g:"●"},{n:"Laranja",g:"▲"},{n:"Verde",g:"■"},{n:"Roxo",g:"◆"}];
var N=15, deck=[], idx=0, score=0, streak=0, right=0, misses=[], state="idle";
var cur=null, balloons=[], elapsed=0, last=0, TT=14, raf=0, muted=false;
var sky=$("#sky");

function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function show(id){document.body.classList.toggle("playing",id==="game");["intro","game","end"].forEach(function(s){$("#"+s).hidden=(s!==id)});window.scrollTo(0,0)}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}

/* ---------- som ---------- */
var ac=null;
function AC(){try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)()}if(ac.state==="suspended"){ac.resume()}}catch(e){ac=null}return ac}
function tone(f,d,type,v,t0,f2){if(muted||!AC())return;var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(t0||0);o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2){o.frequency.exponentialRampToValueAtTime(f2,t+d)}g.gain.setValueAtTime(v||.15,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02)}
function sPop(){if(muted||!AC())return;var len=Math.floor(ac.sampleRate*.12),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0),i;for(i=0;i<len;i++){d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}var s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.5;s.connect(g);g.connect(ac.destination);s.start()}
function sOk(){tone(523,.14,"sine",.16);tone(784,.22,"sine",.16,.12)}
function sBad(){tone(220,.28,"sawtooth",.1,0,110)}

/* ---------- identificação e logótipos ---------- */
var FIELDS=["fN1","fN2","fTur"];
function sv(k,v){try{localStorage.setItem("balao:"+k,v)}catch(e){}}
function ld(k){try{return localStorage.getItem("balao:"+k)||""}catch(e){return ""}}
FIELDS.forEach(function(id){var el=$("#"+id);el.value=ld(id);el.addEventListener("input",function(){sv(id,el.value)})});
function idText(){var n=[$("#fN1").value.trim(),$("#fN2").value.trim()].filter(Boolean).join(" e "),t=$("#fTur").value.trim();
  return "Tema: Características Físicas e Tipos de Transmissão de Dados · UFCD 6127 Redes – Comunicação de dados"+(n?" · "+n:"")+(t?" · "+t:"")}

/* ---------- jogo ---------- */
function start(){AC();deck=shuffle(Q).slice(0,N);idx=0;score=0;streak=0;right=0;misses=[];$("#idline").textContent=idText();$("#prog").innerHTML=new Array(N+1).join("<span></span>");$("#idline2").textContent=idText();show("game");round()}

function round(){
  var q=deck[idx];state="play";elapsed=0;last=0;
  var order=shuffle([0,1,2,3]); /* caixa j mostra opts[order[j]] */
  cur={q:q,order:order,ok:order.indexOf(0)};
  var dots=$("#prog").children;for(var d=0;d<dots.length;d++){if(d===idx)dots[d].className="cur"}
  $("#sQ").textContent=(idx+1)+"/"+N;$("#sP").textContent=score;$("#sS").textContent=streak;
  $("#qtext").textContent=q.q;
  var fig=$("#qfig"),qc=$("#qcard");
  if(q.f){fig.innerHTML=FIG[q.f]();fig.hidden=false;qc.classList.remove("nofig")}else{fig.innerHTML="";fig.hidden=true;qc.classList.add("nofig")}
  $("#answers").innerHTML=order.map(function(oi,j){return '<div class="ans" style="--c:var(--c'+j+')" id="ans'+j+'"><span class="g" aria-hidden="true">'+COLS[j].g+'</span><span class="cn">'+(j+1)+" · "+COLS[j].n+'</span><span class="tx">'+esc(q.o[oi])+'</span></div>'}).join("");
  sky.innerHTML="";
  var lanes=shuffle([0,1,2,3]);
  TT=Math.max(7.2,16-idx*.6);
  balloons=[0,1,2,3].map(function(j){
    var el=document.createElement("div");el.className="balloon";el.dataset.j=j;el.style.setProperty("--c","var(--c"+j+")");
    el.setAttribute("role","button");el.setAttribute("aria-label","Balão "+COLS[j].n.toLowerCase());
    el.innerHTML='<div class="body" aria-hidden="true">'+COLS[j].g+'</div>';sky.appendChild(el);
    return {j:j,el:el,lane:lanes[j],jit:(Math.random()-.5)*.1,f:.9+Math.random()*.22,ph:Math.random()*6.28,sw:.8+Math.random()*.8,p:0,alive:true}
  });
  cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
}

function frame(ts){
  if(state!=="play")return;
  var dt=last?Math.min((ts-last)/1000,.1):0;last=ts;elapsed+=dt;
  var W=sky.clientWidth,H=sky.clientHeight,bw=Math.max(66,Math.min(100,W/7)),bh=bw*1.3,timeout=false;
  sky.style.setProperty("--bw",bw+"px");
  balloons.forEach(function(b){
    if(!b.alive)return;
    b.p=elapsed/(TT*b.f);
    var cx=(b.lane+.5)/4*W+b.jit*W+Math.sin(elapsed*b.sw+b.ph)*9;
    var y=H-b.p*(H+bh+20);
    b.x=cx;b.y=y;
    b.el.style.transform="translate("+(cx-bw/2).toFixed(1)+"px,"+y.toFixed(1)+"px)";
    if(b.p>=1&&b.j===cur.ok)timeout=true;
  });
  if(timeout){resolve("timeout",cur.ok)}else{raf=requestAnimationFrame(frame)}
}

function burst(b,color){
  var bw=sky.clientWidth,n=14,i,w=parseFloat(getComputedStyle(sky).getPropertyValue("--bw"))||72;
  for(i=0;i<n;i++){var p=document.createElement("i"),a=i/n*6.283,d=40+Math.random()*50;
    p.style.cssText="position:absolute;left:"+(b.x)+"px;top:"+(b.y+w*.5)+"px;width:8px;height:8px;border-radius:50%;background:"+color+";pointer-events:none";
    sky.appendChild(p);
    if(p.animate){var an=p.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate("+Math.cos(a)*d+"px,"+Math.sin(a)*d+"px) scale(.2)",opacity:0}],{duration:420,easing:"ease-out"});an.onfinish=(function(q){return function(){q.remove()}})(p)}else{p.remove()}}
}

function pop(j){
  if(state!=="play")return;var b=balloons[j];if(!b||!b.alive)return;
  b.alive=false;sPop();burst(b,getComputedStyle(b.el).getPropertyValue("--c")?"var(--c"+j+")":"#fff");b.el.remove();
  resolve(j===cur.ok?"ok":"wrong",j,b.p);
}
sky.addEventListener("pointerdown",function(e){var el=e.target.closest(".balloon");if(el){e.preventDefault();pop(+el.dataset.j)}});
document.addEventListener("keydown",function(e){
  if(state==="play"&&/^[1-4]$/.test(e.key)){pop(+e.key-1)}
  else if(state==="feedback"&&e.key==="Enter"){var nb=$("#btnNext");if(nb&&document.activeElement!==nb){nb.click()}}
});

function resolve(kind,j,p){
  state="feedback";cancelAnimationFrame(raf);
  var q=cur.q,gain=0,head,cls;
  balloons.forEach(function(b){if(b.alive){b.el.classList.add("gone")}});
  if(kind==="ok"){streak++;right++;gain=100+Math.round(100*Math.max(0,1-p))+10*Math.min(streak,5);score+=gain;head="Certo! +"+gain+" pontos";cls="ok";sOk()}
  else{streak=0;cls="bad";head=kind==="timeout"?"O balão certo saiu do ecrã":"Balão errado";sBad();misses.push(q)}
  $("#sP").textContent=score;$("#sS").textContent=streak;
  $("#prog").children[idx].className=(kind==="ok"?"ok":"bad");
  for(var k=0;k<4;k++){var a=$("#ans"+k);if(k===cur.ok){a.classList.add("right")}else{a.classList.add("dim")}}
  var okTxt=q.o[0],last=idx===N-1;
  var fb=document.createElement("div");fb.className="fb";
  fb.innerHTML='<div class="fbcard '+cls+'" role="status"><h3>'+head+'</h3><p class="right-ans">Resposta certa: '+esc(okTxt)+' (caixa '+COLS[cur.ok].n.toLowerCase()+')</p><p>'+esc(q.w)+'</p><div><button class="btn" id="btnNext">'+(last?"Ver resultado":"Seguinte")+'</button></div></div>';
  sky.appendChild(fb);var nb=fb.querySelector("#btnNext");nb.focus({preventScroll:true});
  nb.addEventListener("click",function(){idx++;if(idx>=N){finish()}else{round()}});
}

function finish(){
  state="idle";
  $("#eScore").textContent=score;$("#eRight").textContent=right+" de "+N;
  $("#eMsg").textContent=right>=13?"Excelente! Dominas as características físicas e os tipos de transmissão.":right>=10?"Muito bom. Só te faltam alguns pormenores.":right>=7?"Bom caminho. Revê os pontos abaixo e tenta outra vez.":"Revê os apontamentos da aula e as explicações abaixo, depois joga de novo.";
  var rc=$("#reviewCard");
  if(misses.length){rc.hidden=false;$("#review").innerHTML=misses.map(function(q){return '<li><b>'+esc(q.q)+'</b><br>Resposta: '+esc(q.o[0])+'. '+esc(q.w)+'</li>'}).join("")}else{rc.hidden=true}
  show("end");
}

function home(){state="idle";cancelAnimationFrame(raf);show("intro")}
var btnStart=$("#btnStart");btnStart.disabled=true;btnStart.textContent="A carregar perguntas…";
fetch("perguntas.json").then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(d){Q=d;btnStart.disabled=false;btnStart.textContent="Começar o jogo"}).catch(function(){btnStart.textContent="Não foi possível carregar as perguntas"});
btnStart.addEventListener("click",start);
$("#btnAgain").addEventListener("click",start);
$("#btnHome").addEventListener("click",home);
$("#btnExit").addEventListener("click",home);
$("#btnSound").addEventListener("click",function(){muted=!muted;this.textContent="Som: "+(muted?"desligado":"ligado");this.setAttribute("aria-pressed",String(!muted))});
})();
