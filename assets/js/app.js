(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  var bar=document.createElement("div");bar.className="pbar";document.body.appendChild(bar);
  var hd=$(".hd"), bands=$$(".band img");
  function onScroll(){
    var h=document.documentElement, y=h.scrollTop;
    bar.style.width=(y/(h.scrollHeight-h.clientHeight)*100)+"%";
    if(hd) hd.classList.toggle("solid", y>40);
    if(!reduce) bands.forEach(function(im){
      var r=im.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight) return;
      var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
      im.style.transform="translate3d(0,"+(p*30).toFixed(1)+"px,0)";
    });
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();

  if("IntersectionObserver" in window&&!reduce){
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ob.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.05});
    $$(".r").forEach(function(el){ob.observe(el)});
  } else $$(".r").forEach(function(el){el.classList.add("in")});

  var rail=$(".rail");
  $$("[data-rail]").forEach(function(b){
    b.addEventListener("click",function(){
      var d=b.getAttribute("data-rail")==="next"?1:-1;
      rail.scrollBy({left:d*Math.min(380,rail.clientWidth*0.8),behavior:reduce?"auto":"smooth"});
    });
  });

  var bg=$(".burger"),nv=$(".nav");
  if(bg&&nv) bg.addEventListener("click",function(){
    nv.classList.toggle("open");
    bg.setAttribute("aria-expanded", nv.classList.contains("open"));
  });

  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.elements[n];return el&&el.value?el.value.trim():""};
      var txt=["Заявка с сайта VKA.BY:","Имя: "+(g("name")||"—"),"Телефон: "+(g("phone")||"—"),
        "Техника: "+(g("mach")||"—"),"Объект: "+(g("place")||"—"),"Срок: "+(g("term")||"—"),
        "Комментарий: "+(g("note")||"—")].join("\n");
      window.open(f.getAttribute("data-wa")+"?text="+encodeURIComponent(txt),"_blank","noopener");
    });
  });
})();
