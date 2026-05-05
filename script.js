document.getElementById("yr").textContent = new Date().getFullYear();

// Scroll reveal
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const d = parseFloat(getComputedStyle(e.target).getPropertyValue("--d")) || 0;
      setTimeout(() => e.target.classList.add("visible"), d * 1000);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: "-50px" });
document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

// Carousel
const track = document.getElementById("carTrack");
const slides = track.querySelectorAll(".car-slide");
let idx = 0;
function visCount() { return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1; }
function slideW() { const gap=24, n=visCount(); return (track.parentElement.offsetWidth - gap*(n-1)) / n; }
function maxIdx() { return Math.max(0, slides.length - visCount()); }
function render() {
  const sw=slideW(), gap=24;
  slides.forEach(s => { s.style.flex=`0 0 ${sw}px`; s.style.minWidth=`${sw}px`; });
  track.style.transform=`translateX(-${idx*(sw+gap)}px)`;
}
document.getElementById("carNext").onclick = () => { idx = idx>=maxIdx() ? 0 : idx+1; render(); };
document.getElementById("carPrev").onclick = () => { idx = idx<=0 ? maxIdx() : idx-1; render(); };
window.addEventListener("resize", () => { idx=Math.min(idx,maxIdx()); render(); });
render();

// Touch swipe
let tx=0;
track.addEventListener("touchstart", e => { tx=e.touches[0].clientX; }, {passive:true});
track.addEventListener("touchend", e => {
  const diff = tx - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    idx = diff>0 ? (idx>=maxIdx()?0:idx+1) : (idx<=0?maxIdx():idx-1);
    render();
  }
});

// Play reel
function playReel(el) {
  const id = el.dataset.reel;
  const iframe = document.createElement("iframe");
  iframe.src = "https://www.instagram.com/reel/" + id + "/embed/captioned/";
  iframe.title = "Depoimento";
  iframe.loading = "lazy";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.allowFullscreen = true;
  iframe.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:none;";
  el.querySelector(".v-ov").style.display = "none";
  el.appendChild(iframe);
  el.onclick = null;
}
