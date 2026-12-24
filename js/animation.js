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
  gsap.set("#scene", {y:38, opacity:0, scale:.985});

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
      .to("#scene", {y:0, opacity:1, scale:1, duration:.85, clearProps:"transform,opacity"}, "-=.35")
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
    gsap.utils.toArray(".vn-box, .tip").forEach(function(el){
      gsap.from(el, {
        y:36, opacity:0, duration:.85, ease:"power3.out", clearProps:"transform,opacity",
        scrollTrigger:{trigger:el, start:"top 90%", once:true}
      });
    });
    window.addEventListener("load", function(){ window.ScrollTrigger.refresh(); });
  }

  /* ===== Card: hover tilt + dipencet menyusut lalu membal ===== */
  var scene = document.getElementById("scene");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if(scene && finePointer){
    gsap.set(scene, {transformPerspective:1200});
    var rotX = gsap.quickTo(scene, "rotationX", {duration:.55, ease:"power3.out"});
    var rotY = gsap.quickTo(scene, "rotationY", {duration:.55, ease:"power3.out"});
    var scl = gsap.quickTo(scene, "scale", {duration:.55, ease:"power3.out"});
    var lastWheel = 0;
    scene.addEventListener("wheel", function(){
      lastWheel = Date.now();
      rotX(0); rotY(0); scl(1);
    }, {passive:true});
    scene.addEventListener("pointermove", function(e){
      /* Lagi scroll: jangan tilt/membesarkan kartu di bawah kursor */
      if(Date.now() - lastWheel < 300) return;
      var r = scene.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5;
      var py = (e.clientY - r.top) / r.height - .5;
      rotY(px * 7);
      rotX(py * -6);
      scl(1.012);
    });
    scene.addEventListener("pointerleave", function(){ rotX(0); rotY(0); scl(1); });
  }
  if(scene){
    /* Sentuhan yang berubah jadi scroll BUKAN pencetan kartu: begitu jari
       bergerak, animasi pencet dibatalkan dan kartu balik ke ukuran semula
       tanpa membal elastis. Dulu pointercancel saat scroll memicu membal
       elastic yang overshoot, jadi kata di kartu kelihatan membesar. */
    var downX = 0, downY = 0, isDown = false, isScrolling = false;
    var pressCard = function(e){
      isDown = true; isScrolling = false;
      downX = e.clientX; downY = e.clientY;
      gsap.to(scene, {scale:.965, duration:.16, ease:"power2.out", overwrite:"auto"});
    };
    /* Selesai membal, transform di wadah dibersihkan: sisa transform di
       wadah perspektif bikin sisi depan kartu tembus ke sisi arti di HP. */
    var clearSceneTransform = function(){
      if(!finePointer) gsap.set(scene, {clearProps:"transform"});
    };
    var cancelPress = function(){
      gsap.to(scene, {scale:1, duration:.18, ease:"power2.out", overwrite:"auto", onComplete:clearSceneTransform});
    };
    var releaseCard = function(){
      var wasScrolling = isScrolling;
      isDown = false; isScrolling = false;
      if(wasScrolling){ cancelPress(); return; }
      gsap.to(scene, {scale:finePointer ? 1.012 : 1, duration:.7, ease:"elastic.out(1, .55)", overwrite:"auto", onComplete:clearSceneTransform});
    };
    scene.addEventListener("pointerdown", pressCard);
    scene.addEventListener("pointermove", function(e){
      if(!isDown || isScrolling) return;
      if(Math.abs(e.clientX - downX) > 10 || Math.abs(e.clientY - downY) > 10){
        isScrolling = true;
        cancelPress();
      }
    });
    scene.addEventListener("pointerup", releaseCard);
    /* pointercancel = browser mengambil alih sentuhan buat scroll */
    scene.addEventListener("pointercancel", function(){
      isDown = false; isScrolling = false;
      cancelPress();
    });
    scene.addEventListener("pointerleave", function(){
      if(isDown) return;
      gsap.to(scene, {scale:1, duration:.7, ease:"elastic.out(1, .55)", overwrite:"auto", onComplete:clearSceneTransform});
    });
  }

  /* ===== Ganti tab: panel masuk dengan animasi ===== */
  var tabs = document.querySelectorAll(".tab");
  Array.prototype.forEach.call(tabs, function(tab){
    tab.addEventListener("click", function(){
      requestAnimationFrame(function(){
        var panel = document.querySelector(".panel:not([hidden])");
        if(!panel) return;
        gsap.fromTo(panel, {y:18, opacity:0},
          {y:0, opacity:1, duration:.55, ease:"power3.out", clearProps:"transform,opacity"});
      });
    });
  });

  /* ===== Button animation: ripple dari titik pencetan ===== */
  document.addEventListener("pointerdown", function(e){
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if(!btn || btn.disabled || btn.classList.contains("cat-btn") || btn.classList.contains("dot-btn") || btn.closest(".theme-toggle")) return;
    var r = btn.getBoundingClientRect();
    var size = Math.max(r.width, r.height) * 2.2;
    var rip = document.createElement("span");
    rip.className = "ripple";
    rip.style.width = rip.style.height = size + "px";
    rip.style.left = (e.clientX - r.left) + "px";
    rip.style.top = (e.clientY - r.top) + "px";
    if(window.getComputedStyle(btn).position === "static") btn.style.position = "relative";
    btn.classList.add("rippling");
    btn.appendChild(rip);
    setTimeout(function(){
      if(rip.parentNode) rip.parentNode.removeChild(rip);
      if(!btn.querySelector(".ripple")) btn.classList.remove("rippling");
    }, 650);
  });

  /* ===== Shimmer menyapu card tiap ganti kartu ===== */
  if(scene){
    var shimmerScene = function(){
      scene.classList.remove("shimmering");
      void scene.offsetWidth;
      scene.classList.add("shimmering");
      setTimeout(function(){ scene.classList.remove("shimmering"); }, 700);
    };
    ["btnNext", "btnPrev", "btnShuffle", "btnOrder"].forEach(function(id){
      var el = document.getElementById(id);
      if(el) el.addEventListener("click", shimmerScene);
    });
    var babSelect = document.getElementById("babSelect");
    if(babSelect) babSelect.addEventListener("change", shimmerScene);
    var filterBtns = document.querySelectorAll(".filter button");
    Array.prototype.forEach.call(filterBtns, function(b){ b.addEventListener("click", shimmerScene); });
    var dots = document.getElementById("dots");
    if(dots) dots.addEventListener("click", shimmerScene);
  }

  /* ===== Skeleton loading: bersihkan setelah fade-out CSS selesai ===== */
  var skeleton = document.getElementById("skeletonScreen");
  if(skeleton){
    setTimeout(function(){
      if(skeleton.parentNode) skeleton.parentNode.removeChild(skeleton);
    }, 1600);
  }
})();
