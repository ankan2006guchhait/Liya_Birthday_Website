import { animate, inView, stagger } from "motion";
import Lenis from "lenis";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const intro = $("#intro"), story = $("#story"), music = $("#birthdayMusic"), musicBtn = $("#musicBtn");
const lenis = new Lenis({ duration: reduced ? 0 : 1.15, lerp: .09, smoothWheel: !reduced, wheelMultiplier: .85 });

function frame(time) { lenis.raf(time); requestAnimationFrame(frame); }
requestAnimationFrame(frame);

function startMusic() {
  music.play().then(() => { musicBtn.classList.add("playing"); musicBtn.setAttribute("aria-label", "Pause birthday music"); $(".music-label").textContent = "Pause music"; }).catch(() => {});
}
// Try on page load. Browsers may block audible autoplay until the visitor interacts.
startMusic();
musicBtn.addEventListener("click", () => {
  if (music.paused) startMusic();
  else { music.pause(); musicBtn.classList.remove("playing"); musicBtn.setAttribute("aria-label", "Play birthday music"); $(".music-label").textContent = "Play music"; }
});

const secretSong = $("#secretSong"), audioCard = $(".audio-card"), audioPlayBtn = $("#audioPlayBtn");
const audioPlayIcon = $(".audio-play-icon"), audioPlayLabel = $(".audio-play-label"), audioNote = $("#audioNote");
function setSecretSongState(playing) {
  audioCard.classList.toggle("is-playing", playing);
  audioPlayBtn.setAttribute("aria-label", playing ? "Pause my voice message" : "Play my voice message");
  audioPlayIcon.textContent = playing ? "Ⅱ" : "▶";
  audioPlayLabel.textContent = playing ? "Pause message" : "Listen to my message";
}
audioPlayBtn.addEventListener("click", () => {
  if (secretSong.paused) {
    secretSong.play().catch(() => { audioNote.textContent = "Add your recorded voice message at music/secret-song.mp3, then press play."; });
  } else secretSong.pause();
});
secretSong.addEventListener("playing", () => { setSecretSongState(true); audioNote.textContent = "A little piece of my heart, just for you. ♡"; });
secretSong.addEventListener("pause", () => setSecretSongState(false));
secretSong.addEventListener("ended", () => { setSecretSongState(false); audioNote.textContent = "I hope you can feel how much you mean to me. ♡"; });

async function playIntro() {
  if (reduced) { $(".intro-copy").style.display = "none"; animate(".intro-title", { opacity: 1 }, { duration: .3 }); animate("#beginBtn", { opacity: 1 }, { duration: .3 }); return; }
  const lines = $$(".intro-copy p");
  for (const line of lines) {
    await animate(line, { opacity: [0, 1, 1, 0], y: [20, 0, 0, -12], filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(5px)"] }, { duration: 2.2, easing: "ease-in-out" }).finished;
  }
  animate(".intro-title", { opacity: [0, 1], y: [24, 0], letterSpacing: [".08em", "0em"] }, { duration: 1.25, easing: [0.16, 1, .3, 1] });
  animate("#beginBtn", { opacity: [0, 1], y: [12, 0] }, { duration: .7, delay: .75 });
}
playIntro();

$("#beginBtn").addEventListener("click", () => {
  intro.classList.add("is-gone"); story.classList.add("is-visible"); story.setAttribute("aria-hidden", "false"); startMusic();
  if (!reduced) animate(".hero .kicker, .hero-copy > *, .hero-photo, .scroll-cue", { opacity: [0, 1], y: [24, 0], scale: [.98, 1] }, { duration: .8, delay: stagger(.09), easing: [0.16, 1, .3, 1] });
});

$("a[href='#countdown']").addEventListener("click", (event) => { event.preventDefault(); lenis.scrollTo("#countdown", { offset: -10 }); });

const target = new Date(2026, 11, 30, 0, 0, 0);
function countdown() {
  let remaining = Math.max(0, target - new Date()); const total = Math.floor(remaining / 1000);
  const values = [Math.floor(total / 86400), Math.floor(total % 86400 / 3600), Math.floor(total % 3600 / 60), total % 60];
  ["days", "hours", "minutes", "seconds"].forEach((id, index) => {
    const next = String(values[index]).padStart(id === "days" ? 3 : 2, "0"), node = $("#" + id);
    if (node.textContent !== next) { node.textContent = next; if (!reduced) animate(node, { opacity: [.45, 1], y: [-4, 0] }, { duration: .25 }); }
  });
  if (!remaining) $("#dayMessage").textContent = "IT'S YOUR DAY, HONEY! 🎂";
}
countdown(); setInterval(countdown, 1000);

if (!reduced) {
  inView(".letter", () => animate(".letter p", { opacity: [0, 1], y: [30, 0], filter: ["blur(8px)", "blur(0px)"] }, { duration: .7, delay: stagger(.13), easing: [0.16, 1, .3, 1] }), { amount: .18 });
  inView(".photo-story", () => animate(".photo-heading, .story-photo, .photo-quote", { opacity: [0, 1], scale: [.92, 1], filter: ["blur(10px)", "blur(0px)"] }, { duration: .8, delay: stagger(.1), easing: [0.16, 1, .3, 1] }), { amount: .15 });
  inView(".countdown-section, .memory-heading, .secret-section, .audio-section, .celebration, .ending", element => animate(element.children, { opacity: [0, 1], y: [25, 0] }, { duration: .7, delay: stagger(.09), easing: [0.16, 1, .3, 1] }), { amount: .18 });
}

const memories = $$(".memory");
const memoryObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("active"); }), { threshold: .55 });
memories.forEach(memory => memoryObserver.observe(memory));

if (!reduced && matchMedia("(hover: hover)").matches) {
  $$(".story-photo, .hero-photo").forEach(card => card.addEventListener("pointermove", event => {
    const box = card.getBoundingClientRect(), x = (event.clientX - box.left) / box.width - .5, y = (event.clientY - box.top) / box.height - .5;
    animate(card, { rotateY: x * 3, rotateX: -y * 3 }, { duration: .35 });
  }));
  $$(".story-photo, .hero-photo").forEach(card => card.addEventListener("pointerleave", () => animate(card, { rotateY: 0, rotateX: 0 }, { duration: .45 })));
}

const lightbox = $("#lightbox"), lightboxImage = $(".lightbox img"), lightboxCaption = $(".lightbox p");
function openLightbox(photo) {
  lightboxImage.src = photo.dataset.image;
  lightboxImage.alt = photo.dataset.alt;
  lightboxCaption.textContent = photo.querySelector("span")?.textContent || photo.dataset.alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  $(".lightbox-close").focus();
}
$$('.story-photo, .hero-photo').forEach(photo => photo.addEventListener('click', () => openLightbox(photo)));
function closeLightbox() { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); }
$(".lightbox-close").addEventListener("click", closeLightbox); lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });

const overlay = $("#secretOverlay");
const secretCard = $("#secretCard");
let secretTouchY = 0;
overlay.addEventListener("touchstart", event => {
  if (!overlay.classList.contains("open") || event.touches.length !== 1) return;
  secretTouchY = event.touches[0].clientY;
}, { passive: true });
overlay.addEventListener("touchmove", event => {
  if (!overlay.classList.contains("open") || event.touches.length !== 1) return;
  const touchY = event.touches[0].clientY;
  const scrollArea = matchMedia("(max-width: 700px)").matches ? overlay : secretCard;
  scrollArea.scrollTop += secretTouchY - touchY;
  secretTouchY = touchY;
  event.preventDefault();
}, { passive: false });
secretCard.addEventListener("wheel", event => {
  if (!overlay.classList.contains("open")) return;
  event.preventDefault();
  secretCard.scrollTop += event.deltaY;
}, { passive: false });
$("#unlockBtn").addEventListener("click", () => { lenis.stop(); overlay.scrollTop = 0; secretCard.scrollTop = 0; overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false"); setTimeout(() => overlay.classList.add("revealed"), reduced ? 0 : 250); $(".secret-close").focus(); });
function closeSecret() { overlay.classList.remove("open", "revealed"); overlay.setAttribute("aria-hidden", "true"); lenis.start(); $("#unlockBtn").focus(); }
$(".secret-close").addEventListener("click", closeSecret);

const canvas = $("#celebrationCanvas"), context = canvas.getContext("2d"); let particles = [], animationId;
function resizeCanvas() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
function launchCelebration() {
  canvas.style.display = "block"; resizeCanvas(); const colors = ["#f3b3c8", "#d8c4f0", "#fff4d8", "#d47caa"];
  particles = Array.from({ length: reduced ? 25 : 90 }, (_, index) => ({ x: innerWidth * (.15 + Math.random() * .7), y: innerHeight * (.2 + Math.random() * .35), vx: (Math.random() - .5) * 7, vy: -Math.random() * 7 - 1, size: 2 + Math.random() * 4, color: colors[index % colors.length], life: 1, gravity: .08 }));
  const draw = () => { context.clearRect(0, 0, innerWidth, innerHeight); particles.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.life -= .009; context.globalAlpha = Math.max(0, p.life); context.fillStyle = p.color; context.fillRect(p.x, p.y, p.size, p.size * 1.8); }); particles = particles.filter(p => p.life > 0); if (particles.length) animationId = requestAnimationFrame(draw); else { canvas.style.display = "none"; context.globalAlpha = 1; } }; draw();
}
$("#celebrateBtn").addEventListener("click", () => { const flame = $(".flame"); animate("#cake", { scale: [1, 1.18, 1] }, { duration: .6, repeat: 1 }); animate(flame, { opacity: [1, 0], y: [0, -13] }, { duration: .75, delay: .45 }).finished.then(() => { launchCelebration(); $("#celebrationMessage").classList.add("show"); setTimeout(() => { $("#celebrationMessage").classList.remove("show"); flame.style.opacity = ""; }, 5300); }); });

document.addEventListener("keydown", event => { if (event.key === "Escape") { closeLightbox(); if (overlay.classList.contains("open")) closeSecret(); } });
for (let index = 0; index < (innerWidth < 600 ? 38 : 70); index++) { const star = document.createElement("i"); star.className = "star"; star.style.left = Math.random() * 100 + "%"; star.style.top = Math.random() * 100 + "%"; star.style.opacity = .15 + Math.random() * .65; star.style.animationDelay = Math.random() * 3 + "s"; $("#stars").append(star); }
