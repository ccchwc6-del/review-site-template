// v0.6 夜览模式（与原站同步）：全站深底高对比，浅色不变
(function(){var KEY="review_site_theme";function apply(v){document.documentElement.setAttribute("data-theme",v);
 var b=document.getElementById("ultThemeBtn");if(b){b.textContent=v==="dark"?"☀️":"🌙";b.setAttribute("aria-label",v==="dark"?"切换浅色":"切换深色");}}
 var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
 apply(saved||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
 document.addEventListener("DOMContentLoaded",function(){var b=document.createElement("button");
  b.id="ultThemeBtn";b.className="ult-theme-btn";b.type="button";
  b.addEventListener("click",function(){var v=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
   try{localStorage.setItem(KEY,v)}catch(e){} apply(v);});
  document.body.appendChild(b);apply(document.documentElement.getAttribute("data-theme"));});})();
// 复习站模板引擎：只读 data/ 数据渲染，不含任何科目内容
const C = window.SITE_CONFIG, QS = window.QUESTIONS || [], KN = window.KNOWLEDGE || {chapters:[]};
const KEY = C.storageKey;
const store = {
  get(){ try{return JSON.parse(localStorage.getItem(KEY))||{done:{},wrong:{}}}catch(e){return{done:{},wrong:{}}} },
  set(s){ localStorage.setItem(KEY, JSON.stringify(s)) }
};

// 全站字号调节 90%-140%，localStorage 共享
const FONT_LEVELS=[0.9,1,1.1,1.25,1.4];
let fontIdx=(()=>{const v=parseFloat(localStorage.getItem("review_site_font_scale"));const i=FONT_LEVELS.indexOf(v);return i>=0?i:1})();
function applyFont(){document.documentElement.style.zoom=FONT_LEVELS[fontIdx];localStorage.setItem("review_site_font_scale",FONT_LEVELS[fontIdx]);
  const c=document.querySelector(".fontctl");if(c){c.style.zoom=1/FONT_LEVELS[fontIdx];
  c.querySelector(".fc-minus").disabled=fontIdx===0;c.querySelector(".fc-plus").disabled=fontIdx===FONT_LEVELS.length-1;
  c.querySelector(".fc-reset").textContent=Math.round(FONT_LEVELS[fontIdx]*100)+"%";}}
applyFont();
const qid = q => q.ch + "-" + q.id;
const esc = s => String(s??"").replace(/[&<>"]/g, m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
function shell(title){
  document.title = C.subject + " · " + title;
  document.body.insertAdjacentHTML("afterbegin",
   `<header class="topbar"><div class="topbar-in"><span class="brand">${esc(C.subject)} · 复习站模板</span>
    <a href="index.html">首页</a><a href="exam.html">刷题</a><a href="review.html">今日复习</a>
    <a href="mock.html">模拟考</a><a href="mistakes.html">错题本</a><a href="heatmap.html">热力图</a><a href="stats.html">看板</a></div></header>`);
  document.body.insertAdjacentHTML("beforeend",`<div class="fontctl" aria-label="字号调节"><button class="fc-toggle" aria-label="展开字号调整" aria-expanded="false">A<small>+</small></button><button class="fc-ctl fc-minus" aria-label="减小字号">A-</button><button class="fc-ctl fc-reset" aria-label="恢复默认字号">100%</button><button class="fc-ctl fc-plus" aria-label="增大字号">A+</button></div>`);
  const fc=document.querySelector(".fontctl"), fcToggle=fc.querySelector(".fc-toggle");
  let fcTimer=null;
  const fcClose=()=>{fc.classList.remove("fc-open");fcToggle.setAttribute("aria-expanded","false");if(fcTimer){clearTimeout(fcTimer);fcTimer=null}};
  const fcArm=()=>{if(fcTimer)clearTimeout(fcTimer);fcTimer=setTimeout(fcClose,3000)};
  fcToggle.onclick=()=>{fc.classList.add("fc-open");fcToggle.setAttribute("aria-expanded","true");fcArm()};
  fc.querySelector(".fc-minus").onclick=()=>{if(fontIdx>0){fontIdx--;applyFont()}fcArm()};
  fc.querySelector(".fc-reset").onclick=()=>{fontIdx=1;applyFont();fcArm()};
  fc.querySelector(".fc-plus").onclick=()=>{if(fontIdx<FONT_LEVELS.length-1){fontIdx++;applyFont()}fcArm()};
  fc.addEventListener("pointerdown",()=>{if(fc.classList.contains("fc-open"))fcArm()});
  document.addEventListener("pointerdown",e=>{if(fc.classList.contains("fc-open")&&!fc.contains(e.target))fcClose()},true);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")fcClose()});
  applyFont();
  if("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(()=>{});
}
function quiz(el, list, opts={}){
  let i=0, score=0, answered=0; const s=store.get();
  function render(){
    if(i>=list.length){ el.innerHTML=`<div class="card"><h2>完成</h2><p>共 ${list.length} 题，答对 ${score} 题。</p><a class="btn" href="mistakes.html">看错题本</a> <a class="btn ghost" href="index.html">回首页</a></div>`; return; }
    const q=list[i]; let sel=new Set(), judged=false;
    el.innerHTML=`<div class="card"><p><span class="tag">第${q.ch}章</span><span class="tag">${esc(q.type)}</span><span class="tag">${i+1}/${list.length}</span></p>
      <p><b>${esc(q.stem)}</b></p><div class="opts"></div>
      ${q.type==="简答"?'<textarea placeholder="先自己写，再对照参考答案"></textarea>':""}
      <p><button class="btn" id="submit">提交</button> <button class="btn ghost" id="next" disabled>下一题</button></p>
      <div class="fb"></div></div>`;
    const box=el.querySelector(".opts");
    const options = q.type==="判断" ? {对:"对",错:"错"} : (q.options||{});
    Object.entries(options).forEach(([k,v])=>{
      const b=document.createElement("button"); b.className="opt"; b.textContent=k+". "+v;
      b.onclick=()=>{ if(judged)return;
        if(q.type==="多选"){ sel.has(k)?sel.delete(k):sel.add(k); b.classList.toggle("sel"); }
        else { sel=new Set([k]); box.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel")); b.classList.add("sel"); } };
      box.appendChild(b);
    });
    el.querySelector("#submit").onclick=()=>{
      if(judged) return; judged=true; answered++;
      let ok;
      if(q.type==="简答"){ ok=null; }
      else { const mine=[...sel].sort().join(""), ans=String(q.answer).split("").sort().join(""); ok = mine===ans; }
      box.querySelectorAll(".opt").forEach(b=>{ const k=b.textContent.split(".")[0];
        if(String(q.answer).includes(k)) b.classList.add("right");
        else if(sel.has(k)) b.classList.add("wrong"); });
      if(ok){ score++; delete s.wrong[qid(q)]; } else if(ok===false){ s.wrong[qid(q)]=Date.now(); }
      s.done[qid(q)]={ok, at:Date.now()}; store.set(s);
      el.querySelector(".fb").innerHTML=`<div class="analysis">${ok===null?"参考答案："+esc(q.answer):(ok?"✅ 答对了":"❌ 答错了，正确答案："+esc(q.answer))}\n${esc(q.analysis||"")}</div>`;
      el.querySelector("#next").disabled=false;
    };
    el.querySelector("#next").onclick=()=>{ i++; render(); };
  }
  render();
}
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);

/* v1.24 page transition: fade out/in + link prefetch + scroll restore on back */
(function(){
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function internal(a){
    if(!a || !a.getAttribute) return null;
    var href=a.getAttribute("href");
    if(!href || href.charAt(0)==="#" || /^(mailto:|tel:|javascript:)/i.test(href)) return null;
    if(a.target && a.target!=="_self") return null;
    if(a.hasAttribute("download")) return null;
    var u; try{u=new URL(a.href, location.href);}catch(e){return null;}
    if(u.origin!==location.origin) return null;
    if(u.pathname===location.pathname && u.search===location.search) return null; /* same page anchor */
    return u;
  }
  /* 2) prefetch on hover / touch / focus, once per URL */
  var prefetched={};
  function prefetch(a){
    var u=internal(a); if(!u || prefetched[u.href]) return;
    prefetched[u.href]=1;
    var l=document.createElement("link");
    l.rel="prefetch"; l.href=u.href; l.as="document";
    document.head.appendChild(l);
  }
  ["mouseover","touchstart","focusin"].forEach(function(ev){
    document.addEventListener(ev,function(e){
      var a=e.target.closest?e.target.closest("a[href]"):null;
      if(a) prefetch(a);
    },{passive:true});
  });
  /* 3) scroll position: save per URL, restore only on back/forward */
  var SKEY="review_site_scroll:"+location.pathname+location.search;
  var ticking=false;
  function saveScroll(){
    try{sessionStorage.setItem(SKEY,String(window.scrollY||0));}catch(e){}
  }
  window.addEventListener("scroll",function(){
    if(ticking) return; ticking=true;
    requestAnimationFrame(function(){saveScroll();ticking=false;});
  },{passive:true});
  window.addEventListener("pagehide",saveScroll);
  try{
    var nav=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];
    if(nav && nav.type==="back_forward"){
      if("scrollRestoration" in history) history.scrollRestoration="manual";
      var y=parseInt(sessionStorage.getItem(SKEY)||"0",10);
      if(y>0) requestAnimationFrame(function(){window.scrollTo(0,y);});
    }
  }catch(e){}
  /* 1) fade out before leaving */
  document.addEventListener("click",function(e){
    if(e.defaultPrevented || e.button!==0 || e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest?e.target.closest("a[href]"):null;
    var u=internal(a); if(!u) return;
    saveScroll();
    if(reduced) return;
    e.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(function(){location.href=u.href;},160);
  });
  /* bfcache restore: clear leaving state */
  window.addEventListener("pageshow",function(e){
    if(e.persisted) document.body.classList.remove("page-leaving");
  });
})();

// v0.7 更新提示（与原站同步）：×立即移除且同版本不再弹；无 version.json 时静默
(function(){
  var SITE_VERSION="0.7",KEY_ACK="ux_ack_ver",dismissed=false,pendingVer=null;
  function cmpVer(a,b){var x=String(a).split("."),y=String(b).split(".");
    for(var i=0;i<Math.max(x.length,y.length);i++){var n=(parseInt(x[i],10)||0)-(parseInt(y[i],10)||0);if(n)return n;}return 0;}
  function ack(v){if(!v)return;try{var c=localStorage.getItem(KEY_ACK);
    if(!c||cmpVer(v,c)>0)localStorage.setItem(KEY_ACK,v);}catch(e){}}
  document.addEventListener("DOMContentLoaded",function(){
    document.querySelectorAll(".ux-toast").forEach(function(el){el.remove();});
    var box=document.createElement("div");box.className="ux-toast";box.style.display="none";
    box.innerHTML='<span>站点有新版本</span><button type="button" class="ux-go">立即刷新</button>'+
      '<button type="button" class="ux-x" aria-label="关闭提示">×</button>';
    document.body.appendChild(box);
    function hide(){dismissed=true;box.remove();}
    function dismiss(){ack(pendingVer||SITE_VERSION);
      try{sessionStorage.setItem("ux_dismissed_ver",pendingVer||SITE_VERSION);}catch(e){} hide();}
    box.querySelector(".ux-x").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();dismiss();});
    box.querySelector(".ux-go").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();
      var target=pendingVer||SITE_VERSION;ack(target);hide();
      var u=new URL(location.href);u.searchParams.set("v",target);
      var done=false,finish=function(){if(!done){done=true;location.replace(u.toString());}};
      setTimeout(finish,900);
      try{var jobs=[];
        if(window.caches)jobs.push(caches.keys().then(function(ks){
          return Promise.all(ks.map(function(k){return caches.delete(k);}));}));
        Promise.all(jobs).then(finish).catch(finish);}catch(err){finish();}});
    function check(allow){
      if(dismissed||!/^https?:$/.test(location.protocol))return;
      fetch("./version.json?t="+Date.now(),{cache:"no-store"})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(d){if(!d||!d.v||dismissed)return;
          if(cmpVer(d.v,SITE_VERSION)<=0){ack(SITE_VERSION);hide();return;}
          if(!allow)return;
          var a=null;try{a=localStorage.getItem(KEY_ACK);}catch(e){}
          if(a&&cmpVer(a,d.v)>=0)return;
          pendingVer=d.v;ack(d.v);box.style.display="flex";})
        .catch(function(){});}
    check(false);
    var last=Date.now();
    document.addEventListener("visibilitychange",function(){
      if(document.visibilityState!=="visible"||dismissed)return;
      if(Date.now()-last<180000)return;last=Date.now();check(true);});
  });
})();
