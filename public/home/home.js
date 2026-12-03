/* Home page behaviour, ported from the approved prototype. Loaded by
   components/HomeClient.tsx, which calls window.__homeInit() on mount and the
   returned function on unmount. Timers, frame loops, window listeners and the
   WebGL context are all tracked so client-side navigation leaves nothing behind. */
window.__homeInit=function(){
var __alive=true,__iv=[],__to=[],__ls=[],__R={};
var setInterval=function(f,ms){var id=window.setInterval(f,ms);__iv.push(id);return id;};
var setTimeout=function(f,ms){var id=window.setTimeout(function(){if(__alive)f();},ms);__to.push(id);return id;};
var requestAnimationFrame=function(f){return window.requestAnimationFrame(function(t){if(__alive)f(t);});};
function __on(tg,ev,fn,o){tg.addEventListener(ev,fn,o);__ls.push([tg,ev,fn,o]);}

var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var root=document.documentElement;
function css(v){return getComputedStyle(root).getPropertyValue(v).trim();}

function isDark(){return root.getAttribute('data-theme')==='dark';}
var __mo=new MutationObserver(function(){if(window.__twinTheme)window.__twinTheme();});__mo.observe(root,{attributes:true,attributeFilter:['data-theme']});__R.mo=__mo;

/* rotating word */
var words=['grows','scales','modernises','protects'],wi=0,rot=document.getElementById('rot');
if(!reduce)setInterval(function(){rot.style.opacity=0;rot.style.transform='translateY(-8px)';setTimeout(function(){wi=(wi+1)%words.length;rot.textContent=words[wi];rot.style.transform='translateY(8px)';requestAnimationFrame(function(){rot.style.opacity=1;rot.style.transform='none';});},400);},2600);

/* count-up */
document.querySelectorAll('[data-count]').forEach(function(el){
  var n=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
  if(reduce){el.textContent=pre+n+suf;return;}
  var t0=null;function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1400);var e=1-Math.pow(1-k,3);el.textContent=pre+Math.round(n*e)+suf;if(k<1)requestAnimationFrame(step);}
  el.textContent=pre+'0'+suf;setTimeout(function(){requestAnimationFrame(step);},300);
});


/* case carousel: drag to scroll + arrows */
var cases=document.getElementById('cases'),cd=null,moved=false;
cases.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;cd={x:e.clientX,s:cases.scrollLeft};moved=false;});
__on(window,'pointermove',function(e){if(!cd)return;var dx=e.clientX-cd.x;if(Math.abs(dx)>4){moved=true;cases.classList.add('dragging');}cases.scrollLeft=cd.s-dx;});
__on(window,'pointerup',function(){if(!cd)return;cd=null;setTimeout(function(){cases.classList.remove('dragging');},0);});
cases.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false;}},true);
function step(d){var c=cases.querySelector('.case');cases.scrollBy({left:d*(c.offsetWidth+14),behavior:reduce?'auto':'smooth'});}
document.getElementById('prevC').addEventListener('click',function(){step(-1);});
document.getElementById('nextC').addEventListener('click',function(){step(1);});

/* skills */
var sk=document.querySelectorAll('#skills button'),skT=document.getElementById('skillText');
sk.forEach(function(b,i){b.setAttribute('aria-pressed',i===0?'true':'false');b.addEventListener('click',function(){sk.forEach(function(x){x.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed','true');skT.textContent=b.dataset.s;var sg=document.getElementById('skillGo');if(sg&&b.dataset.h){sg.setAttribute('href',b.dataset.h);}skT.classList.remove('fade');void skT.offsetWidth;skT.classList.add('fade');});});

/* ROI bars fill on load */
setTimeout(function(){document.getElementById('bars').classList.add('on');},400);
/* career scrubber */
var C=[
 {co:'Cadworld Infosystems',y0:2000,y1:2005,meta:'Apr 2000 – Mar 2005 · R&D Lead, CAD/GIS Automation · India & Canada',p:'Led a 30-member photogrammetry team and built an early satellite + aerial imagery pipeline, delivered with OSIG (Canada) into the data pipeline behind Google\'s 3D mapping.',out:['30-member team','Satellite + aerial → 3D mapping','Productivity +50%']},
 {co:'M. N. Dastur',y0:2005,y1:2015,meta:'Apr 2005 – Apr 2015 · Technology Lead, Engineering Systems',p:'Moved a firm with 50 years of 2D drafting practice onto BIM-based virtual engineering across 32 disciplines.',out:['Delivery cycle −30%','Workforce dependency −68%','32 disciplines']},
 {co:'Tata Steel',y0:2015,y1:2019,meta:'May 2015 – Dec 2018 · Senior Manager, Virtual Engineering & Business Process',p:'Industry-first drone-based 3D modelling, LiDAR and digital twins across 800+ acres of a live brownfield steel plant.',out:['~30% revenue leakage recovered','Rework −20%','Industry first']},
 {co:'Gunung Raja Paksi',y0:2019,y1:2022,meta:'Jan 2019 – Sep 2022 · Enterprise Technology & Transformation Leadership, Indonesia',p:'Owned the digital and data agenda for Indonesia\'s largest private steelmaker through its transition to a public company: ERP across the business and C-suite dashboards, so leadership decided from one trusted set of numbers.',out:['ERP across 25+ departments','C-suite dashboards','IPO transition','Inventory movement +80%']},
 {co:'OpenLM',y0:2022,y1:2026,meta:'Sep 2022 – now · Engineering & Product Leadership',p:'Building software that helps engineering and manufacturing organisations decide from their data. Leading the move from a monolith to microservices, with Spark ETL and streaming that put live data into analytics and BI, what-if analysis for live decisions, plain-language (NLP) questions answered from BI, and new analytics on high-performance computing (HPC) data.',out:['Monolith → microservices','Live analytics &amp; BI','What-if &amp; plain-language BI','HPC analytics']}];
var track=document.getElementById('track'),roleEl=document.getElementById('role');
var Y0=2000,Y1=2026;function pct(y){return (y-Y0)/(Y1-Y0)*100;}
C.forEach(function(c,i){var s=document.createElement('div');s.className='seg';s.style.left=pct(c.y0)+'%';s.style.width='calc('+(pct(c.y1)-pct(c.y0))+'% - 4px)';s.addEventListener('click',function(){go(i);});track.appendChild(s);c.el=s;});
[2000,2005,2015,2019,2022].forEach(function(y){var l=document.createElement('span');l.className='yrs';l.style.left=pct(y)+'%';l.textContent=y;track.appendChild(l);});
var nowL=document.createElement('span');nowL.className='yrs';nowL.style.left='100%';nowL.style.transform='translateX(-100%)';nowL.textContent='now';track.appendChild(nowL);
var knob=document.createElement('div');knob.className='knob';knob.setAttribute('role','slider');knob.setAttribute('tabindex','0');knob.setAttribute('aria-label','Career year');knob.setAttribute('aria-valuemin','2000');knob.setAttribute('aria-valuemax','2026');
knob.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"></path></svg>';track.appendChild(knob);
var cur=-1;
function render(i){if(i===cur)return;cur=i;var c=C[i];C.forEach(function(x,j){x.el.classList.toggle('on',j===i);});
  roleEl.innerHTML='<span class="co">'+c.co+'</span><span class="meta">'+c.meta+'</span><p>'+c.p+'</p><div class="out">'+c.out.map(function(o){return '<span>'+o+'</span>';}).join('')+'</div>';
  roleEl.classList.remove('fade');void roleEl.offsetWidth;roleEl.classList.add('fade');
  if(window.__twinFocus)window.__twinFocus(i);}
function setYear(y,snap){y=Math.max(Y0,Math.min(Y1,y));var i=C.findIndex(function(c){return y>=c.y0&&y<c.y1;});if(i<0)i=C.length-1;
  if(snap)y=(C[i].y0+Math.min(C[i].y1,Y1))/2;knob.style.left=pct(y)+'%';knob.setAttribute('aria-valuenow',Math.round(y));knob.setAttribute('aria-valuetext',C[i].co);render(i);}
function go(i){setYear((C[i].y0+C[i].y1)/2,true);}
function fromEvent(e){var r=track.getBoundingClientRect();return Y0+(e.clientX-r.left)/r.width*(Y1-Y0);}
knob.addEventListener('pointerdown',function(e){knob.setPointerCapture(e.pointerId);knob.classList.add('drag');});
knob.addEventListener('pointermove',function(e){if(knob.classList.contains('drag'))setYear(fromEvent(e));});
knob.addEventListener('pointerup',function(e){knob.classList.remove('drag');setYear(fromEvent(e),true);});
knob.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(Math.min(C.length-1,cur+1));e.preventDefault();}if(e.key==='ArrowLeft'){go(Math.max(0,cur-1));e.preventDefault();}});
go(C.length-1);

/* flip cards */
document.querySelectorAll('.flip').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('on');});});

/* accordion */
var accB=document.querySelectorAll('.acc button');
accB.forEach(function(b){b.addEventListener('click',function(){var was=b.classList.contains('open');accB.forEach(function(x){x.classList.remove('open');x.setAttribute('aria-expanded','false');});if(!was){b.classList.add('open');b.setAttribute('aria-expanded','true');}});});

/* language ticker */
var langs=document.getElementById('langs'),li=0,LN=langs.children.length;
if(!reduce)setInterval(function(){li++;langs.style.transform='translateY('+(-40*li)+'px)';if(li===LN-1){setTimeout(function(){langs.style.transition='none';li=0;langs.style.transform='translateY(0)';void langs.offsetWidth;langs.style.transition='';},650);}},1800);

/* book: drag to spin + idle tilt */
var stage=document.getElementById('stage'),book=document.getElementById('book3d'),by=-30,bx=6,bdrag=null;
function bset(){book.style.transform='rotateY('+by+'deg) rotateX('+bx+'deg)';}
stage.addEventListener('pointerdown',function(e){stage.setPointerCapture(e.pointerId);bdrag={x:e.clientX,y:e.clientY,by:by,bx:bx};book.style.transition='none';});
stage.addEventListener('pointermove',function(e){if(!bdrag)return;by=bdrag.by+(e.clientX-bdrag.x)*0.8;bx=Math.max(-25,Math.min(25,bdrag.bx-(e.clientY-bdrag.y)*0.4));bset();});
stage.addEventListener('pointerup',function(){bdrag=null;book.style.transition='transform .8s cubic-bezier(.2,.7,.2,1)';by=Math.round(by/360)*360-30;bx=6;bset();});

/* copy email */
document.getElementById('copyBtn').addEventListener('click',function(){var b=this,t=document.getElementById('mail').textContent;
  function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy';},1600);}
  function sel(){var r=document.createRange();r.selectNodeContents(document.getElementById('mail'));var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected';}
  try{navigator.clipboard.writeText(t).then(ok,sel);}catch(e){sel();}});

/* tile tilt */
document.querySelectorAll('.tile').forEach(function(t){if(reduce)return;
  t.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(1200px) rotateY('+(x*3)+'deg) rotateX('+(-y*3)+'deg)';});
  t.addEventListener('pointerleave',function(){t.style.transform='';});});

/* sheet */
var SHEETS={
 career:'<p class="k" style="font:500 12px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin:0">Track record</p><h2 id="sheetTitle">Career</h2>'+
  C.slice().reverse().map(function(c){return '<div class="row"><span>'+c.meta+'</span><b>'+c.co+'</b><p>'+c.p+'</p></div>';}).join('')+
  '<div class="row"><span>1997 – 2000</span><b>Early roles</b><p>Larsen &amp; Toubro ECC and RITES Ltd..</p></div>'+'<p><a href="/experience">Full experience →</a> · <a href="/about">About me →</a></p>'+
  '<div class="row"><span>Education</span><b>Master’s in Computer Applications · Post Graduate Diploma in Information Technology</b><p>Diplomas in Civil Engineering and Transport Management · PMP · Six Sigma Green Belt · Certifications across AI/ML, business intelligence and RPA</p></div>',
 pubs:'<p class="k" style="font:500 12px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin:0">Perspectives</p><h2 id="sheetTitle">Essays, talks and the book</h2>'+
  ['What I check before approving a platform rewrite','How OT/IT convergence actually fails in brownfield plants','What 32 engineering disciplines taught me about change management','Moving a SaaS product from SMB to enterprise: what actually has to change','The numbers that survive an IPO, and the ones that don\'t'].map(function(t,i){return '<div class="row"><span>Essay</span><b><a href="/writing/'+['before-approving-a-platform-rewrite','how-ot-it-convergence-fails','thirty-two-disciplines-change-management','smb-to-enterprise-saas','numbers-that-survive-an-ipo'][i]+'">'+t+'</a></b></div>';}).join('')+
  [['Photogrammetry at Industrial Scale — Lessons & Patterns','International Mapping Conference · Aug 2022'],['Industry 4.0: OT/IT Convergence for Steel Plants','Manufacturing Analytics Summit · Mar 2021'],['Scaling Data Platforms for Industrial BI','Data Platforms Exchange · Nov 2020']].map(function(t){return '<div class="row"><span>Talk</span><b><a href="/talks">'+t[0]+'</a></b><p>'+t[1]+'</p></div>';}).join('')+
  '<div class="row"><span>Book</span><b>Mastering 3D Plant Engineering, Digitalisation &amp; Automation</b><p><a href="https://www.amazon.com/dp/B0F7M239VJ" target="_blank" rel="noopener">Amazon</a> · <a href="https://3dplantengineering.com" target="_blank" rel="noopener">3dplantengineering.com</a> · <a href="/publications">Publications</a></p></div>'
};
var sheet=document.getElementById('sheet'),scrim=document.getElementById('scrim'),body=document.body,lastFocus=null;
function openSheet(k){lastFocus=document.activeElement;document.getElementById('sheetBody').innerHTML=SHEETS[k];sheet.hidden=false;requestAnimationFrame(function(){body.classList.add('sheet-open');document.getElementById('closeSheet').focus();});}
function closeSheet(){body.classList.remove('sheet-open');setTimeout(function(){sheet.hidden=true;},450);if(lastFocus)lastFocus.focus();}
document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(){openSheet(b.dataset.open);});});
scrim.addEventListener('click',closeSheet);document.getElementById('closeSheet').addEventListener('click',closeSheet);
sheet.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet();});

(function(){
/* ===== 3D hero: an integrated steel works with process units, a 3D city from satellite imagery, and the data platform above ===== */
if(!window.THREE)return;
var box=document.getElementById('twinBox'),canvas=document.getElementById('twin'),renderer;
try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});}catch(e){return;}__R.r=renderer;
var MOB=innerWidth<700;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,MOB?1.5:2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
var scene=new THREE.Scene(),OV=new THREE.Scene(),camera=new THREE.PerspectiveCamera(30,1,1,320),W=new THREE.Group();scene.add(W);
var hemi=new THREE.HemisphereLight(0xf4f7ff,0x6f7a68,.45);scene.add(hemi);
var sun=new THREE.DirectionalLight(0xfff3e0,1.25);sun.position.set(16,26,10);sun.castShadow=true;
sun.shadow.mapSize.set(MOB?1024:4096,MOB?1024:4096);sun.shadow.normalBias=.02;var sc=sun.shadow.camera;sc.left=-28;sc.right=28;sc.top=28;sc.bottom=-28;sc.near=1;sc.far=80;sun.shadow.bias=-.0006;scene.add(sun);


/* ---------- realism: image-based lighting from a procedural sky, and procedural surface textures (no downloads) ---------- */
var aniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());
(function(){var pm=new THREE.PMREMGenerator(renderer),es=new THREE.Scene(),g=new THREE.SphereGeometry(50,48,24),ps=g.attributes.position,cols=[];
  for(var i=0;i<ps.count;i++){var y=ps.getY(i)/50,c=new THREE.Color();if(y>0)c.setRGB(.62+.25*(1-y),.74+.18*(1-y),.96);else c.setRGB(.42,.4,.37);cols.push(c.r,c.g,c.b);}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));es.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
  var s=new THREE.Mesh(new THREE.SphereGeometry(5,16,8),new THREE.MeshBasicMaterial({color:new THREE.Color(9,8.2,7)}));s.position.set(26,34,16);es.add(s);
  scene.environment=pm.fromScene(es,.03).texture;pm.dispose();})();
var rs=11;function rn(){rs=(rs*16807)%2147483647;return rs/2147483647;}
function tex(w,h,draw,rx,ry,lin){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');draw(g,w,h);var x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(rx||1,ry||1);x.anisotropy=aniso;if(!lin)x.encoding=THREE.sRGBEncoding;return x;}
function speck(g,w,h,n,a,v){for(var i=0;i<n;i++){g.fillStyle='rgba('+v+','+v+','+v+','+(rn()*a).toFixed(3)+')';var s=rn()*2.5+.6;g.fillRect(rn()*w,rn()*h,s,s);}}
function blot(g,w,h,n,rgb,a,r){for(var i=0;i<n;i++){var x=rn()*w,y=rn()*h,q=r*(.4+rn()),gr=g.createRadialGradient(x,y,0,x,y,q);gr.addColorStop(0,'rgba('+rgb+','+(a*rn()).toFixed(3)+')');gr.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=gr;g.fillRect(x-q,y-q,q*2,q*2);}}
function streaks(g,w,h,n,rgb,a){for(var i=0;i<n;i++){var x=rn()*w,y=rn()*h*.6,l=h*(.15+rn()*.5),gr=g.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,'rgba('+rgb+','+(a*rn()).toFixed(3)+')');gr.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=gr;g.fillRect(x,y,1+rn()*3,l);}}
var TX={
  concrete:function(rx,ry){return tex(256,256,function(g,w,h){g.fillStyle='#f2f2f2';g.fillRect(0,0,w,h);blot(g,w,h,40,'0,0,0',.1,40);speck(g,w,h,5000,.22,0);speck(g,w,h,1500,.35,255);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);},rx,ry);},
  ground:function(){return tex(512,512,function(g,w,h){g.fillStyle='#ffffff';g.fillRect(0,0,w,h);blot(g,w,h,90,'70,85,45',.22,60);blot(g,w,h,50,'110,90,60',.18,50);speck(g,w,h,14000,.25,0);},14,14);},
  asphalt:function(rx,ry){return tex(256,64,function(g,w,h){g.fillStyle='#d4d4d4';g.fillRect(0,0,w,h);speck(g,w,h,5000,.35,0);speck(g,w,h,1200,.3,255);blot(g,w,h,10,'0,0,0',.15,20);},rx,ry);},
  clad:function(rx,ry){return tex(256,256,function(g,w,h){g.fillStyle='#f6f6f6';g.fillRect(0,0,w,h);for(var y=0;y<h;y+=32){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,y,w,2);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(0,y+2,w,1);}for(var x=0;x<w;x+=64){g.fillStyle='rgba(0,0,0,.07)';g.fillRect(x,0,1,h);}streaks(g,w,h,40,'90,80,70',.12);blot(g,w,h,12,'0,0,0',.06,40);},rx,ry);},
  rust:function(rx,ry){return tex(256,256,function(g,w,h){g.fillStyle='#e6e6e6';g.fillRect(0,0,w,h);blot(g,w,h,40,'120,70,40',.35,30);streaks(g,w,h,160,'110,55,25',.45);streaks(g,w,h,60,'30,30,30',.25);speck(g,w,h,3000,.2,0);for(var y=0;y<h;y+=42){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y,w,2);}},rx,ry);},
  corr:function(rx,ry,lin){return tex(64,64,function(g,w,h){for(var x=0;x<w;x++){var v=Math.round(200+40*Math.sin(x/w*Math.PI*8));g.fillStyle='rgb('+v+','+v+','+v+')';g.fillRect(x,0,1,h);}if(!lin){streaks(g,w,h,6,'90,70,50',.12);}},rx,ry,lin);},
  grate:function(rx,ry){return tex(64,64,function(g,w,h){g.fillStyle='#bdbdbd';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.45)';for(var x=0;x<w;x+=6)g.fillRect(x,0,2,h);for(var y=0;y<h;y+=16)g.fillRect(0,y,w,2);},rx,ry);},
  facade:function(lit){return tex(64,64,function(g,w,h){g.fillStyle='#ededed';g.fillRect(0,0,w,h);for(var y=4;y<h;y+=16)for(var x=4;x<w;x+=16){var on=lit&&rn()>.6;g.fillStyle=on?'#ffd98a':'#4a5a6c';g.fillRect(x,y,10,9);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,y,10,2);}},1,1);},
  ao:function(){return tex(128,128,function(g,w,h){var gr=g.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(.55,'rgba(0,0,0,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);});}
};

/* ---------- materials ---------- */
function M(c,r,m,o){var x=new THREE.MeshStandardMaterial({color:c,roughness:r==null?.6:r,metalness:m==null?.25:m});if(o)Object.keys(o).forEach(function(k){x[k]=o[k];});return x;}
var mat={
  ground:M(0xcfd6c6,1,0,{map:(function(){var g=TX.ground();g.repeat.set(46,46);return g;})()}), pad:M(0xd9dde2,.95,0,{map:TX.concrete(7,5)}), road:M(0x6d737c,.9,0,{map:TX.asphalt(12,1)}), road2:M(0x6d737c,.9,0,{map:TX.asphalt(1,10)}), mark:M(0xf2f2f2,.8,0),
  vessel:M(0xe9edf1,.36,.55,{map:TX.clad(3,3)}), shell:M(0x8a8f96,.62,.55,{map:TX.rust(2,2)}), refr:M(0x6b5a52,.85,.1,{map:TX.concrete(2,1)}), rust:M(0x6b4a3a,.9,0),
  clad:M(0xb7c3cf,.5,.45,{map:TX.corr(10,1),bumpMap:TX.corr(10,1,true),bumpScale:.04}), roof:M(0x7f8b98,.55,.5,{map:TX.corr(1,8)}), grate:M(0x6a737d,.55,.6,{map:TX.grate(4,4)}),
  facade:M(0xdfe3e8,.6,.2,{map:TX.facade(false)}), facade2:M(0xc9d0d9,.6,.2,{map:TX.facade(true)}), roofTop:M(0x8a939e,.85,.1),
  leaf:M(0x48663a,1,0,{map:TX.concrete(1,1)}), leaf2:M(0x587848,1,0,{map:TX.concrete(1,1)}), trunk:M(0x6b5642,.9,0), paint:M(0xe2b53a,.45,.3), cab:M(0x2f5f9e,.4,.4), dark:M(0x2b2f35,.6,.5),
  ore:M(0x6a4434,1,0,{map:TX.concrete(3,1)}), coal:M(0x2a2c2f,1,0,{map:TX.concrete(3,1)}), lime:M(0xcfc8b8,1,0,{map:TX.concrete(3,1)}),
  steel:M(0x56616e,.42,.75), rail:M(0xc9a23a,.55,.25), conc:M(0xbfc4ca,.9,0,{map:TX.concrete(2,2)}),
  pOrange:M(0x8e5636,.6,.3,{map:TX.rust(1,4)}), pGreen:M(0x5a7560,.55,.3), pBlue:M(0x50687f,.55,.3), pGrey:M(0xc9ced3,.32,.7,{map:TX.clad(1,6)}), pYellow:M(0xa99a5c,.55,.3),
  glass:new THREE.MeshStandardMaterial({color:0x9fd0ff,emissive:0x3a7fc4,emissiveIntensity:.35,roughness:.2,metalness:.1}),
  city:M(0xc8ced8,.7,.1,{map:TX.facade(false)}), city2:M(0xaab4c3,.6,.2,{map:TX.facade(true)}), cityPad:M(0x9aa3ad,.95,0,{map:TX.asphalt(4,4)}),
  flame:new THREE.MeshBasicMaterial({color:0xffa640,transparent:true,opacity:.9}),
  steam:new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}),
  data:new THREE.MeshBasicMaterial({color:0x1F4E8C}), line:new THREE.LineBasicMaterial({color:0x1F4E8C,transparent:true,opacity:.3}),
  plat:new THREE.MeshBasicMaterial({color:0x1F4E8C,transparent:true,opacity:.05,side:THREE.DoubleSide,depthWrite:false})
};
var themed={light:{ground:0x7c8162,pad:0xaeb2b6,road:0x7a8088,road2:0x7a8088,vessel:0xe9edf1,city:0xd5dae2,cityPad:0x9aa3ad,conc:0xc4c8cd},
            dark:{ground:0x2a3527,pad:0x3a4350,road:0x23272d,road2:0x23272d,vessel:0xb7c0cc,city:0x8994a6,cityPad:0x323c4b,conc:0x5e6672}};

/* ---------- helpers ---------- */
var Y=new THREE.Vector3(0,1,0),HOT=[];
function grp(x,z,name,stage,info){var g=new THREE.Group();g.position.set(x,0,z);W.add(g);if(name){g.userData={name:name,stage:stage,info:info};HOT.push(g);}return g;}
function mesh(geo,m,x,y,z,p){var o=new THREE.Mesh(geo,m);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;(p||W).add(o);return o;}
function bar(a,b,r,m,p,seg){var A=new THREE.Vector3().fromArray(a),B=new THREE.Vector3().fromArray(b),d=B.clone().sub(A),L=d.length();var o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,seg||10),m);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(Y,d.normalize());o.castShadow=true;(p||W).add(o);return o;}
function pipe(pts,r,m,p){for(var i=0;i<pts.length-1;i++)bar(pts[i],pts[i+1],r,m,p);for(i=1;i<pts.length-1;i++)mesh(new THREE.SphereGeometry(r*1.2,10,8),m,pts[i][0],pts[i][1],pts[i][2],p);}
function lathe(pts,m,p,x,y,z,seg){return mesh(new THREE.LatheGeometry(pts.map(function(q){return new THREE.Vector2(q[0],q[1]);}),seg||32),m,x,y,z,p);}
function railRing(r,y,p,x,z){var t=mesh(new THREE.TorusGeometry(r,.035,5,40),mat.rail,x||0,y+.55,z||0,p);t.rotation.x=Math.PI/2;var d=mesh(new THREE.CylinderGeometry(r,r,.06,40,1,true),mat.steel,x||0,y,z||0,p);d.material=mat.steel;
  for(var k=0;k<10;k++){var a=k/10*Math.PI*2;bar([(x||0)+Math.cos(a)*r,y,(z||0)+Math.sin(a)*r],[(x||0)+Math.cos(a)*r,y+.55,(z||0)+Math.sin(a)*r],.02,mat.rail,p,4);}
  var deck=mesh(new THREE.RingGeometry(r-.45,r,32),mat.grate,x||0,y,z||0,p);deck.rotation.x=-Math.PI/2;deck.material.side=THREE.DoubleSide;}
function frameBox(w,h,d,levels,p,x,z){for(var i=0;i<4;i++){var sx=i%2?w/2:-w/2,sz=i<2?d/2:-d/2;bar([x+sx,0,z+sz],[x+sx,h,z+sz],.07,mat.steel,p,6);}
  for(var l=1;l<=levels;l++){var y=h*l/levels;mesh(new THREE.BoxGeometry(w,.06,d),mat.grate,x,y,z,p);var rr=mesh(new THREE.BoxGeometry(w,.03,.03),mat.rail,x,y+.5,z+d/2,p);mesh(new THREE.BoxGeometry(w,.03,.03),mat.rail,x,y+.5,z-d/2,p);}
  bar([x-w/2,0,z+d/2],[x+w/2,h/levels,z+d/2],.03,mat.steel,p,4);bar([x+w/2,0,z-d/2],[x-w/2,h/levels,z-d/2],.03,mat.steel,p,4);}

function shed(w,h,d,p,x,z,mon){mesh(new THREE.BoxGeometry(w,h,d),mat.clad,x,h/2,z,p);mesh(new THREE.BoxGeometry(w+.1,.3,d+.1),mat.conc,x,.15,z,p);
  var rise=d*.18,sl=Math.sqrt(d*d/4+rise*rise),an=Math.atan2(rise,d/2);[-1,1].forEach(function(s){var r=mesh(new THREE.BoxGeometry(w+.3,.08,sl+.15),mat.roof,x,h+rise/2,z+s*d/4,p);r.rotation.x=s*an;});
  var gab=new THREE.Shape();gab.moveTo(-d/2,0);gab.lineTo(d/2,0);gab.lineTo(0,rise);gab.lineTo(-d/2,0);[-1,1].forEach(function(s){var gm=mesh(new THREE.ShapeGeometry(gab),mat.clad,x+s*w/2,h,z,p);gm.rotation.y=Math.PI/2;gm.material=mat.clad;});
  if(mon){mesh(new THREE.BoxGeometry(w*.8,.35,d*.18),mat.glass,x,h+rise+.12,z,p);mesh(new THREE.BoxGeometry(w*.82,.06,d*.26),mat.roof,x,h+rise+.32,z,p);}}
var aoT=TX.ao(),aoM=new THREE.MeshBasicMaterial({map:aoT,transparent:true,depthWrite:false,opacity:.75});
function ao(x,z,sx,sz){var m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),aoM);m.rotation.x=-Math.PI/2;m.position.set(x,.012,z);m.scale.set(sx,sz||sx,1);m.renderOrder=1;W.add(m);}
var trG=new THREE.CylinderGeometry(.07,.1,.7,6),lfG=new THREE.IcosahedronGeometry(.6,2);
function tree(x,z,s){var g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);W.add(g);mesh(trG,mat.trunk,0,.35,0,g);mesh(lfG,rn()>.5?mat.leaf:mat.leaf2,0,1.05,0,g).rotation.y=rn()*3;var b=mesh(lfG,mat.leaf2,.25,1.45,.1,g);b.scale.setScalar(.7);}

/* ---------- site ---------- */
var ground=mesh(new THREE.PlaneGeometry(460,460),mat.ground,0,-.02,0);ground.rotation.x=-Math.PI/2;ground.castShadow=false;
var pad=mesh(new THREE.BoxGeometry(30,.2,22),mat.pad,0,-.1,0);pad.castShadow=false;
var r1=mesh(new THREE.BoxGeometry(30,.04,1.6),mat.road,0,.02,8.2);r1.castShadow=false;var r2=mesh(new THREE.BoxGeometry(1.6,.04,22),mat.road2,-10.4,.02,0);r2.castShadow=false;
for(var i=-14;i<14;i+=1.6){var mk=mesh(new THREE.BoxGeometry(.7,.01,.08),mat.mark,i,.05,8.2);mk.castShadow=false;}
// rail track
for(i=-14;i<12;i+=.5){mesh(new THREE.BoxGeometry(.12,.05,1),mat.rust,i,.04,10.2);}
[-.35,.35].forEach(function(z){bar([-14,.1,10.2+z],[12,.1,10.2+z],.04,mat.steel,W,6);});

/* ---------- Tata Steel: blast furnace, hot stoves, downcomer, cast house, conveyor, stockyard ---------- */
var BF=grp(-4.5,-3.6,'Blast furnace · digital twin',2,'Tata Steel: industry-first drone 3D modelling, LiDAR and digital twin.');
lathe([[0,0],[1.7,0],[1.7,1.1],[2.05,2.1],[2.05,3.0],[1.45,6.4],[1.1,7.0],[.75,7.6],[0,7.6]],mat.shell,BF);
mesh(new THREE.CylinderGeometry(2.2,2.3,1.1,32),mat.refr,0,.55,0,BF);
railRing(2.3,3.1,BF);railRing(1.7,5.6,BF);
mesh(new THREE.CylinderGeometry(.75,.9,1.2,20),mat.shell,0,8.2,0,BF);
for(var k=0;k<4;k++){var a=k/4*Math.PI*2+.4;pipe([[Math.cos(a)*.7,7.5,Math.sin(a)*.7],[Math.cos(a)*.8,9.4,Math.sin(a)*.8],[Math.cos(a)*.3,10.2,Math.sin(a)*.3]],.15,mat.shell,BF);}
mesh(new THREE.TorusGeometry(2.6,.22,10,36),mat.pOrange,0,2.5,0,BF).rotation.x=Math.PI/2; // bustle main
frameBox(5.4,8.2,5.4,3,BF,0,0);
// furnace top: uptake collector, bleeders, downcomer and dust catcher
mesh(new THREE.CylinderGeometry(.55,.55,.5,20),mat.shell,0,10.35,0,BF);for(k=0;k<3;k++){var bl=k/3*Math.PI*2;bar([Math.cos(bl)*.3,10.6,Math.sin(bl)*.3],[Math.cos(bl)*.3,11.6,Math.sin(bl)*.3],.09,mat.shell,BF,10);mesh(new THREE.CylinderGeometry(.14,.14,.12,10),mat.pOrange,Math.cos(bl)*.3,11.66,Math.sin(bl)*.3,BF);}
pipe([[0,10.4,0],[.9,10.9,-.45],[3.6,6.7,-1.8]],.24,mat.shell,BF);
lathe([[0,1.8],[.25,1.8],[.25,2.6],[1.05,3.7],[1.05,5.7],[.55,6.6],[0,6.8]],mat.shell,BF,3.6,0,-1.8,24);
for(k=0;k<4;k++){var dl=k/4*Math.PI*2+.78;bar([3.6+Math.cos(dl)*1.05,0,-1.8+Math.sin(dl)*1.05],[3.6+Math.cos(dl)*1.05,3.8,-1.8+Math.sin(dl)*1.05],.07,mat.steel,BF,6);}
railRing(1.25,5.7,BF,3.6,-1.8);pipe([[3.6,4.6,-.75],[3.6,4.6,.3],[3.6,.4,.3]],.2,mat.shell,BF);
var CH=grp(-4.5,-.3,null);shed(5,2.2,2.6,CH,0,0);for(i=0;i<5;i++)mesh(new THREE.BoxGeometry(.6,.5,.02),mat.glass,-1.9+i*.95,1.6,1.31,CH);
var ST=grp(-9,-5.4,'Hot stoves',2,'Part of the blast furnace complex captured in the digital twin.');
for(k=0;k<3;k++){mesh(new THREE.CylinderGeometry(.85,.85,7,28),mat.shell,0,3.5,k*2.0,ST);mesh(new THREE.SphereGeometry(.85,28,12,0,Math.PI*2,0,Math.PI/2),mat.shell,0,7,k*2.0,ST);railRing(1.05,4.8,ST,0,k*2.0);}
pipe([[.9,5.2,2],[3.2,5.2,2],[3.2,2.5,2]],.28,mat.pOrange,ST);
var CHM=grp(-12,-8,'Stack',2,null);mesh(new THREE.CylinderGeometry(.3,.6,12,20),mat.conc,0,6,0,CHM);for(k=0;k<3;k++){mesh(new THREE.CylinderGeometry(.42-k*.05,.42-k*.05,.4,20),k%2?mat.mark:mat.pOrange,0,10.6+k*.4,0,CHM);}
// conveyor gantry from stockyard to furnace top
var CV=grp(0,0,'Charging conveyor',2,null);
var c0=[-.5,0,3.2],c1=[-4.2,8.4,-3.2];
(function(){var A=new THREE.Vector3(-.5,.6,4.6),B=new THREE.Vector3(-3.8,8.6,-2.4),d=B.clone().sub(A),L=d.length();var g=new THREE.Mesh(new THREE.BoxGeometry(1,.95,L),mat.clad);g.position.copy(A).addScaledVector(d,.5);g.lookAt(B);g.castShadow=true;CV.add(g);
  for(var s=.15;s<.9;s+=.25){var p=A.clone().addScaledVector(d,s);bar([p.x-.3,0,p.z],[p.x-.3,p.y-.45,p.z],.07,mat.steel,CV,6);bar([p.x+.3,0,p.z],[p.x+.3,p.y-.45,p.z],.07,mat.steel,CV,6);bar([p.x-.3,p.y*.5,p.z],[p.x+.3,p.y-.45,p.z],.03,mat.steel,CV,4);}
  // junction houses close both ends of the gallery
  mesh(new THREE.BoxGeometry(1.6,1.5,1.6),mat.clad,B.x,B.y+.1,B.z,CV);mesh(new THREE.BoxGeometry(1.8,.12,1.8),mat.roof,B.x,B.y+.9,B.z,CV);
  mesh(new THREE.BoxGeometry(1.5,1.5,1.5),mat.clad,A.x-.5,.75,A.z+.6,CV);mesh(new THREE.BoxGeometry(1.7,.12,1.7),mat.roof,A.x-.5,1.55,A.z+.6,CV);})();
// flue duct from the stoves to the stack
pipe([[-9.9,.9,-5.4],[-11.4,.9,-5.4],[-11.4,.9,-7.6],[-12,.9,-7.6]],.32,mat.conc,W);for(k=0;k<3;k++)bar([-9,.4,-5.4+k*2],[-9.9,.9,-5.4+k*2],.18,mat.conc,W,8);bar([-9.9,.9,-5.4],[-9.9,.9,-1.4],.3,mat.conc,W,12);
var SY=grp(1.5,5.4,'Raw material yard',2,null);
[[1.2,0,mat.ore,.62,6.4],[1.6,1.45,mat.coal,.5,4.6],[-2.6,1.45,mat.lime,.45,2.4]].forEach(function(p){var w=mesh(new THREE.CylinderGeometry(p[3],p[3],p[4],18,1,false,0,Math.PI),p[2],p[0],0,p[1],SY);w.rotation.z=Math.PI/2;w.scale.x=.75;mesh(new THREE.SphereGeometry(p[3],14,8,0,Math.PI*2,0,Math.PI/2),p[2],p[0]-p[4]/2,0,p[1],SY).scale.y=.75;mesh(new THREE.SphereGeometry(p[3],14,8,0,Math.PI*2,0,Math.PI/2),p[2],p[0]+p[4]/2,0,p[1],SY).scale.y=.75;});
(function(){var x=2.4;bar([-2,.06,.72],[5.6,.06,.72],.03,mat.steel,SY,4);mesh(new THREE.BoxGeometry(.8,.7,.6),mat.paint,x,.45,.72,SY);bar([x,.9,.72],[x+1.9,.5,-.1],.07,mat.paint,SY,6);bar([x,.9,.72],[x,1.6,.72],.05,mat.paint,SY,6);bar([x,1.6,.72],[x+1.9,.5,-.1],.02,mat.steel,SY,4);bar([x,1.6,.72],[x-1.2,.8,.72],.02,mat.steel,SY,4);mesh(new THREE.BoxGeometry(.4,.4,.4),mat.dark,x-1.2,.75,.72,SY);})();

/* ---------- process units: column, heat exchangers, pumps, tanks, sphere, cooling tower, flare ---------- */
var COL=grp(4.2,-3.2,'Plant sensors · AI/ML',3,'Gunung Raja Paksi: Industry 4.0, OT/IT convergence and predictive analytics.');
mesh(new THREE.CylinderGeometry(.7,.7,9,28),mat.vessel,0,4.5,0,COL);mesh(new THREE.SphereGeometry(.7,28,12,0,Math.PI*2,0,Math.PI/2),mat.vessel,0,9,0,COL);
mesh(new THREE.CylinderGeometry(.9,.9,.6,28),mat.conc,0,.3,0,COL);
for(k=0;k<4;k++)railRing(1.25,2+k*2,COL);
for(k=0;k<9;k++){mesh(new THREE.CylinderGeometry(.09,.09,.3,10),mat.pGrey,.75,1+k*.9,0,COL).rotation.z=Math.PI/2;}
bar([.95,0,.35],[.95,9,.35],.025,mat.rail,COL,4);bar([.95,0,-.05],[.95,9,-.05],.025,mat.rail,COL,4);
pipe([[0,9.4,0],[0,9.8,0],[1.6,9.8,0],[1.6,3,0],[2.6,3,1.6]],.13,mat.pOrange,COL);
var HX=grp(7.6,-1.6,'Heat exchangers',3,null);
[0,1.3].forEach(function(z){var s=mesh(new THREE.CylinderGeometry(.45,.45,3.4,22),mat.vessel,0,1.1,z,HX);s.rotation.z=Math.PI/2;
  [1.7,-1.7].forEach(function(x){var h=mesh(new THREE.SphereGeometry(.45,18,10),mat.vessel,x,1.1,z,HX);h.scale.x=.45;});
  [-1,1].forEach(function(x){mesh(new THREE.BoxGeometry(.25,.7,.8),mat.steel,x,.35,z,HX);});
  mesh(new THREE.CylinderGeometry(.12,.12,.5,10),mat.pGreen,-1.2,1.6,z,HX);});
pipe([[-1.2,1.85,0],[-1.2,2.6,0],[-1.2,2.6,1.3],[-1.2,1.85,1.3]],.1,mat.pGreen,HX);
var PU=grp(5.8,.9,'Pumps',3,null);
[0,1.1].forEach(function(z){mesh(new THREE.BoxGeometry(1.2,.18,.6),mat.conc,0,.09,z,PU);var mo=mesh(new THREE.CylinderGeometry(.2,.2,.6,14),mat.pBlue,-.25,.42,z,PU);mo.rotation.z=Math.PI/2;mesh(new THREE.CylinderGeometry(.26,.26,.3,16),mat.pGrey,.3,.45,z,PU);});
pipe([[.3,.7,0],[.3,1.4,0],[-2.1,1.4,0],[-2.1,1.4,-3.6+.9]],.09,mat.pBlue,PU);
var TK=grp(-.2,1.6,'Storage tanks',3,null);
[[0,0,1.3,2.6],[3,1.2,1,2]].forEach(function(t){var x=t[0],z=t[1],r=t[2],h=t[3];mesh(new THREE.CylinderGeometry(r,r,h,32),mat.vessel,x,h/2,z,TK);var roof=mesh(new THREE.SphereGeometry(r*1.6,32,8,0,Math.PI*2,0,.67),mat.vessel,x,h-r*1.6*Math.cos(.67),z,TK);
  for(var s=0;s<12;s++){var a=s/12*Math.PI*2+(s*.02);bar([x+Math.cos(a)*(r+.08),0,z+Math.sin(a)*(r+.08)],[x+Math.cos(a+.35)*(r+.08),h*(s+1)/12,z+Math.sin(a+.35)*(r+.08)],.02,mat.rail,TK,3);}
  var bund=mesh(new THREE.BoxGeometry(r*2.8,.3,r*2.8),mat.conc,x,.15,z,TK);});
var SPH=grp(10.4,2.2,'Gas holder',3,null);mesh(new THREE.SphereGeometry(1.3,32,20),mat.vessel,0,2.6,0,SPH);
for(k=0;k<8;k++){a=k/8*Math.PI*2;bar([Math.cos(a)*1.1,0,Math.sin(a)*1.1],[Math.cos(a)*1.1,2.4,Math.sin(a)*1.1],.07,mat.steel,SPH,6);}
railRing(1.0,3.9,SPH);
var CT=grp(10.2,-6.2,'Cooling tower',3,null);
lathe([[2.4,0],[2.0,1.6],[1.45,3.6],[1.35,4.6],[1.55,6]],mat.conc,CT,0,0,0,40).material=mat.conc;
var ctIn=lathe([[2.3,0],[1.9,1.6],[1.35,3.6],[1.25,4.6],[1.45,6]],mat.conc,CT,0,0,0,40);ctIn.material=mat.conc.clone();ctIn.material.side=THREE.BackSide;
for(k=0;k<16;k++){a=k/16*Math.PI*2;bar([Math.cos(a)*2.4,0,Math.sin(a)*2.4],[Math.cos(a+.25)*2.25,.7,Math.sin(a+.25)*2.25],.05,mat.conc,CT,4);}
var steam=[];for(k=0;k<14;k++){var sp=new THREE.Mesh(new THREE.SphereGeometry(.7,12,10),mat.steam.clone());sp.userData.dyn=true;CT.add(sp);steam.push({m:sp,t:k/14});}
var FL=grp(12.4,-1.6,'Flare stack',3,null);bar([0,0,0],[0,9,0],.12,mat.steel,FL,8);
for(k=0;k<3;k++){var la=k/3*Math.PI*2;bar([Math.cos(la)*1.4,0,Math.sin(la)*1.4],[0,6,0],.03,mat.steel,FL,4);}
var flame=new THREE.Mesh(new THREE.ConeGeometry(.28,1,12),mat.flame);flame.position.set(0,9.6,0);flame.userData.dyn=true;FL.add(flame);
var flameLight=new THREE.PointLight(0xffa640,.8,8);flameLight.position.set(0,9.6,0);FL.add(flameLight);

/* ---------- pipe rack (BIM-coordinated piping) ---------- */
var PR=grp(0,0,'Pipe rack · BIM coordination',1,'M. N. Dastur: BIM across 32 disciplines, delivery cycles cut by 30%.');
for(var x=-2.6;x<=11;x+=1.7){[-.8,.8].forEach(function(z){bar([x,0,4.0+z],[x,3.2,4.0+z],.08,mat.steel,PR,6);});mesh(new THREE.BoxGeometry(.14,.14,1.8),mat.steel,x,3.2,4,PR);mesh(new THREE.BoxGeometry(.12,.12,1.8),mat.steel,x,2.2,4,PR);}
var rackCols=[mat.pOrange,mat.pGrey,mat.pGreen,mat.pBlue,mat.pYellow];
[-.6,-.3,0,.3,.6].forEach(function(z,ii){bar([-3.2,3.38,4+z],[11.6,3.38,4+z],ii===0?.15:.11,rackCols[ii],PR,12);});
[-.45,0,.45].forEach(function(z,ii){bar([-3.2,2.36,4+z],[11.6,2.36,4+z],.09,ii?mat.pGrey:mat.pOrange,PR,10);});
pipe([[11.6,3.38,3.4],[12.4,3.38,3.4],[12.4,3.38,-1.6],[12.4,.4,-1.6]],.15,mat.pOrange,PR);
pipe([[4.2,3.38,3.7],[4.2,4.6,3.7],[4.2,4.6,-2.4]],.11,mat.pGrey,PR);
pipe([[-.2,2.36,3.55],[-.2,1.2,3.55],[-.2,1.2,2.9]],.09,mat.pOrange,PR);
[-.6,-.3,0,.3,.6].forEach(function(z,ii){var r=(ii===0?.15:.11)*1.45;for(var fx=-2.6;fx<11.6;fx+=3.4){var f=mesh(new THREE.CylinderGeometry(r,r,.07,14),mat.steel,fx+.85,3.38,4+z,PR);f.rotation.z=Math.PI/2;}});
// rolling mill shed behind the furnace
var MS=grp(.5,-9.4,'Rolling mill',2,null);shed(13,3.4,3.4,MS,0,0,true);for(i=0;i<6;i++)mesh(new THREE.BoxGeometry(1,1.4,.05),mat.dark,-5+i*2,.7,1.72,MS);
// torpedo ladle cars on the rail
[1.5,5.5].forEach(function(x){var g=grp(x,10.2,null);lathe([[0,-1.6],[.35,-1.6],[.55,-1.1],[.6,0],[.55,1.1],[.35,1.6],[0,1.6]],mat.dark,g,0,.75,0,20).rotation.z=Math.PI/2;
  mesh(new THREE.CylinderGeometry(.18,.18,.12,12),mat.pOrange,0,1.33,0,g);mesh(new THREE.BoxGeometry(3.6,.18,.7),mat.steel,0,.25,0,g);[-1.4,1.4].forEach(function(b){mesh(new THREE.BoxGeometry(.9,.22,.75),mat.dark,b,.15,0,g);});});
// trucks on the road
[[-6,8.0,1],[7,8.45,-1]].forEach(function(p){var g=grp(p[0],p[1],null);g.rotation.y=p[2]>0?0:Math.PI;mesh(new THREE.BoxGeometry(.7,.6,.62),mat.cab,.95,.48,0,g);mesh(new THREE.BoxGeometry(.3,.28,.58),mat.glass,1.21,.6,0,g);
  mesh(new THREE.BoxGeometry(1.5,.55,.66),mat.paint,-.25,.52,0,g);[-.7,-.2,.95].forEach(function(wx){[-.3,.3].forEach(function(wz){var w=mesh(new THREE.CylinderGeometry(.17,.17,.12,12),mat.dark,wx,.17,wz,g);w.rotation.x=Math.PI/2;});});});
// light poles along the road
for(var lx=-13;lx<14;lx+=5.4){bar([lx,0,7.2],[lx,3,7.2],.04,mat.steel,W,6);mesh(new THREE.BoxGeometry(.5,.08,.18),mat.dark,lx,3,7.35);}
// tree belts around the works
for(var tx=-16;tx<=17;tx+=1.7){tree(tx+rn()*.6,-12.6-rn()*1.2,.9+rn()*.5);tree(tx+rn()*.6,14.8+rn()*1.4,.8+rn()*.5);}
for(var tz=-11;tz<=11;tz+=1.7){tree(16.4+rn()*1.2,tz+rn()*.6,.9+rn()*.5);}
for(var tz2=-12;tz2<=0;tz2+=1.8){tree(-17+rn(),tz2,.9+rn()*.4);}
// soft contact shadows under heavy equipment
ao(-4.5,-3.6,8);ao(-9,-3.4,3.2,7.5);ao(4.2,-3.2,3.6);ao(10.2,-6.2,7);ao(10.4,2.2,4);ao(-.2,1.6,4.5);ao(2.8,2.8,3.2);ao(7.6,-1,5.5,4);ao(-4.5,-.3,7,4.5);ao(.5,-9.4,15,6);ao(-8,4.6,5,3.6);ao(-12,-8,2.4);
var GH=grp(13.8,-9.8,null);mesh(new THREE.CylinderGeometry(1.7,1.7,5.6,24),mat.clad,0,2.8,0,GH);mesh(new THREE.ConeGeometry(1.78,.5,24),mat.roof,0,5.85,0,GH);for(k=0;k<12;k++){a=k/12*Math.PI*2;bar([Math.cos(a)*1.74,0,Math.sin(a)*1.74],[Math.cos(a)*1.74,5.6,Math.sin(a)*1.74],.05,mat.steel,GH,6);}railRing(1.9,5.6,GH);ao(13.8,-9.8,5);
pipe([[-1.8,3.2,-1.2],[2.8,3.2,-1.2],[2.8,3.2,-2.4],[3.5,3.2,-2.4]],.12,mat.pGrey,W);pipe([[-1.8,2.6,-.9],[3.3,2.6,-.9],[3.3,1.2,-.9]],.09,mat.pGreen,W);for(var px=-1.4;px<3;px+=1.4){bar([px,0,-1.05],[px,3.2,-1.05],.05,mat.steel,W,6);}
// control room
var CR=grp(-8,4.6,'Plant MIS · control room',3,'Where plant data meets the software that runs the business.');
mesh(new THREE.BoxGeometry(3.2,1.6,2.2),mat.clad,0,.8,0,CR);mesh(new THREE.BoxGeometry(3.4,.15,2.4),mat.steel,0,1.68,0,CR);
for(i=0;i<4;i++)mesh(new THREE.BoxGeometry(.6,.6,.02),mat.glass,-1.1+i*.73,1,1.11,CR);
bar([1,1.7,-.6],[1,3.4,-.6],.03,mat.steel,CR,4);mesh(new THREE.SphereGeometry(.3,12,8,0,Math.PI*2,0,Math.PI/2),mat.pGrey,1,3.4,-.6,CR).rotation.x=Math.PI*.7;

/* ---------- Cadworld: 3D city model from satellite imagery ---------- */
var CITY=grp(-19,6,'3D mapping from satellite + aerial imagery',0,'Cadworld with OSIG (Canada): photogrammetry feeding Google\'s 3D mapping data pipeline.');
mesh(new THREE.BoxGeometry(9,.25,9),mat.cityPad,0,.1,0,CITY);
var seed=7;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280;}
for(var gx=0;gx<6;gx++)for(var gz=0;gz<6;gz++){if((gx===2||gz===3))continue;var h=.4+Math.pow(rnd(),2)*3.4,w=.7+rnd()*.35,bg=new THREE.BoxGeometry(w,h,w),uv=bg.attributes.uv;for(var u=0;u<uv.count;u++){uv.setXY(u,uv.getX(u)*Math.round(w*3),uv.getY(u)*Math.max(1,Math.round(h*3)));}var fm=rnd()>.5?mat.city:mat.city2;mesh(bg,[fm,fm,mat.roofTop,mat.roofTop,fm,fm],-3.6+gx*1.45,.22+h/2,-3.6+gz*1.45,CITY);}
var scan=new THREE.Mesh(new THREE.PlaneGeometry(9,.25),new THREE.MeshBasicMaterial({color:0x6cc4ff,transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false}));scan.rotation.x=-Math.PI/2;CITY.add(scan);
var sat=new THREE.Group();W.add(sat);sat.userData={name:'Satellite imaging',stage:0,dyn:true};HOT.push(sat);
mesh(new THREE.BoxGeometry(.7,.7,1),mat.vessel,0,0,0,sat);[-1,1].forEach(function(s){mesh(new THREE.BoxGeometry(1.7,.05,.7),mat.pBlue,s*1.25,0,0,sat);});mesh(new THREE.CylinderGeometry(.14,.24,.35,10),mat.pGrey,0,-.5,0,sat);
var beamGeo=new THREE.ConeGeometry(4.6,1,32,1,true);beamGeo.translate(0,-.5,0);var beam=new THREE.Mesh(beamGeo,new THREE.MeshBasicMaterial({color:0x6cc4ff,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));OV.add(beam);

/* ---------- data platform above ---------- */
var PLT=new THREE.Group();OV.add(PLT);PLT.userData={dyn:true,name:'Data & platform layer',stage:4,info:'OpenLM: enterprise reporting re-architected from monolith to microservices; hours to near real time.'};HOT.push(PLT);
var N=12,H=13,nodes=[];for(i=0;i<N;i++){var an=i/N*Math.PI*4,rr=3+((i*37)%10)/1.8;var v=new THREE.Vector3(Math.cos(an)*rr,H+Math.sin(i*1.7)*.8,Math.sin(an)*rr*.75);var nm=new THREE.Mesh(new THREE.SphereGeometry(.16,12,10),mat.data);nm.position.copy(v);PLT.add(nm);nodes.push(v);}
var lp=[];for(i=0;i<N;i++)for(var j=i+1;j<N;j++)if(nodes[i].distanceTo(nodes[j])<3.6)lp.push(nodes[i],nodes[j]);
PLT.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lp),mat.line));
var plat=new THREE.Mesh(new THREE.PlaneGeometry(20,14),mat.plat);plat.rotation.x=-Math.PI/2;plat.position.y=H-.7;PLT.add(plat);
var sensors=[[-4.5,10.4,-3.6],[4.2,9.8,-3.2],[-.2,3.2,1.6],[10.4,3.9,2.2],[10.2,6,-6.2],[7.6,2.2,-1.6],[-9,7.6,-3.4],[3,3.5,4],[-8,3.4,4.6],[-19,3.2,6]],streams=[],pMat=new THREE.MeshBasicMaterial({color:0x1F4E8C}),sMat=new THREE.LineBasicMaterial({color:0x1F4E8C,transparent:true,opacity:.2});
sensors.forEach(function(a,k){var A=new THREE.Vector3(a[0],a[1],a[2]),T=nodes[(k*3)%N];var d=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),pMat);d.position.copy(A);OV.add(d);
  var c=new THREE.QuadraticBezierCurve3(A,new THREE.Vector3((A.x+T.x)/2,(A.y+T.y)/2+1.5,(A.z+T.z)/2),T);OV.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(40)),sMat));
  for(var q=0;q<2;q++){var pm=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8),pMat);OV.add(pm);streams.push({c:c,m:pm,t:q/2+k*.09});}});

W.traverse(function(o){if(o.isMesh&&o.material===aoM){o.castShadow=false;o.receiveShadow=false;return;}if(o.isMesh&&o.material!==mat.steam&&o.material!==mat.plat){o.castShadow=o.castShadow!==false;o.receiveShadow=true;}});
ground.castShadow=false;


/* ---------- Imotara: outside the works, a community garden for young minds and older hearts ---------- */
var IMO=grp(22.5,5,'Imotara · outside my work',5,'A CSR and philanthropic mental-wellness movement: resilience for young minds, trust and company for older hearts.');
var lawn=mesh(new THREE.CylinderGeometry(4,4,.12,48),mat.leaf2,0,.06,0,IMO);lawn.material=M(0x8fb06f,.95,0);
mesh(new THREE.CylinderGeometry(1.6,1.6,.14,40),mat.conc,0,.08,0,IMO);
for(i=0;i<7;i++){var ta=i/7*Math.PI*2+.3;tree(Math.cos(ta)*3.2+22.5,Math.sin(ta)*3.2+5,.8+rn()*.4);}
var pav=grp(22.5,5,null);[0,1,2,3,4,5].forEach(function(k){var a=k/6*Math.PI*2;bar([Math.cos(a)*1.2,0,Math.sin(a)*1.2],[Math.cos(a)*1.2,1.5,Math.sin(a)*1.2],.05,mat.vessel,pav,6);});
lathe([[0,1.95],[1.55,1.5],[1.5,1.45],[0,1.85]],mat.roof,pav,0,0,0,6);
var skin=M(0xd9a27e,.8,0),tops=[M(0x4f7fbf,.7,0),M(0xc96b6b,.7,0),M(0x7a5aa6,.7,0)];
function person(x,z,s,mt,ry){var g=new THREE.Group();g.position.set(22.5+x,.14,5+z);g.scale.setScalar(s);g.rotation.y=ry||0;W.add(g);mesh(new THREE.CylinderGeometry(.13,.16,.55,10),mt,0,.5,0,g);mesh(new THREE.SphereGeometry(.12,12,10),skin,0,.9,0,g);[-.07,.07].forEach(function(o){mesh(new THREE.CylinderGeometry(.05,.05,.25,6),mat.dark,o,.12,0,g);});return g;}
person(-.45,.2,1.05,tops[0],.9);person(.45,.25,.85,tops[1],-.9);person(.1,-.5,1,tops[2],3.1);person(-2.4,1.6,.8,tops[0],2);person(2.3,-1.7,1.05,tops[1],.4);
var hs=new THREE.Shape();hs.moveTo(0,-.55);hs.bezierCurveTo(-.15,-.35,-.75,-.1,-.75,.25);hs.bezierCurveTo(-.75,.6,-.25,.75,0,.45);hs.bezierCurveTo(.25,.75,.75,.6,.75,.25);hs.bezierCurveTo(.75,-.1,.15,-.35,0,-.55);
var heartM=new THREE.MeshStandardMaterial({color:0xe2557a,emissive:0xe2557a,emissiveIntensity:.45,roughness:.35,metalness:.1});
var heart=new THREE.Mesh(new THREE.ExtrudeGeometry(hs,{depth:.22,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:3}),heartM);heart.geometry.center();heart.userData.dyn=true;heart.position.set(0,3.4,0);heart.castShadow=true;IMO.add(heart);
var heartLight=new THREE.PointLight(0xff7a9a,.6,7);heartLight.position.set(0,3.2,0);IMO.add(heartLight);


/* ---------- L&T: where it started, a construction site with a tower crane ---------- */
var LT=grp(-22,-5,'Construction · L&T',6,'Where it started: in construction at Larsen & Toubro.');
var earth=mesh(new THREE.BoxGeometry(7,.1,7),M(0x8a7559,1,0,{map:TX.concrete(3,3)}),0,.05,0,LT);earth.castShadow=false;
for(var fx2=-1.6;fx2<=1.6;fx2+=1.6)for(var fz2=-1.2;fz2<=1.2;fz2+=1.2){var top=(fx2>0&&fz2>0)?2.9:3.8;mesh(new THREE.BoxGeometry(.2,top,.2),mat.conc,fx2,top/2,fz2,LT);if(top<3.8){bar([fx2+.05,top,fz2],[fx2+.05,top+.7,fz2],.015,mat.rust,LT,4);bar([fx2-.05,top,fz2],[fx2-.05,top+.7,fz2],.015,mat.rust,LT,4);}}
for(var fl=1;fl<=3;fl++){var sl=mesh(new THREE.BoxGeometry(fl===3?2:3.6,.14,fl===3?2.8:2.8),mat.conc,fl===3?-.8:0,fl*.95,0,LT);}
for(var sx2=-1.8;sx2<=1.8;sx2+=.6){bar([sx2,0,1.6],[sx2,3.4,1.6],.02,mat.steel,LT,4);}for(var sy2=.9;sy2<3.5;sy2+=.9){bar([-1.8,sy2,1.6],[1.8,sy2,1.6],.02,mat.steel,LT,4);mesh(new THREE.BoxGeometry(3.6,.03,.3),mat.trunk,0,sy2,1.75,LT);}
// tower crane
var CR2=grp(-24.2,-7.4,null);for(var m=0;m<4;m++){var mx=m%2?.22:-.22,mz=m<2?.22:-.22;bar([mx,0,mz],[mx,9,mz],.035,mat.paint,CR2,4);}for(var my=0;my<9;my+=.6){bar([-.22,my,.22],[.22,my+.6,.22],.015,mat.paint,CR2,3);bar([.22,my,-.22],[-.22,my+.6,-.22],.015,mat.paint,CR2,3);}
mesh(new THREE.BoxGeometry(.6,.5,.6),mat.paint,0,9.2,0,CR2);mesh(new THREE.BoxGeometry(.35,.35,.4),mat.glass,.4,8.9,0,CR2);
var jib=new THREE.Group();jib.position.set(0,9.5,0);jib.rotation.y=-.75;CR2.add(jib);mesh(new THREE.BoxGeometry(7.5,.22,.22),mat.paint,3.4,0,0,jib);mesh(new THREE.BoxGeometry(2.4,.2,.22),mat.paint,-1.2,0,0,jib);mesh(new THREE.BoxGeometry(.7,.6,.5),mat.conc,-2.1,-.35,0,jib);bar([0,1.1,0],[5.5,.1,0],.012,mat.steel,jib,3);bar([0,1.1,0],[-2.2,.1,0],.012,mat.steel,jib,3);bar([0,0,0],[0,1.1,0],.04,mat.paint,jib,4);
var hook=bar([4.6,0,0],[4.6,-4.2,0],.01,mat.steel,jib,3);mesh(new THREE.BoxGeometry(.5,.3,.5),mat.trunk,4.6,-4.35,0,jib);
mesh(new THREE.BoxGeometry(1.8,.8,.8),M(0x2f6b9e,.5,.4),2.2,.45,-2.6,LT);mesh(new THREE.BoxGeometry(1.2,.3,.6),mat.trunk,-2.4,.2,-2.6,LT);ao(-22,-5,9);var tri2=grp(-18.9,-2.4,null);[0,1,2].forEach(function(k){var a=k/3*Math.PI*2;bar([Math.cos(a)*.35,0,Math.sin(a)*.35],[0,1.1,0],.02,mat.paint,tri2,4);});mesh(new THREE.BoxGeometry(.22,.16,.16),mat.dark,0,1.2,0,tri2);[[-1.2,.6],[-2.4,1.1],[-3.6,.4]].forEach(function(s){bar([s[0],0,s[1]],[s[0],.5,s[1]],.025,mat.pOrange,tri2,4);});

/* ---------- OpenLM: a data platform hall at the edge of the works ---------- */
var DC=grp(13.6,10.8,'Data platform · OpenLM',4,'OpenLM: enterprise reporting re-architected from monolith to microservices; hours to near real time.');
mesh(new THREE.BoxGeometry(3.4,1.5,2.2),mat.clad,0,.75,0,DC);mesh(new THREE.BoxGeometry(3.42,.22,2.22),new THREE.MeshStandardMaterial({color:0x6cc4ff,emissive:0x2f7fd0,emissiveIntensity:.8,roughness:.2,metalness:.2}),0,1.05,0,DC);
mesh(new THREE.BoxGeometry(3.5,.1,2.3),mat.roof,0,1.55,0,DC);for(var cu=-1.1;cu<=1.1;cu+=.73){mesh(new THREE.BoxGeometry(.55,.3,.55),mat.pGrey,cu,1.75,-.4,DC);mesh(new THREE.CylinderGeometry(.18,.18,.04,14),mat.dark,cu,1.92,-.4,DC);}
mesh(new THREE.BoxGeometry(1.4,.6,.6),mat.dark,0,.3,1.6,DC);ao(13.6,10.8,5,4);
/* OpenLM: live BI wall (streaming dashboards, what-if, plain-language questions) */
var BIW=grp(10.6,12.4,'Live BI · what-if · NLP',4,null);var biC=document.createElement('canvas');biC.width=512;biC.height=320;var biT=new THREE.CanvasTexture(biC);biT.encoding=THREE.sRGBEncoding;biT.anisotropy=aniso;
(function(){bar([-.9,0,0],[-.9,1.2,0],.05,mat.steel,BIW,6);bar([.9,0,0],[.9,1.2,0],.05,mat.steel,BIW,6);mesh(new THREE.BoxGeometry(2.3,1.5,.1),mat.dark,0,1.95,0,BIW);var sc=new THREE.Mesh(new THREE.PlaneGeometry(2.16,1.36),new THREE.MeshBasicMaterial({map:biT,toneMapped:false}));sc.position.set(0,1.95,.06);BIW.add(sc);BIW.rotation.y=.75;})();
var biQ=[['Which CAD licences sat idle this week?','Answered from BI · idle seats by site'],['What if we pool licences across regions?','What-if · projected denials and cost'],['Who was denied a licence today?','Live stream · denials by feature']],biK=-1;
function drawBI(t){var g=biC.getContext('2d'),W2=512,H2=320;g.fillStyle='#0f1b2b';g.fillRect(0,0,W2,H2);g.fillStyle='#6cc4ff';g.font='600 18px system-ui,sans-serif';g.fillText('LIVE · licence usage analytics',18,30);g.fillStyle='#2ecc71';g.beginPath();g.arc(W2-24,24,6,0,7);g.fill();
  for(var k=0;k<9;k++){var v=.35+.3*Math.sin(t*.9+k*1.3)+.2*Math.sin(t*2.1+k);g.fillStyle=k%3?'#3a7fc4':'#7A4FA0';g.fillRect(24+k*30,190-v*120,20,v*120);}
  g.strokeStyle='#f5b041';g.lineWidth=3;g.setLineDash([8,6]);g.beginPath();for(var x=0;x<=150;x+=6){var y=150-40*Math.sin(t*.6+x/30)-x*.25;if(x)g.lineTo(310+x,y);else g.moveTo(310,y);}g.stroke();g.setLineDash([]);g.fillStyle='#f5b041';g.font='600 14px system-ui,sans-serif';g.fillText('what-if',420,60);
  var q=biQ[Math.floor(t/4)%biQ.length];g.fillStyle='#1d3350';g.fillRect(16,212,W2-32,92);g.fillStyle='#ffffff';g.font='600 17px system-ui,sans-serif';g.fillText('“'+q[0]+'”',30,246);g.fillStyle='#9fd0ff';g.font='15px system-ui,sans-serif';g.fillText('→ '+q[1],30,280);biT.needsUpdate=true;}
drawBI(0);
/* OpenLM: HPC cluster whose job and usage data feeds the analytics */
var HPC=grp(19.6,11.4,'HPC analytics',4,null);
(function(){mesh(new THREE.BoxGeometry(3.6,1.3,2),mat.clad,0,.65,0,HPC);mesh(new THREE.BoxGeometry(3.7,.1,2.1),mat.roof,0,1.35,0,HPC);var bl=new THREE.MeshBasicMaterial({color:0x6cc4ff}),gr=new THREE.MeshBasicMaterial({color:0x2ecc71});for(var k=0;k<5;k++){mesh(new THREE.BoxGeometry(.32,1.05,.5),mat.dark,-1.3+k*.65,.6,1.02,HPC);mesh(new THREE.BoxGeometry(.26,.03,.02),bl,-1.3+k*.65,.95,1.28,HPC);mesh(new THREE.BoxGeometry(.26,.03,.02),gr,-1.3+k*.65,.75,1.28,HPC);}
  for(k=0;k<3;k++){mesh(new THREE.BoxGeometry(.8,.35,.8),mat.pGrey,-1.1+k*1.1,1.58,-.3,HPC);mesh(new THREE.CylinderGeometry(.28,.28,.04,16),mat.dark,-1.1+k*1.1,1.77,-.3,HPC);}
  var hl=pill('HPC','#1F4E8C');hl.position.set(19.6,2.7,11.4);hl.scale.set(1.3,.36,1);OV.add(hl);})();ao(19.6,11.4,5,3.4);
var hCurve=new THREE.CatmullRomCurve3([[18,1.4,11.6],[16.6,2.6,11.4],[15.2,1.6,11]].map(function(a){return new THREE.Vector3().fromArray(a);}));OV.add(new THREE.Mesh(new THREE.TubeGeometry(hCurve,40,.04,6,false),new THREE.MeshBasicMaterial({color:0x1F4E8C,transparent:true,opacity:.45,depthWrite:false})));
var bCurve=new THREE.CatmullRomCurve3([[12,1.4,10.6],[11.4,2.4,11.6],[10.8,2.6,12.3]].map(function(a){return new THREE.Vector3().fromArray(a);}));OV.add(new THREE.Mesh(new THREE.TubeGeometry(bCurve,40,.04,6,false),new THREE.MeshBasicMaterial({color:0x7A4FA0,transparent:true,opacity:.45,depthWrite:false})));
var hDots=[];for(var hk=0;hk<8;hk++){var hd=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:hk<4?0x1F4E8C:0x7A4FA0}));OV.add(hd);hDots.push({m:hd,t:(hk%4)/4,c:hk<4?hCurve:bCurve});}



/* ---------- RITES: irrigation canal with an automated sluice gate and a survey station ---------- */
var RI=grp(-23,-12.6,'Irrigation automation · RITES',7,null);
mesh(new THREE.BoxGeometry(11,.5,2.6),mat.conc,0,-.2,0,RI).castShadow=false;var water=mesh(new THREE.BoxGeometry(10.8,.06,1.8),new THREE.MeshStandardMaterial({color:0x3f7fa6,roughness:.08,metalness:.3,transparent:true,opacity:.92}),0,.04,0,RI);water.castShadow=false;
[-1.05,1.05].forEach(function(z){mesh(new THREE.BoxGeometry(11,.35,.3),mat.conc,0,.12,z,RI);});
[-.95,.95].forEach(function(z){bar([0,0,z],[0,2.2,z],.08,mat.steel,RI,6);});mesh(new THREE.BoxGeometry(.3,.25,2.3),mat.steel,0,2.25,0,RI);mesh(new THREE.BoxGeometry(.4,.4,.5),mat.pBlue,0,2.55,0,RI);
var gate=mesh(new THREE.BoxGeometry(.12,1,1.8),mat.pGrey,0,.6,0,RI);gate.userData.dyn=true;
var tri=grp(-26.5,-9.4,'Site survey · RITES',7,null);tri.scale.setScalar(1.35);[0,1,2].forEach(function(k){var a=k/3*Math.PI*2;bar([Math.cos(a)*.5,0,Math.sin(a)*.5],[0,1.5,0],.035,mat.paint,tri,5);});mesh(new THREE.CylinderGeometry(.14,.14,.08,12),mat.dark,0,1.52,0,tri);mesh(new THREE.BoxGeometry(.3,.36,.24),mat.paint,0,1.76,0,tri);mesh(new THREE.CylinderGeometry(.07,.07,.34,10),mat.dark,0,1.82,0,tri).rotation.z=Math.PI/2;
var rodM=[mat.pOrange,M(0xf4f4f4,.5,0)],svPts=[[-26.5,1.8,-9.4]];[[-22.5,-7.6],[-19.5,-10.2],[-23.8,-15.2],[-28.6,-13.4]].forEach(function(q){for(var k=0;k<4;k++)mesh(new THREE.CylinderGeometry(.045,.045,.5,6),rodM[k%2],q[0],.25+k*.5,q[1]);mesh(new THREE.BoxGeometry(.18,.06,.18),mat.conc,q[0],.03,q[1]);svPts.push([q[0],1.9,q[1]]);});
var svM=new THREE.LineDashedMaterial({color:0xC0392B,dashSize:.35,gapSize:.22,transparent:true,opacity:.75,depthWrite:false});(function(){var g=[];for(var k=1;k<svPts.length;k++){var a=svPts[k],b=svPts[k%(svPts.length-1)+1];g.push(new THREE.Vector3(a[0],.06,a[2]),new THREE.Vector3(b[0],.06,b[2]));}var L=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(g),svM);L.computeLineDistances();OV.add(L);})();
var svBeam=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1,4),new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.8,depthWrite:false}));OV.add(svBeam);


/* ---------- GRP: ERP head office ---------- */
var OF=grp(-12.6,-2,'ERP · head office',3,null);(function(){var w=2.4,h=2.6,d=1.9,bg=new THREE.BoxGeometry(w,h,d),uv=bg.attributes.uv;for(var u=0;u<uv.count;u++)uv.setXY(u,uv.getX(u)*4,uv.getY(u)*4);var f=mat.facade2;mesh(bg,[f,f,mat.roofTop,mat.roofTop,f,f],0,h/2,0,OF);mesh(new THREE.BoxGeometry(w+.1,.12,d+.1),mat.steel,0,h+.06,0,OF);mesh(new THREE.BoxGeometry(.5,.3,.5),mat.pGrey,.5,h+.25,.3,OF);})();ao(-12.6,-2,4.5,4);

/* ---------- GRP: metal scrap yard with a material handler ---------- */
var SC=grp(-6,12.6,'Scrap yard · supply chain',3,null);
var scrapM=[mat.rust,M(0x5d5f63,.7,.6),M(0x7b5a44,.85,.2),mat.dark];
[[-1.8,0,1.1],[0,.2,1.3],[1.9,-.1,1.0]].forEach(function(h){for(var k=0;k<46;k++){var r=h[2]*Math.sqrt(rn()),a=rn()*Math.PI*2,y=(h[2]-r)*.9*rn()+.1;var s=.15+rn()*.35,o=mesh(rn()>.5?new THREE.BoxGeometry(s,s*.4,s*1.6):new THREE.CylinderGeometry(s*.25,s*.25,s*1.8,6),scrapM[k%4],h[0]+Math.cos(a)*r,y,h[1]+Math.sin(a)*r*.7,SC);o.rotation.set(rn()*3,rn()*3,rn()*3);}});
(function(){var b=mesh(new THREE.BoxGeometry(.8,.5,.6),mat.paint,3.6,.4,0,SC);bar([3.6,.6,0],[2.4,2.6,0],.08,mat.paint,SC,6);bar([2.4,2.6,0],[1.6,1.4,0],.06,mat.paint,SC,6);mesh(new THREE.SphereGeometry(.22,8,6),mat.dark,1.6,1.2,0,SC);})();
ao(-6,12.6,8,3.5);
/* ---------- GRP: AI vision cameras grading the scrap piles ---------- */
var AV=grp(-6,11.2,'AI vision · scrap grading',3,null);
(function(){bar([0,0,0],[0,3.4,0],.06,mat.steel,AV,8);bar([0,3.3,0],[0,3.3,.7],.04,mat.steel,AV,6);var hd=mesh(new THREE.BoxGeometry(.22,.18,.36),mat.paint,0,3.22,.8,AV);hd.rotation.x=.5;mesh(new THREE.CylinderGeometry(.07,.07,.06,12),mat.glass,0,3.12,.98,AV).rotation.x=.5+Math.PI/2;mesh(new THREE.BoxGeometry(.3,.4,.15),mat.pGrey,0,1.2,-.1,AV);})();
var avHead=new THREE.Vector3(-6,3.15,12.1),avPiles=[[-7.8,12.6,'Grade A','#0E8A7B'],[-6,12.8,'Grade B','#C98A1B'],[-4.1,12.5,'Grade C','#C0504D']].map(function(q){
  var c=new THREE.Color(q[3]),bx=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.5,1.3,1.9)),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.35,depthTest:false}));bx.position.set(q[0],.65,q[1]);bx.renderOrder=9;OV.add(bx);
  var lb=pill(q[2],q[3]);lb.position.set(q[0],2.05,q[1]);lb.scale.set(2.3,.5,1);OV.add(lb);return {b:bx,l:lb,p:new THREE.Vector3(q[0],.5,q[1])};});
var avGeo=new THREE.ConeGeometry(1,1,4,1,true);avGeo.translate(0,-.5,0);avGeo.rotateY(Math.PI/4);var avCone=new THREE.Mesh(avGeo,new THREE.MeshBasicMaterial({color:0x0E8A7B,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}));OV.add(avCone);

/* ---------- Tata Steel: survey drone orbiting the furnace, scanning ---------- */
var DR=new THREE.Group();W.add(DR);DR.userData={name:'Drone survey',stage:2,dyn:true};HOT.push(DR);
mesh(new THREE.BoxGeometry(.5,.16,.5),mat.dark,0,0,0,DR);[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(q){bar([0,0,0],[q[0]*.5,0,q[1]*.5],.03,mat.dark,DR,4);var r=mesh(new THREE.CylinderGeometry(.24,.24,.015,16),new THREE.MeshBasicMaterial({color:0x9aa3ad,transparent:true,opacity:.55}),q[0]*.5,.06,q[1]*.5,DR);});mesh(new THREE.SphereGeometry(.09,8,6),mat.glass,0,-.12,.2,DR);
var dGeo=new THREE.ConeGeometry(2.4,1,24,1,true);dGeo.translate(0,-.5,0);var dCone=new THREE.Mesh(dGeo,new THREE.MeshBasicMaterial({color:0x6cc4ff,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));OV.add(dCone);
/* the drone's photographs become a 3D point cloud of the furnace, built up as it flies round */
var pcPos=[],pcCol=[],pcA=[],NPC=MOB?1400:3200,prof=[[1.7,0],[1.7,1.1],[2.05,2.1],[2.05,3.0],[1.45,6.4],[1.1,7.0],[.9,7.6],[.9,8.8],[.4,10.4]];
function profR(y){for(var i=1;i<prof.length;i++)if(y<=prof[i][1]){var a=prof[i-1],b=prof[i];return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);}return .4;}
for(i=0;i<NPC;i++){var px,py,pz,u=rn();if(u<.55){py=rn()*10.4;var th=rn()*Math.PI*2,rr=profR(py)+.06;px=-4.5+Math.cos(th)*rr;pz=-3.6+Math.sin(th)*rr;}
  else if(u<.8){var sk=Math.floor(rn()*3);py=rn()*7.6;th=rn()*Math.PI*2;rr=py>7?Math.sqrt(Math.max(0,.86*.86-(py-7)*(py-7))):.88;px=-9+Math.cos(th)*rr;pz=-5.4+sk*2+Math.sin(th)*rr;}
  else{py=rn()*6.6+.2;th=rn()*Math.PI*2;rr=py<2.6?.3:(py<3.7?.3+(py-2.6)*.7:(py<5.7?1.1:1.1-(py-5.7)*.55));px=-.9+Math.cos(th)*rr;pz=-5.4+Math.sin(th)*rr;}
  var a=Math.atan2(pz+3.6,px+4.5);if(a<0)a+=Math.PI*2;var cc=new THREE.Color().setHSL(.52-.12*(py/10.4),.85,.55);pcA.push({a:a,p:[px,py,pz],c:[cc.r,cc.g,cc.b]});}
pcA.sort(function(x,y){return x.a-y.a;});pcA.forEach(function(q){pcPos.push(q.p[0],q.p[1],q.p[2]);pcCol.push(q.c[0],q.c[1],q.c[2]);});
var pcG=new THREE.BufferGeometry();pcG.setAttribute('position',new THREE.Float32BufferAttribute(pcPos,3));pcG.setAttribute('color',new THREE.Float32BufferAttribute(pcCol,3));
var pcM=new THREE.PointsMaterial({size:MOB?.09:.07,vertexColors:true,transparent:true,opacity:.85,depthWrite:false}),PC=new THREE.Points(pcG,pcM);OV.add(PC);
var dRay=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1,4),new THREE.MeshBasicMaterial({color:0x6cc4ff,transparent:true,opacity:.5,depthWrite:false}));OV.add(dRay);

/* ---------- data flow: plant sensors → MIS → ERP reporting ---------- */
var fPts=[[4.2,2.6,-2],[-1.5,6,1.6],[-8,2.2,4.6],[-10.6,4.4,1.4],[-12.6,2.9,-2]].map(function(a){return new THREE.Vector3().fromArray(a);});
var fCurve=new THREE.CatmullRomCurve3(fPts,false,'centripetal',.5),fMat=new THREE.MeshBasicMaterial({color:0x0E8A7B,transparent:true,opacity:.45,depthWrite:false});
OV.add(new THREE.Mesh(new THREE.TubeGeometry(fCurve,200,.05,6,false),fMat));var fDots=[];for(i=0;i<10;i++){var fd=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:0x0E8A7B}));OV.add(fd);fDots.push({m:fd,t:i/10});}

/* ---------- data flow: engineering software usage (design offices, CAD/BIM) → OpenLM licence analytics ---------- */
var lPts=[[2,3.9,4.6],[6,5.2,6.4],[10.5,4,9.2],[13.6,2.2,10.8]].map(function(a){return new THREE.Vector3().fromArray(a);});var lCurve=new THREE.CatmullRomCurve3(lPts,false,'centripetal',.5),lMat=new THREE.MeshBasicMaterial({color:0x7A4FA0,transparent:true,opacity:.45,depthWrite:false});
OV.add(new THREE.Mesh(new THREE.TubeGeometry(lCurve,120,.045,6,false),lMat));var lDots=[];for(i=0;i<6;i++){var ld=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0x7A4FA0}));OV.add(ld);lDots.push({m:ld,t:i/6});}

/* ---------- M. N. Dastur: engineering library, home of the document and drawing management system, and of the book ---------- */
var LX=-13.6,LZ=3.2,LB=grp(LX,LZ,'Engineering library · DMS',1,null);
(function(){var w=3.8,d=2.4,h=2.7,wall=mat.clad;mesh(new THREE.BoxGeometry(w+.2,.2,d+.2),mat.conc,0,.1,0,LB);mesh(new THREE.BoxGeometry(w,h,.12),wall,0,h/2,-d/2,LB);mesh(new THREE.BoxGeometry(.12,h,d),wall,-w/2,h/2,0,LB);mesh(new THREE.BoxGeometry(.12,h,d),wall,w/2,h/2,0,LB);
  mesh(new THREE.BoxGeometry(w+.3,.16,d+.3),mat.roofTop,0,h+.08,0,LB);mesh(new THREE.BoxGeometry(w,.1,d),mat.conc,0,h/2,0,LB);
  [-w/2+.05,-w/4,0,w/4,w/2-.05].forEach(function(x){mesh(new THREE.BoxGeometry(.07,h,.07),mat.steel,x,h/2,d/2,LB);});mesh(new THREE.BoxGeometry(w,.08,.08),mat.steel,0,h/2,d/2,LB);
  var spine=tex(256,64,function(g,W2,H2){g.fillStyle='#3b2f25';g.fillRect(0,0,W2,H2);var cs=['#7a2e2e','#2f4f7a','#2e6b4f','#b08a3a','#5a3d6b','#c9c2b0','#8a4b2a','#244a5a'];for(var y=0;y<H2;y+=32)for(var x=2;x<W2;){var bw=4+Math.floor(rn()*7);g.fillStyle=cs[Math.floor(rn()*cs.length)];g.fillRect(x,y+4+rn()*5,bw-1,26);x+=bw;}},1,1),shelfM=new THREE.MeshStandardMaterial({map:spine,emissiveMap:spine,emissive:0xffffff,emissiveIntensity:.35,roughness:.8,metalness:0});
  [.25,h/2+.15].forEach(function(y0){for(var k=0;k<4;k++){mesh(new THREE.BoxGeometry(.8,1.05,.32),shelfM,-1.35+k*.9,y0+.53,-d/2+.25,LB);}});
  for(var k=0;k<3;k++){mesh(new THREE.BoxGeometry(.9,.42,.6),mat.pGrey,-1.1+k*1.1,.41,.35,LB);mesh(new THREE.BoxGeometry(.92,.03,.62),mat.steel,-1.1+k*1.1,.63,.35,LB);}
  mesh(new THREE.BoxGeometry(.45,1.05,.45),mat.dark,1.4,h/2+.6,.2,LB);mesh(new THREE.BoxGeometry(1.1,.06,.6),M(0xa27c55,.7,0),.3,h/2+.75,.35,LB);
  var gl=new THREE.Mesh(new THREE.BoxGeometry(w,h,.03),new THREE.MeshStandardMaterial({color:0xbfdcf0,roughness:.05,metalness:.2,transparent:true,opacity:.12,depthWrite:false}));gl.position.set(0,h/2,d/2);LB.add(gl);
  var sg=pill('Library · DMS','#2c4a6b');sg.position.set(LX,h+.75,LZ);sg.scale.set(2.3,.5,1);OV.add(sg);})();
var BK=grp(LX+1.95,LZ+.1,'The book · 3D Plant Engineering',1,null);
(function(){var cv=null,bv=null;try{var tx=function(sel){var el=document.querySelector(sel),u=el&&getComputedStyle(el).backgroundImage.match(/url\(["']?(.*?)["']?\)/);if(!u)return null;var im=new Image(),t=new THREE.Texture(im);t.encoding=THREE.sRGBEncoding;im.onload=function(){t.needsUpdate=true;};im.src=u[1];return t;};cv=tx('.book3d .front');bv=tx('.book3d .back');}catch(e){}
  var cm=cv?new THREE.MeshStandardMaterial({map:cv,roughness:.55,metalness:0}):M(0x1f3a5f,.5,0),bm=bv?new THREE.MeshStandardMaterial({map:bv,roughness:.55,metalness:0}):mat.steel,fr=mat.steel,pn=mesh(new THREE.BoxGeometry(.05,1.95,1.4),[cm,bm,fr,fr,fr,fr],.04,1.45,0,BK);pn.castShadow=false;})();
/* ---------- experience cards: what I did, where, and where it sits in the book ---------- */
var CARDS={
 'Construction · L&T':{co:'Larsen & Toubro ECC',y:'Early career',t:'Construction of a greenfield refinery',w:['EPC layout accuracy and concrete structure alignment','Contributed to early greenfield refinery delivery'],book:'Plant engineering fundamentals',dom:['eng'],p:[-22,2,-5]},
 'Irrigation automation · RITES':{co:'RITES',y:'Early career',t:'Irrigation automation',w:['Irrigation canal works surveyed and automated','Survey plotting and automated irrigation gate control','Manual effort cut by 50%'],book:'Site capture and survey',dom:['eng','geo'],p:[-23,1,-12.6]},
 'Satellite imaging':{co:'Cadworld Infosystems',y:'2000–05',t:'Remote sensing and GIS',w:['Remote sensing: satellite imagery combined with aerial photography in one pipeline','GIS mapping and CAD/GIS automation','Delivered with OSIG (Canada) into Google\'s 3D mapping data pipeline'],book:'Site Capture: satellite imagery integration',dom:['geo'],p:[-19,6,6]},
 '3D mapping from satellite + aerial imagery':{co:'Cadworld Infosystems',y:'2000–05',t:'Photogrammetry to 3D mapping',w:['Led a 30-member photogrammetry team','Flight path design, aero-triangulation, vector capture and orthophotos','AutoLISP and DCL automation: team productivity +50%'],book:'Photogrammetry basics; CAD automation',dom:['geo','eng'],p:[-19,1.5,6]},
 'Pipe rack · BIM coordination':{co:'M. N. Dastur & Co.',y:'2005–15',t:'BIM across 32 engineering disciplines',w:['Moved 50 years of 2D drafting practice onto BIM-based virtual engineering','Standards and governance that made the models authoritative','Delivery cycles cut by 30%'],book:'BIM & CAD integration',dom:['eng'],p:[3,2.5,4]},
 'Rolling mill':{co:'M. N. Dastur & Co.',y:'2005–15',t:'Steel plant design and CAD automation',w:['Greenfield and brownfield steel plant design across civil, mechanical, electrical and process','Scripted CAD automation: workforce dependency cut by 68%'],book:'Automation: AutoLISP and script-driven CAD',dom:['eng'],p:[.5,2.4,-9.4]},
 'Drone survey':{co:'Tata Steel',y:'2015–18',t:'Drone camera to 3D plant model',w:['Camera-equipped drones flown over the works; the photographs processed into 3D models of the plant','Pioneered Tata Steel\'s first drone-based 3D modelling system','Digital photogrammetry and LiDAR replacing manual survey across 800+ acres',],book:'Site Capture: drone flight planning',dom:['geo','eng'],p:[-4.5,7,-3.6]},
 'Blast furnace · digital twin':{co:'Tata Steel',y:'2015–18',t:'Digital twin of a live plant',w:['LiDAR scanning for rapid structural modelling','GIS, BIM and digital twin wired into engineering and maintenance','About 30% revenue leakage recovered; rework cut by 20%'],book:'Digital Twin & Analytics',dom:['eng','mfg'],p:[-4.5,4,-3.6]},
 'Hot stoves':{co:'Tata Steel',y:'2015–18',t:'LiDAR to structural model',w:['LiDAR scans turned into pointcloud-derived structural models','Used for brownfield expansion and maintenance projects'],book:'BIM & CAD Integration: pointclouds to Revit and AutoCAD',dom:['eng','geo'],p:[-9,3,-3.4]},
 'Plant sensors · AI/ML':{co:'Gunung Raja Paksi',y:'2019–22',t:'Sensor data to operational data',w:['Operational data collected from plant sensors, PLCs and SCADA into a central data lake','Fed into the plant MIS, then integrated with ERP','Predictive maintenance and scrap-reduction models'],book:'Digital Twin & Analytics: linking models to operational KPIs',dom:['mfg','sw'],p:[4.2,4,-3.2]},
 'Plant MIS · control room':{co:'Gunung Raja Paksi',y:'2019–22',t:'Plant MIS',w:['Real-time dashboards and alerts for production, quality and maintenance KPIs','Plant data feeding MIS, and MIS feeding ERP reporting'],book:'Digital Twin & Analytics: the semantic layer',dom:['mfg','sw'],p:[-8,1.5,4.6]},
 'ERP · head office':{co:'Gunung Raja Paksi',y:'2019–22',t:'ERP implementation',w:['ERP re-architected across 25+ departments','Finance, HR, production and maintenance in one reporting layer','Common executive numbers through the IPO transition'],dom:['mfg','sw'],p:[-12.6,2,-2]},
 'AI vision · scrap grading':{co:'Gunung Raja Paksi',y:'2019–22',t:'AI vision for scrap grading',w:['AI vision cameras installed at the scrap yard to grade incoming metal scrap','Each load sorted into its grade automatically, instead of judging it by eye','A large cost saving for the company'],dom:['mfg','sw'],p:[-6,2.6,11.2]},
 'Scrap yard · supply chain':{co:'Gunung Raja Paksi',y:'2019–22',t:'Metal scrap supply chain',w:['Scrap and raw-material sourcing tied to ERP, plant data and vendor feeds','Mobile asset management and digital inventory flows: inventory movement +80%'],dom:['mfg'],p:[-6,1,12.6]},
 'Data platform · OpenLM':{co:'OpenLM',y:'2022–now',t:'From data to decisions: engineering licence analytics',w:['Monolith re-architected into microservices; reporting from hours to near real time','Spark ETL and streaming that put usage data live into analytics and BI','Heavy data analytics and business intelligence, including ML-enabled licence forecasting'],dom:['sw'],p:[13.6,1.5,10.8]},
 'Engineering library · DMS':{co:'M. N. Dastur & Co.',y:'2005–15',t:'Document and drawing management',w:['Built enterprise document and CAD management systems','The library also holds the book I co-wrote on 3D plant engineering: see the cover on the wall'],dom:['eng','sw'],p:[-13.6,1.5,3.2]},
 'The book · 3D Plant Engineering':{co:'Book · Co-author',y:'Mastering 3D Plant Engineering, Digitalisation & Automation',t:'Everything in this plant, written down',w:['Survey, photogrammetry, LiDAR and drones; BIM and CAD automation; digital twin, MIS and ERP data, all in one book','It sits in the engineering library; the red lines run from it to each place in the plant that a chapter covers','Choose the "In the book" filter to see every linked spot'],dom:[],p:[-11.6,1.5,3.3]},
 'Site survey · RITES':{co:'RITES',y:'Early career',t:'Site surveying: the first step of every project',w:['Field survey with total station and ranging rods: traverses, levels and setting out','Survey plotting turned into drawings for design and construction','Every plant in this model starts with a survey like this'],book:'Site capture and survey',dom:['eng','geo'],p:[-26.5,2,-9.4]},
 'Live BI · what-if · NLP':{co:'OpenLM',y:'2022–now',t:'Live analytics people can talk to',w:['Live dashboards fed by streaming data','What-if analysis for decisions made on live data','Ask a question in your own words (NLP) and get the answer straight from analytics and BI'],dom:['sw'],p:[10.6,2,12.4]},
 'HPC analytics':{co:'OpenLM',y:'Recent',t:'Analytics on high-performance computing',w:['Gathering usage and job data from high-performance computing (HPC) environments','Turning that data into analytics and business intelligence','HPC is the compute behind chip design and the silicon industry'],dom:['sw'],p:[19.6,1.5,11.4]},
 'Imotara · outside my work':{co:'Imotara',y:'CSR & philanthropic initiative',t:'Young minds and older hearts',w:['A mental-wellness movement I started and continue to carry forward','Resilience for young people; trust and company for older people','Free and private, in 22 languages'],dom:[],p:[22.5,2,5]}};
var DOMC={eng:'#B8771F',mfg:'#7A4FA0',sw:'#0E8A7B',geo:'#1F4E8C'};
function beaconTex(col){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d');g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(32,32,30,0,Math.PI*2);g.fill();g.fillStyle=col;g.beginPath();g.arc(32,32,19,0,Math.PI*2);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(32,32,7,0,Math.PI*2);g.fill();var x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;return x;}
var bkLines=(function(){var g=[],o=new THREE.Vector3(-11.55,2.6,3.3);Object.keys(CARDS).forEach(function(n){var c=CARDS[n];if(!c.book)return;var e=new THREE.Vector3().fromArray(c.p),m=o.clone().add(e).multiplyScalar(.5);m.y=Math.max(o.y,e.y)+3+o.distanceTo(e)*.12;var cu=new THREE.QuadraticBezierCurve3(o,m,e).getPoints(40);for(var k=0;k<cu.length-1;k++)g.push(cu[k],cu[k+1]);});
  var L=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(g),new THREE.LineBasicMaterial({color:0xC0392B,transparent:true,opacity:0,depthWrite:false}));L.renderOrder=7;OV.add(L);return L;})();
var beacons=Object.keys(CARDS).map(function(n){var c=CARDS[n],col=c.dom.length?DOMC[c.dom[0]]:'#e2557a';var s=new THREE.Sprite(new THREE.SpriteMaterial({map:beaconTex(col),depthTest:false,transparent:true}));s.position.fromArray(c.p);s.position.y+=1.4;s.scale.set(.75,.75,1);s.renderOrder=12;s.userData={card:n};OV.add(s);return s;});
var filter='all';function hotFor(n){return HOT.filter(function(g){return g.userData.name===n;})[0];}
function applyFilter(f){filter=f;beacons.forEach(function(b){var c=CARDS[b.userData.card];b.visible=f==='all'||(f==='book'?!!c.book:c.dom.indexOf(f)>=0);});}
var CARDURL={"Construction · L&T": "experience", "Irrigation automation · RITES": "experience", "Site survey · RITES": "experience", "Satellite imaging": "experience", "3D mapping from satellite + aerial imagery": "experience", "Pipe rack · BIM coordination": "case-studies/mn-dastur-bim", "Rolling mill": "case-studies/mn-dastur-bim", "Engineering library · DMS": "case-studies/mn-dastur-bim", "Drone survey": "case-studies/tata-steel", "Blast furnace · digital twin": "case-studies/tata-steel", "Hot stoves": "case-studies/tata-steel-digital-engineering", "Plant sensors · AI/ML": "case-studies/grp", "Plant MIS · control room": "case-studies/grp", "ERP · head office": "case-studies/grp", "Scrap yard · supply chain": "case-studies/grp", "AI vision · scrap grading": "case-studies/grp", "Data platform · OpenLM": "case-studies/microservices-reporting-platform", "Live BI · what-if · NLP": "platforms-built", "Imotara · outside my work": "imotara", "The book · 3D Plant Engineering": "publications"},STAGEURL=['experience','case-studies/mn-dastur-bim','case-studies/tata-steel','case-studies/grp','case-studies/microservices-reporting-platform','imotara','experience','experience'];
function moreLink(path){return path?'<a class="rm" href="/'+path+'">Read the full story →</a>':'';}
function cardHTML(n){var c=CARDS[n];return '<span class="co">'+c.co+' · '+c.y+'</span><b>'+c.t+'</b><ul>'+c.w.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>'+(c.book?'<span class="bk">In the book: '+c.book+'</span>':'')+'<br>'+moreLink(CARDURL[n]);}
var chips=document.getElementById('chips');if(chips){chips.addEventListener('pointerdown',function(e){e.stopPropagation();});chips.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();chips.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});applyFilter(b.dataset.f);});});}

/* ---------- the career journey: numbered stops linked in sequence, capture → design → twin → operate → platform → people ---------- */
var ORDER=[6,7,0,1,2,3,4,5];
var STOP={6:['L&T','Construction',[-22,7.2,-5],[-19.2,1.6,-7.2]],7:['RITES','Survey',[-23,4.4,-12.6],[-20.5,1.3,-11.2]],0:['Cadworld','Geospatial',[-19,5.2,6],[-17.6,1.6,1]],1:['M. N. Dastur','Engineering',[3,5.6,4],[2,3.9,4]],2:['Tata Steel','Manufacturing',[-4.5,11.6,-3.6],[-4.5,3.2,1.6]],3:['GRP','ERP & operations',[4.2,11,-3.2],[4.2,2.4,-1.5]],4:['OpenLM','Software product',[13.6,4.4,10.8],[13.6,2.2,9.4]],5:['Imotara','People',[22.5,5.6,5],[21,1.4,5]]};
/* depth-aware labels: capsules turning toward the viewer grow and glow, ones going behind shrink and fade */
function glowFor(s,W,H,ax,path,col){var m=30,c=document.createElement('canvas');c.width=W+2*m;c.height=H+2*m;var g=c.getContext('2d');g.translate(m,m);g.shadowColor=col;g.shadowBlur=26;g.fillStyle=col;path(g);g.fill();g.fill();
  var tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;var gs=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,depthWrite:false,transparent:true,opacity:0}));gs.center.set((ax+m)/(W+2*m),.5);gs.userData.k=[(W+2*m)/W,(H+2*m)/H];s.userData.glow=gs;OV.add(gs);return gs;}
function depthF(s){var dz=camera.position.distanceTo(s.position)-camera.position.distanceTo(target),fT=Math.max(0,Math.min(1,.5-dz/26));if(s.userData.f===undefined)s.userData.f=fT;s.userData.f+=(fT-s.userData.f)*.12;return s.userData.f;}
function depthSet(s,w,h,k,op,f,boost){s.scale.set(w*k,h*k,1);s.material.opacity=op;s.renderOrder=20+Math.round(f*40);var g=s.userData.glow;if(g){g.visible=s.visible;g.position.copy(s.position);g.scale.set(s.scale.x*g.userData.k[0],s.scale.y*g.userData.k[1],1);g.material.opacity=Math.max(boost?.85:0,Math.pow(Math.max(0,f-.35)/.65,1.5)*.8);if(g.material.opacity<.01)g.visible=false;g.renderOrder=s.renderOrder-1;}}
function badge(n,label,phase){var c=document.createElement('canvas');c.width=512;c.height=144;var g=c.getContext('2d');g.font='700 46px "Plus Jakarta Sans",system-ui,sans-serif';var w=g.measureText(label).width;g.font='700 28px "Plus Jakarta Sans",system-ui,sans-serif';w=Math.max(w,g.measureText(phase.toUpperCase()).width);var W2=Math.min(508,w+160);
  var bPath=function(g){g.beginPath();g.moveTo(72,8);g.lineTo(W2-64,8);g.arc(W2-64,72,64,-Math.PI/2,Math.PI/2);g.lineTo(72,136);g.arc(72,72,64,Math.PI/2,Math.PI*1.5);};
  g.fillStyle='rgba(255,255,255,.96)';bPath(g);g.fill();
  g.fillStyle=label==='Imotara'?'#e2557a':'#1F4E8C';g.beginPath();g.arc(72,72,52,0,Math.PI*2);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 56px "Plus Jakarta Sans",system-ui,sans-serif';g.fillText(n,72,75);
  g.textAlign='left';g.fillStyle=label==='Imotara'?'#e2557a':'#1F4E8C';g.font='700 28px "Plus Jakarta Sans",system-ui,sans-serif';g.fillText(phase.toUpperCase(),140,50);g.fillStyle='#0F1B2D';g.font='700 46px "Plus Jakarta Sans",system-ui,sans-serif';g.fillText(label,140,96);
  var tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=aniso;var s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true}));s.center.set(72/512,.5);s.scale.set(3.6,1.01,1);s.renderOrder=10;glowFor(s,512,144,72,bPath,label==='Imotara'?'#ff7aa2':'#4d9bff');return s;}
var badges=ORDER.map(function(st,k){var b=badge(k+1,STOP[st][0],STOP[st][1]);b.position.fromArray(STOP[st][2]);OV.add(b);b.userData.stage=st;
  var pin=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,STOP[st][2][1]-STOP[st][3][1]-.5,4),new THREE.MeshBasicMaterial({color:0x1F4E8C,transparent:true,opacity:.35}));pin.position.set(STOP[st][2][0],(STOP[st][2][1]+STOP[st][3][1]-.5)/2,STOP[st][2][2]);OV.add(pin);return b;});
var jPts=[];ORDER.forEach(function(st,k){var A=new THREE.Vector3().fromArray(STOP[st][3]);jPts.push(A);if(k<ORDER.length-1){var B=new THREE.Vector3().fromArray(STOP[ORDER[k+1]][3]);var mid=A.clone().add(B).multiplyScalar(.5);mid.y=Math.max(A.y,B.y)+1.3;jPts.push(mid);}});
var jCurve=new THREE.CatmullRomCurve3(jPts,false,'centripetal',.5);
var jMat=new THREE.MeshBasicMaterial({color:0x1F4E8C,transparent:true,opacity:.55,depthWrite:false});
var jTube=new THREE.Mesh(new THREE.TubeGeometry(jCurve,400,.07,6,false),jMat);OV.add(jTube);
var jDots=[];for(i=0;i<14;i++){var jd=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),new THREE.MeshBasicMaterial({color:0x1F4E8C}));OV.add(jd);jDots.push({m:jd,t:i/14});}
// a link from the platform down to people: technology in service of wellbeing
var hc=new THREE.QuadraticBezierCurve3(new THREE.Vector3(6,17,2),new THREE.Vector3(16,16,6),new THREE.Vector3(22.5,3.6,5));
var heartLink=new THREE.Mesh(new THREE.TubeGeometry(hc,80,.04,5,false),new THREE.MeshBasicMaterial({color:0xe2557a,transparent:true,opacity:.5,depthWrite:false}));


/* ---------- capabilities on the platform, each wired to the part of the plant where it was applied ---------- */
function pill(label,col){var c=document.createElement('canvas');c.width=512;c.height=112;var g=c.getContext('2d');g.font='700 46px "Plus Jakarta Sans",system-ui,sans-serif';var w=Math.min(500,g.measureText(label).width+64);
  var pPath=function(g){g.beginPath();g.moveTo(52,6);g.lineTo(w-50,6);g.arc(w-50,56,50,-Math.PI/2,Math.PI/2);g.lineTo(52,106);g.arc(52,56,50,Math.PI/2,Math.PI*1.5);};
  g.fillStyle=col;pPath(g);g.fill();
  g.fillStyle='#fff';g.textBaseline='middle';g.fillText(label,32,59);var tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=aniso;
  var s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true}));s.center.set(w/2/512,.5);s.scale.set(2.9,.64,1);s.renderOrder=11;glowFor(s,512,112,w/2,pPath,'#2fe0c8');return s;}
var CAPS=[
 ['AI','AI for manufacturing, engineering and product development, from digital twins to plain-language reporting.',2,[-13,11.6,-5],[[-4.5,10.4,-3.6],[13.6,1.6,10.8]]],
 ['ML','Predictive analytics on process and operations data at Gunung Raja Paksi.',3,[-6.5,14.6,2.5],[[4.2,9.8,-3.2],[7.6,2.2,-1.6]]],
 ['ERP','ERP re-architected across 25+ departments at Gunung Raja Paksi, through its IPO transition.',3,[-2.5,13.8,5],[[-12.6,2.8,-2],[-8,2,4.6]]],
 ['MIS','Management information: unified C-suite dashboards on governed KPIs.',3,[-1,12.4,8.5],[[-8,3.4,4.6],[13.6,1.6,10.8]]],
 ['Process optimisation','Six Sigma Green Belt; scripted CAD automation cut delivery cycles 30% at M. N. Dastur.',1,[8,16.2,-.5],[[3,3.4,4],[-4.5,2.5,-.3]]],
 ['SCM','Material and inventory flow: inventory movement +80% and just-in-time availability at GRP.',3,[11,14.6,1.5],[[1.5,1.6,5.4],[3.5,1.4,10.2],[7,1,8.45]]],
 ['BI & analytics','Live dashboards, what-if analysis and plain-language questions on streaming data at OpenLM; MIS and C-suite dashboards at GRP.',4,[13.5,9.6,3],[[10.6,3,12.4],[19.6,2,11.4],[13.6,1.6,10.8]]],
 ['Project management','PMP; greenfield and brownfield steel plant design at M. N. Dastur.',1,[13.5,13.6,-2.5],[[.5,4.2,-9.4],[8,3.4,4]]]];
var capMat=new THREE.LineBasicMaterial({color:0x0E8A7B,transparent:true,opacity:.28,depthWrite:false});
var capSprites=CAPS.map(function(c){var s=pill(c[0],'#0E8A7B');s.position.fromArray(c[3]);OV.add(s);s.userData={name:c[0],info:c[1],stage:c[2],cap:true};
  var lm=capMat.clone();s.userData.lines=lm;c[4].forEach(function(e){var A=new THREE.Vector3().fromArray(c[3]),B=new THREE.Vector3().fromArray(e);var cv=new THREE.QuadraticBezierCurve3(A,new THREE.Vector3((A.x+B.x)/2,(A.y+B.y)/2+2,(A.z+B.z)/2),B);OV.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cv.getPoints(30)),lm));var dot=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0x0E8A7B}));dot.position.copy(B);OV.add(dot);});return s;});

/* ---------- theme ---------- */
function applyTheme(){var d=isDark(),T=d?themed.dark:themed.light;Object.keys(T).forEach(function(k){mat[k].color.setHex(T[k]);});
  var dc=new THREE.Color(css('--scene-data'));[mat.data,mat.line,mat.plat,pMat,sMat,jMat].concat(jDots.map(function(d){return d.m.material;})).forEach(function(m){m.color.copy(dc);});
  hemi.intensity=d?.25:.3;sun.intensity=d?.9:1.6;W.traverse(function(o){if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial)o.material.envMapIntensity=d?.3:.6;});aoM.opacity=d?.9:.75;mat.glass.emissiveIntensity=d?.9:.35;renderer.toneMappingExposure=d?1.0:.8;
  var top=d?'#08101d':'#a9c3df',hz=d?'#1c2939':'#e7ecf0';var sk=document.createElement('canvas');sk.width=2;sk.height=256;var sg=sk.getContext('2d'),gr=sg.createLinearGradient(0,0,0,256);gr.addColorStop(0,top);gr.addColorStop(.75,hz);gr.addColorStop(1,hz);sg.fillStyle=gr;sg.fillRect(0,0,2,256);
  if(scene.background&&scene.background.dispose)scene.background.dispose();scene.background=new THREE.CanvasTexture(sk);scene.background.encoding=THREE.sRGBEncoding;
  scene.fog=new THREE.Fog(new THREE.Color(hz),130,330);}
window.__twinTheme=function(){setTimeout(applyTheme,30);};


/* ---------- career focus: camera glides to that part of the site ---------- */
var notes=[['3 · Geospatial · Cadworld (2000–05)','Remote sensing, GIS and satellite + aerial photogrammetry feeding Google\'s 3D mapping pipeline. Next: from mapping the world to designing plants.',[-19,2,5],50],
 ['4 · Engineering · M. N. Dastur (2005–15)','BIM across 32 engineering disciplines; delivery cycles −30%. Next: from designing plants to twinning a live one.',[3,2.5,4],52],
 ['5 · Manufacturing · Tata Steel (2015–18)','Drone modelling, digital photogrammetry, LiDAR and an industry-first digital twin; ~30% revenue leakage recovered. Next: from the twin to running the plant.',[-5,4.5,-3.5],54],
 ['6 · ERP & operations · GRP (2019–22)','Sensor data to operational data, into MIS and integrated with ERP across 25+ departments, plus the scrap supply chain; inventory movement +80%. Next: from one plant to a platform.',[-2,3,1],56],
 ['7 · Software product · OpenLM (2022–now)','The same data journey, now for engineering software: Spark streaming into live BI, what-if analysis, plain-language questions and analytics on HPC data, on a microservices platform. Next: technology in service of people.',[11,3,8],48],
 ['8 · People · Imotara','Outside my work: a CSR and philanthropic initiative, a mental-wellness movement for young minds and older hearts, free and private in 22 languages.',[21,2.5,5],40],
 ['1 · Construction · L&T','Where it started: construction of a greenfield refinery, with EPC layout and concrete structure alignment. Next: from building on the ground to surveying and automating it.',[-21,3,-6],44],
 ['2 · Survey · RITES','Then surveying and automation: site surveying, survey plotting and irrigation gate automation. Next: from surveying the ground to mapping it from above.',[-22,1.5,-11.5],38]];
var layerNote=document.getElementById('layerNote'),focus=-1,target=new THREE.Vector3(-1,3,0),tgt=target.clone(),dist=66,distT=66;
(function(){var co=document.getElementById('coach');if(!co)return;var d=co.querySelector('.coachD');if(d&&window.matchMedia&&matchMedia('(pointer:coarse)').matches)d.textContent='Tap';
  function hide(){co.classList.add('gone');setTimeout(function(){co.hidden=true;},600);box.removeEventListener('pointerdown',hide,true);}var cx=co.querySelector('.coachX');if(cx)cx.addEventListener('click',function(e){e.stopPropagation();hide();});box.addEventListener('pointerdown',hide,true);box.addEventListener('wheel',hide,{passive:true,once:true});var tb=document.getElementById('tourBtn');if(tb)tb.addEventListener('click',hide);})();
['pointerdown','pointerup'].forEach(function(ev){layerNote.addEventListener(ev,function(e){if(e.target.closest&&e.target.closest('a,.lx'))e.stopPropagation();});});
(function(){var busy=0;new MutationObserver(function(){if(busy||!layerNote.innerHTML||layerNote.querySelector('.lx'))return;busy=1;var x=document.createElement('button');x.className='lx';x.type='button';x.setAttribute('aria-label','Close details');x.innerHTML='&times;';
  ['pointerdown','pointerup','click'].forEach(function(ev){x.addEventListener(ev,function(e){e.stopPropagation();if(ev==='click'){if(typeof stopTour==='function')stopTour();window.__twinFocus(-1);showTip(null);}});});layerNote.insertBefore(x,layerNote.firstChild);busy=0;}).observe(layerNote,{childList:true});})();
window.__twinFocus=function(i){if(i<0||!notes[i]){focus=-1;layerNote.innerHTML='';layerNote.classList.remove('card');tgt.set(-1,3,0);distT=66;badges.forEach(function(b){b.material.opacity=.85;b.scale.set(3.6,1.01,1);});return;}focus=i;if(typeof zoomK!=='undefined')zoomK=1;layerNote.classList.remove('card');layerNote.innerHTML='<b>'+notes[i][0]+'</b>'+notes[i][1]+'<br>'+moreLink(STAGEURL[i]);tgt.fromArray(notes[i][2]);distT=notes[i][3];badges.forEach(function(b){var on=b.userData.stage===i;b.material.opacity=on?1:.78;b.scale.set(on?4.2:3.6,on?1.18:1.01,1);});};
var tour=null,tourBtn=document.getElementById('tourBtn');
function stopTour(){if(tour){clearInterval(tour);tour=null;if(tourBtn){tourBtn.textContent='▶ Play the journey';tourBtn.setAttribute('aria-pressed','false');}}}
function focusAny(i){if(i<5&&typeof go==='function')go(i);else window.__twinFocus(i);}
if(tourBtn)tourBtn.addEventListener('click',function(e){e.stopPropagation();if(tour){stopTour();return;}var k=0;focusAny(ORDER[0]);tourBtn.textContent='❚❚ Pause';tourBtn.setAttribute('aria-pressed','true');tour=setInterval(function(){k++;if(k>=ORDER.length){stopTour();return;}focusAny(ORDER[k]);},4200);});
if(tourBtn)tourBtn.addEventListener('pointerdown',function(e){e.stopPropagation();});

/* ---------- interaction: drag to orbit, wheel-free; hover/tap for labels ---------- */
var composer=null,ssao=null;
function setupAO(){if(!THREE.SSAOPass||!THREE.EffectComposer||!THREE.GammaCorrectionShader||innerWidth<700)return;try{composer=new THREE.EffectComposer(renderer);ssao=new THREE.SSAOPass(scene,camera,box.clientWidth,box.clientHeight);ssao.kernelRadius=2.2;ssao.minDistance=.0003;ssao.maxDistance=.05;composer.addPass(ssao);composer.addPass(new THREE.ShaderPass(THREE.GammaCorrectionShader));}catch(e){composer=null;}}
function loadSeq(l,cb){if(!l.length)return cb();var s=document.createElement('script');s.src=l[0];s.onload=function(){loadSeq(l.slice(1),cb);};document.head.appendChild(s);}
if(!MOB&&!reduce)setTimeout(function(){var B='/vendor/three/examples/js/';loadSeq(['shaders/CopyShader.js','postprocessing/EffectComposer.js','postprocessing/ShaderPass.js','math/SimplexNoise.js','shaders/SSAOShader.js','postprocessing/SSAOPass.js','shaders/GammaCorrectionShader.js'].map(function(f){return B+f;}),function(){setupAO();resize();});},600);
function resize(){var w=box.clientWidth,h=box.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(composer){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(w,h);}}
__on(window,'resize',resize);resize();
var ang=.85,vel=0,drag=null,tilt=.15,downAt=null,ray=new THREE.Raycaster(),ptr=new THREE.Vector2(),tip=document.getElementById('tip'),hoverG=null;
function pick(e){var r=box.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ptr,camera);
  var bk=ray.intersectObjects(beacons.filter(function(b){return b.visible;}),false);if(bk.length){var hg2=hotFor(bk[0].object.userData.card);if(hg2)return {g:hg2,x:e.clientX-r.left,y:e.clientY-r.top};}
  var ch=ray.intersectObjects(capSprites,false);if(ch.length)return {g:ch[0].object,x:e.clientX-r.left,y:e.clientY-r.top};
  var bh=ray.intersectObjects(badges,false);if(bh.length){var bs=bh[0].object.userData.stage;var hg=HOT.filter(function(g){return g.userData.stage===bs&&g.userData.info;})[0];if(hg)return {g:hg,x:e.clientX-r.left,y:e.clientY-r.top};}
  var best=null,bd=1e9,cand=[],v=new THREE.Vector3();HOT.forEach(function(g){var d=null;if(g.userData.dyn){var hh=ray.intersectObject(g,true);if(hh.length)d=hh[0].distance;}else if(g.userData.box&&ray.ray.intersectBox(g.userData.box,v))d=v.distanceTo(ray.ray.origin);if(d!==null)cand.push({g:g,d:d});});
  if(!cand.length)return null;var near=Math.min.apply(null,cand.map(function(c){return c.d;}));cand.filter(function(c){return c.d<near+4;}).forEach(function(c){var vol=c.g.userData.dyn?0:c.g.userData.box.getSize(v).x*v.y*v.z;if(vol<bd){bd=vol;best=c.g;}});return {g:best,x:e.clientX-r.left,y:e.clientY-r.top};}
function showTip(p){if(!p){tip.hidden=true;hoverG=null;box.style.cursor='';return;}hoverG=p.g;tip.hidden=false;tip.style.left=p.x+'px';tip.style.top=p.y+'px';
  var cd=CARDS[p.g.userData.name];tip.innerHTML='<b>'+p.g.userData.name+'</b>'+(cd?cd.co+' · '+cd.y+'. Click or tap for details.':(p.g.userData.info||'Click or tap for details'));box.style.cursor='pointer';}
var zoomK=1,wheelOn=false,pts=new Map(),pinch=0,hintEl=box.querySelector('.hint');
function zoomBy(f){zoomK=Math.max(.4,Math.min(1.9,zoomK*f));}
function pd(){var a=Array.from(pts.values());return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1;}
box.addEventListener('pointerdown',function(e){wheelOn=true;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){pinch=pd();}},true);
box.addEventListener('pointermove',function(e){var q=pts.get(e.pointerId);if(!q)return;q.x=e.clientX;q.y=e.clientY;if(pts.size===2&&pinch){var d=pd();zoomBy(pinch/d);pinch=d;}},true);
function endPt(e){pts.delete(e.pointerId);if(pts.size<2)pinch=0;}
box.addEventListener('pointerup',endPt,true);box.addEventListener('pointercancel',function(e){endPt(e);drag=null;downAt=null;},true);
box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')wheelOn=false;});
var hintT=null;box.addEventListener('wheel',function(e){if(!(wheelOn||e.ctrlKey||e.metaKey)){if(hintEl){hintEl.textContent='click once, then scroll to zoom';clearTimeout(hintT);hintT=setTimeout(function(){hintEl.textContent='drag · scroll · pinch · tap';},1800);}return;}e.preventDefault();zoomBy(Math.exp(e.deltaY*.0012));},{passive:false});
var zIn=document.getElementById('zIn'),zOut=document.getElementById('zOut');[zIn,zOut].forEach(function(b,k){if(!b)return;b.addEventListener('pointerdown',function(e){e.stopPropagation();});b.addEventListener('click',function(e){e.stopPropagation();zoomBy(k?1.25:.8);});});
box.addEventListener('pointerdown',function(e){if(pts.size>1){drag=null;downAt=null;return;}stopTour();box.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,a:ang,t:tilt};downAt={x:e.clientX,y:e.clientY};});
box.addEventListener('pointermove',function(e){if(pts.size>1)return;if(drag){var na=drag.a-(e.clientX-drag.x)*.007;vel=na-ang;ang=na;tilt=Math.max(-.4,Math.min(.9,drag.t+(e.clientY-drag.y)*.005));if(Math.abs(e.clientX-downAt.x)>4)showTip(null);}else if(e.pointerType==='mouse'){showTip(pick(e));}});
box.addEventListener('pointerup',function(e){drag=null;if(downAt&&Math.abs(e.clientX-downAt.x)<5&&Math.abs(e.clientY-downAt.y)<5){var p=pick(e);showTip(p);if(p){stopTour();focusAny(p.g.userData.stage);var cn=p.g.userData.name;if(!CARDS[cn]&&notes[p.g.userData.stage]){var nt=notes[p.g.userData.stage];layerNote.innerHTML='<span class="co">'+nt[0].replace(/^\d+ · /,'')+'</span><b>'+cn+'</b>'+(p.g.userData.info?p.g.userData.info+' ':'')+nt[1].split(' Next:')[0]+'<br>'+moreLink(STAGEURL[p.g.userData.stage]);layerNote.classList.add('card');}
    if(CARDS[cn]){layerNote.innerHTML=cardHTML(cn);layerNote.classList.add('card');tgt.fromArray(CARDS[cn].p);distT=cn==='Satellite imaging'?46:34;}}}downAt=null;});
box.addEventListener('pointerleave',function(){if(!drag)showTip(null);});

var t0=performance.now(),last=t0,shN=0;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
function frame(now){requestAnimationFrame(frame);var br=box.getBoundingClientRect();if(document.hidden||br.bottom<0||br.top>(window.innerHeight||1e4)){last=now;return;}try{var t=Math.max(0,(now-t0)/1000),dt=Math.min(.05,(now-last)/1000);last=now;
  if(!drag){ang+=vel;vel*=.94;if(!reduce&&!hoverG)ang+=.0012;}
  target.lerp(tgt,.04);dist+=(distT-dist)*.04;
  var dd=dist*zoomK;camera.position.set(target.x+Math.cos(ang)*dd*Math.cos(tilt*.6+.35),target.y+dd*Math.sin(tilt*.6+.35),target.z+Math.sin(ang)*dd*Math.cos(tilt*.6+.35));camera.lookAt(target);
  var _sx=target.x+16,_sz=target.z+10,_sm=Math.abs(sun.position.x-_sx)+Math.abs(sun.position.z-_sz)>.001;sun.position.set(_sx,26,_sz);shN=(shN+1)%3;renderer.shadowMap.needsUpdate=_sm||shN===0;sun.target.position.copy(target);sun.target.updateMatrixWorld();
  var pulse=reduce?.5:.5+.5*Math.sin(t*3);
  HOT.forEach(function(g){var on=g===hoverG||(g.userData.stage===focus&&g.userData.info);g.traverse(function(o){if(o.isMesh&&o.material.emissive&&o.material!==mat.glass){}});});
  if(!reduce){steam.forEach(function(s){s.t=(s.t+dt*.12)%1;var k=s.t;s.m.position.set(Math.sin(k*6+s.t)*.4*k,6+k*5,Math.cos(k*5)*.3*k);var sc=.6+k*1.8;s.m.scale.set(sc,sc,sc);s.m.material.opacity=.35*(1-k);});
    flame.scale.set(1+.15*Math.sin(t*13),1+.3*Math.sin(t*9.7),1+.15*Math.cos(t*11));flameLight.intensity=.7+.3*Math.sin(t*17);}
  else steam.forEach(function(s){var k=s.t;s.m.position.set(0,6+k*5,0);s.m.scale.setScalar(.6+k*1.8);s.m.material.opacity=.3*(1-k);});
  var sa=reduce?.6:t*.18;sat.position.set(-19+Math.cos(sa)*5,17,6+Math.sin(sa)*4);sat.rotation.y=-sa;sat.lookAt(-19,0,6);sat.rotateX(Math.PI/2);
  beam.position.copy(sat.position);beam.scale.set(1,sat.position.y-.3,1);beam.lookAt(-19,0,6);beam.rotateX(-Math.PI/2);beam.material.opacity=focus===0?.1+.06*pulse:.05;
  scan.position.z=Math.sin(t*.8)*4.2;scan.position.y=.25+3.8*(.5+.5*Math.cos(t*.8))*0;scan.material.opacity=focus===0?.55:.25;
  capSprites.forEach(function(s){var on=hoverG===s;s.userData.lines.opacity=on?.95:(focus===s.userData.stage?.45:.22);var f=depthF(s),k=on?Math.max(1.6,1+.85*f):1+.85*f;depthSet(s,2.9,.64,k,on?1:.55+.45*f,f,on);});
  badges.forEach(function(b){var on=b.userData.stage===focus,f=depthF(b),k=1.05+.75*f;depthSet(b,on?4.2:3.6,on?1.18:1.01,k,Math.min(1,(focus<0?.85:(on?1:.78))*(.6+.4*f)+(f>.8?.15:0)),on?Math.max(f,.9):f,false);});
  var da=reduce?.8:t*.35;DR.position.set(-4.5+Math.cos(da)*5.5,12.5+Math.sin(t*.9)*.3,-3.6+Math.sin(da)*5.5);DR.rotation.y=-da;dCone.position.copy(DR.position);dCone.scale.set(1,DR.position.y-.5,1);dCone.material.opacity=focus===2?.14:.07;
  var ph=reduce?Math.PI*2:((da%(Math.PI*2))+Math.PI*2)%(Math.PI*2);pcG.setDrawRange(0,Math.floor(ph/(Math.PI*2)*NPC));pcM.opacity=focus===2||hoverG===DR?.95:.6;
  dRay.position.copy(DR.position).add(new THREE.Vector3(-4.5,4,-3.6)).multiplyScalar(.5);dRay.scale.y=DR.position.distanceTo(new THREE.Vector3(-4.5,4,-3.6));dRay.lookAt(-4.5,4,-3.6);dRay.rotateX(Math.PI/2);
  var ai=reduce?1:Math.floor(t/2.4)%3,av=avPiles[ai];avPiles.forEach(function(q,j){var on=j===ai;q.b.material.opacity=on?1:.4;q.l.material.opacity=on?1:.7;});
  var avT=avCone.userData.t||(avCone.userData.t=av.p.clone());avT.lerp(av.p,.08);var avD=avHead.distanceTo(avT);avCone.position.copy(avHead);avCone.scale.set(.9,avD,.65);avCone.lookAt(avT);avCone.rotateX(-Math.PI/2);avCone.material.opacity=focus===3||hoverG===AV?.22:.12;
  var bkOn=filter==='book'||hoverG===BK||(layerNote.innerHTML.indexOf('Everything in this plant')>=0);bkLines.material.opacity+=((bkOn?.8:.1)-bkLines.material.opacity)*.08;
  var sk=reduce?0:Math.floor(t/2)%4,sv=svPts[sk+1],s0=new THREE.Vector3().fromArray(svPts[0]),s1=new THREE.Vector3().fromArray(sv);svBeam.position.copy(s0).add(s1).multiplyScalar(.5);svBeam.scale.y=s0.distanceTo(s1);svBeam.lookAt(s1);svBeam.rotateX(Math.PI/2);svBeam.material.opacity=.5+.4*pulse;
.6+.45*(.5+.5*Math.sin(t*.7));
  if(!reduce&&Math.floor(t*4)!==biK){biK=Math.floor(t*4);drawBI(t);}hDots.forEach(function(d){if(!reduce)d.t=(d.t+.006)%1;d.m.position.copy(d.c.getPoint(d.t));});
  fDots.forEach(function(d){if(!reduce)d.t=(d.t+.0022)%1;d.m.position.copy(fCurve.getPoint(d.t));});fMat.opacity=focus===3?.75:.4;lDots.forEach(function(d){if(!reduce)d.t=(d.t+.003)%1;d.m.position.copy(lCurve.getPoint(d.t));});lMat.opacity=focus===4?.8:.35;
  jDots.forEach(function(d){if(!reduce)d.t=(d.t+.0016)%1;d.m.position.copy(jCurve.getPoint(d.t));});
  if(!reduce){heart.rotation.y=t*.8;var hb=1+.06*Math.sin(t*4)+.04*Math.sin(t*8);heart.scale.setScalar(hb);heart.position.y=3.4+.15*Math.sin(t*1.3);}heartM.emissiveIntensity=focus===5?.6+.3*pulse:.35;heartLight.intensity=focus===5?.9:.4;
  mat.line.opacity=focus===4?.3+.2*pulse:.07;
  streams.forEach(function(s){if(!reduce)s.t=(s.t+.0035)%1;s.m.position.copy(s.c.getPoint(s.t%1));});
  if(composer)composer.render();else renderer.render(scene,camera);renderer.autoClear=false;if(composer)renderer.clearDepth();renderer.render(OV,camera);renderer.autoClear=true;}catch(err){if(composer){composer=null;}if(!frame.warned){frame.warned=1;console.error(err);}}}
/* ---------- performance: merge all static meshes that share a material into one draw call ---------- */
(function(){W.updateMatrixWorld(true);HOT.forEach(function(g){if(!g.userData.dyn)g.userData.box=new THREE.Box3().setFromObject(g);});
  var buckets={},rm=[];W.traverse(function(o){if(!o.isMesh||Array.isArray(o.material)||o.material.transparent)return;for(var q=o;q;q=q.parent)if(q.userData&&q.userData.dyn)return;
    var g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);if(!g.attributes.normal)g.computeVertexNormals();
    var n=g.attributes.position.count,uv=g.attributes.uv?g.attributes.uv.array:new Float32Array(n*2);var key=o.material.uuid+(o.castShadow?1:0)+(o.receiveShadow?1:0);
    (buckets[key]=buckets[key]||{m:o.material,c:o.castShadow,r:o.receiveShadow,l:[]}).l.push([g.attributes.position.array,g.attributes.normal.array,uv,n]);rm.push(o);g.dispose&&0;});
  rm.forEach(function(o){o.parent.remove(o);});
  Object.keys(buckets).forEach(function(k){var b=buckets[k],n=0;b.l.forEach(function(x){n+=x[3];});var P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),o=0;
    b.l.forEach(function(x){P.set(x[0],o*3);N.set(x[1],o*3);U.set(x[2].length===x[3]*2?x[2]:new Float32Array(x[3]*2),o*2);o+=x[3];});
    var mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(P,3));mg.setAttribute('normal',new THREE.BufferAttribute(N,3));mg.setAttribute('uv',new THREE.BufferAttribute(U,2));mg.computeBoundingSphere();
    var m=new THREE.Mesh(mg,b.m);m.castShadow=b.c;m.receiveShadow=b.r;m.matrixAutoUpdate=false;W.add(m);});})();
applyTheme();window.__twinFocus(-1);requestAnimationFrame(frame);

})();

return function(){__alive=false;__iv.forEach(clearInterval);__to.forEach(clearTimeout);
  __ls.forEach(function(l){l[0].removeEventListener(l[1],l[2],l[3]);});
  if(__R.mo)__R.mo.disconnect();document.body.classList.remove('sheet-open');
  if(__R.r){try{__R.r.dispose();__R.r.forceContextLoss();}catch(e){}}
  delete window.__twinFocus;delete window.__twinTheme;};
};
