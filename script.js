// project filter tabs with transitions
(function(){
var btns=[].slice.call(document.querySelectorAll(".tabs [data-t]"));
var cur=btns.filter(function(b){return b.getAttribute("aria-pressed")==="true"})[0]||btns[0],timer=null;
function motion(){return document.documentElement.getAttribute("data-motion")==="on"}
function panel(b){return document.getElementById(b.getAttribute("data-t"))}
btns.forEach(function(b){b.addEventListener("click",function(){
 if(b===cur)return;
 var old=cur;cur=b;
 btns.forEach(function(o){o.setAttribute("aria-pressed",o===b)});
 clearTimeout(timer);
 btns.forEach(function(o){if(o!==b&&o!==old){var q=panel(o);q.hidden=true;q.classList.remove("tab-out","tab-in")}});
 var p=panel(b),op=panel(old);
 function enter(){
  op.hidden=true;op.classList.remove("tab-out","tab-in");
  [].forEach.call(p.querySelectorAll("[data-reveal]"),function(e){e.removeAttribute("data-reveal")});
  [].forEach.call(p.querySelectorAll(".grid2 > *"),function(e,i){e.style.setProperty("--i",i)});
  p.hidden=false;p.classList.remove("tab-in");void p.offsetWidth;p.classList.add("tab-in")
 }
 if(motion()){op.classList.add("tab-out");timer=setTimeout(enter,180)}else{enter()}
})});
})();
