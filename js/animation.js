/* Animasi: GSAP + ScrollTrigger + Lenis smooth scroll. */
(function(){
  "use strict";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced) return;

  var hasGsap = typeof window.gsap !== "undefined";
  var hasST = hasGsap && typeof window.ScrollTrigger !== "undefined";
  var lenis = null;

  /* ===== Lenis: smooth scroll ===== */
  if(typeof window.Lenis !== "undefined"){
    lenis = new window.Lenis({
      duration: 1.15,
      easing: function(t){ return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });
    /* Area yang scroll sendiri di dalam kartu jangan ikut dihaluskan */
    var faces = document.querySelectorAll(".face");
    for(var i = 0; i < faces.length; i++) faces[i].setAttribute("data-lenis-prevent", "");
    if(document.getElementById("welcome")) lenis.stop();
    if(hasGsap){
      if(hasST) lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function(time){ lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function(time){ lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  if(!hasGsap){
    if(lenis){
      var startLenis = function(){ lenis.start(); };
      var wb = document.getElementById("welcomeBtn");
      if(wb) wb.addEventListener("click", startLenis);
      if(window.MutationObserver){
        var mo2 = new MutationObserver(function(){ if(!document.getElementById("welcome")){ mo2.disconnect(); startLenis(); } });
        mo2.observe(document.body, {childList:true});
      }
    }
    return;
  }
  var gsap = window.gsap;
  if(hasST) gsap.registerPlugin(window.ScrollTrigger);

  /* ===== Judul muncul per kata ===== */
  function splitWords(el){
    if(!el || el.getAttribute("data-split")) return [];
    el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " "));
    var inners = [];
    function process(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(child){
        if(child.nodeType === 3){
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function(part){
            if(!part) return;
            if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(" ")); return; }
            var mask = document.createElement("span");
            mask.className = "word-mask";
            mask.setAttribute("aria-hidden", "true");
            var inner = document.createElement("span");
            inner.className = "word-inner";
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
            inners.push(inner);
          });
          node.replaceChild(frag, child);
        } else if(child.nodeType === 1){
          process(child);
        }
      });
    }
    process(el);
    el.setAttribute("data-split", "1");
    return inners;
  }

  var heroWords = splitWords(document.querySelector(".hero h1"));
  var welcomeWords = splitWords(document.querySelector(".welcome h2"));

  /* Sambutan: judul per kata + isi menyusul */
  if(welcomeWords.length){
    gsap.from(welcomeWords, {yPercent:115, rotate:4, duration:.85, stagger:.09, ease:"power3.out", delay:1.15});
    gsap.from(".welcome-kicker, .welcome-sub, .welcome-note, .welcome-btn, .welcome-toggle",
      {y:18, opacity:0, duration:.7, stagger:.09, ease:"power3.out", delay:1.4, clearProps:"transform,opacity"});
  }

  /* Keadaan awal hero (di balik sambutan), dimainkan saat sambutan ditutup */
  gsap.set(heroWords, {yPercent:115, rotate:4});
  gsap.set(".topbar, .hero .lede, .cat-wrap", {y:24, opacity:0});
  gsap.set(".stat", {y:16, opacity:0});

  var started = false;
  function startExperience(){
    if(started) return;
    started = true;
    if(lenis) lenis.start();
    var tl = gsap.timeline({defaults:{ease:"power3.out"}});
    tl.to(".topbar", {y:0, opacity:1, duration:.6, clearProps:"transform,opacity"})
      .to(heroWords, {yPercent:0, rotate:0, duration:.9, stagger:.1}, "-=.35")
      .to(".hero .lede, .cat-wrap", {y:0, opacity:1, duration:.75, stagger:.12, clearProps:"transform,opacity"}, "-=.55")
      .to(".stat", {y:0, opacity:1, duration:.55, stagger:.07, clearProps:"transform,opacity"}, "-=.45")
      .add(function(){ if(hasST) window.ScrollTrigger.refresh(); });
  }

  var welcome = document.getElementById("welcome");
  if(welcome){
    var welcomeBtn = document.getElementById("welcomeBtn");
    if(welcomeBtn) welcomeBtn.addEventListener("click", startExperience);
    welcome.addEventListener("click", function(e){ if(e.target === welcome) startExperience(); });
    document.addEventListener("keydown", function(e){
      if(e.target && e.target.closest && e.target.closest("[data-set-theme]")) return;
      if(e.key === "Escape" || e.key === "Enter") startExperience();
    });
    /* Cadangan: kalau sambutan terhapus dengan cara lain, tetap mulai */
    if(window.MutationObserver){
      var mo = new MutationObserver(function(){
        if(!document.getElementById("welcome")){ mo.disconnect(); startExperience(); }
      });
      mo.observe(document.body, {childList:true});
    }
  } else {
    startExperience();
  }

  /* ===== Judul & blok di bawah muncul per kata / naik saat discroll ===== */
  if(hasST){
    var scrollHeadings = document.querySelectorAll(".vn-box h2, .sheet h2");
    Array.prototype.forEach.call(scrollHeadings, function(h){
      var words = splitWords(h);
      if(!words.length) return;
      gsap.from(words, {
        yPercent:115, rotate:4, duration:.8, stagger:.06, ease:"power3.out",
        scrollTrigger:{trigger:h, start:"top 88%", once:true}
      });
    });
    window.addEventListener("load", function(){ window.ScrollTrigger.refresh(); });
  }

  /* ===== Area kartu diam total: tanpa tilt, tanpa animasi masuk ===== */

  /* ===== Ganti tab: panel diam, tanpa animasi masuk ===== */
  /* ===== Tombol diam total: ripple dihapus =====
     Span ripple tanpa styling ikut jadi item flex di dalam tombol
     (Dengarkan/Acak/Urutkan lagi dll) dan bikin tombol membesar
     sesaat pas disentuh. */

  /* ===== Skeleton loading: bersihkan setelah fade-out CSS selesai ===== */
  var skeleton = document.getElementById("skeletonScreen");
  if(skeleton){
    setTimeout(function(){
      if(skeleton.parentNode) skeleton.parentNode.removeChild(skeleton);
    }, 1600);
  }
})();
