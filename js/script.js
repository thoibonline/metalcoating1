// Slider
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const slider = $(".slider"), slides = $$(".slide"), tabs = $$(".tab");
let at = 0, timer, paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
function show(n) {
  at = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("on", i === at));
  tabs.forEach((t, i) => { t.classList.remove("on"); void t.offsetWidth; t.classList.toggle("on", i === at); });
  clearTimeout(timer);
  if (!paused) timer = setTimeout(() => show(at + 1), 6000);
}
function setPause(p) { paused = p; slider.classList.toggle("paused", p); $("#pause").textContent = p ? "Play" : "Pause"; show(at); }
tabs.forEach((t, i) => t.onclick = () => show(i));
$("#prev").onclick = () => show(at - 1);
$("#next").onclick = () => show(at + 1);
$("#pause").onclick = () => setPause(!paused);
let x = 0;
slider.ontouchstart = e => x = e.touches[0].clientX;
slider.ontouchend = e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); };
setPause(paused);
// Menu
$("#menu").onclick = e => e.target.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$$("nav a").forEach(a => a.onclick = () => $("nav").classList.remove("open"));
// Finish preview
$$(".swatches button").forEach(b => b.onclick = () => {
  $("#preview").style.background = b.style.background;
  $("#preview span").textContent = b.textContent;
});
// Quote form
$("#form").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, st = $("#status");
  st.textContent = "Sending…";
  try {
    const r = await fetch("contact.php", { method: "POST", body: new FormData(f) });
    if (!(await r.json()).ok) throw 0;
    st.textContent = "Your request has been sent.";
    f.reset();
  } catch {
    st.textContent = "Not sent. Please WhatsApp +971 56 333 0408 or email metalcoatingsales@awtadgroup.net.";
  }
};
