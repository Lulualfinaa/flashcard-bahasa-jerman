/* Tema awal: baca pilihan tersimpan sebelum halaman tampil, supaya tidak kedip. */
(function(){
  var t = "light";
  try {
    var savedTheme = window.localStorage.getItem("flashcard-bahasa-jerman-theme");
    if (savedTheme === "dark" || savedTheme === "light") t = savedTheme;
    else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) t = "dark";
  } catch(e){}
  document.documentElement.setAttribute("data-theme", t);
  var m = document.getElementById("themeColorMeta");
  if (m) m.setAttribute("content", t === "dark" ? "#141631" : "#f6f1f8");
})();
