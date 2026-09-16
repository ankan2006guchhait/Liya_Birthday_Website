const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");
const beginBtn = document.getElementById("beginBtn");
const unlockBtn = document.getElementById("unlockBtn");
const secretMessage = document.getElementById("secretMessage");
const celebrateBtn = document.getElementById("celebrateBtn");

function updateMusicButton() {
  musicBtn.innerHTML = music.paused ? "🎵 <span>Play Music</span>" : "⏸️ <span>Pause Music</span>";
}
musicBtn.addEventListener("click", async () => {
  try {
    if (music.paused) await music.play();
    else music.pause();
    updateMusicButton();
  } catch (e) {
    alert("Tap the button once more to start the music.");
  }
});
updateMusicButton();

beginBtn.addEventListener("click", () => {
  document.querySelector(".wish").scrollIntoView({behavior:"smooth"});
  burstConfetti(45);
  music.play().catch(()=>{});
  updateMusicButton();
});

unlockBtn.addEventListener("click", () => {
  secretMessage.classList.add("show");
  unlockBtn.textContent = "💖 Secret Unlocked";
  unlockBtn.disabled = true;
  burstConfetti(80);
  setTimeout(() => secretMessage.scrollIntoView({behavior:"smooth", block:"center"}), 250);
});

celebrateBtn.addEventListener("click", () => {
  burstConfetti(120);
  fireworks();
  document.getElementById("cake").animate(
    [{transform:"scale(1)"},{transform:"scale(1.25) rotate(-5deg)"},{transform:"scale(1)"}],
    {duration:800,iterations:2}
  );
});

function burstConfetti(count=60) {
  const wrap = document.getElementById("confetti");
  const symbols = ["🎉","✨","💖","🌸","🎈","💕","⭐","🥳"];
  for(let i=0;i<count;i++){
    const el=document.createElement("div");
    el.className="conf";
    el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left=(Math.random()*100)+"vw";
    el.style.animationDuration=(2.5+Math.random()*3)+"s";
    el.style.animationDelay=(Math.random()*.5)+"s";
    el.style.fontSize=(14+Math.random()*16)+"px";
    wrap.appendChild(el);
    setTimeout(()=>el.remove(),6000);
  }
}
function fireworks(){
  const wrap=document.getElementById("fireworks");
  for(let b=0;b<8;b++){
    const cx=10+Math.random()*80, cy=15+Math.random()*45;
    for(let i=0;i<16;i++){
      const el=document.createElement("div");
      el.className="burst";
      el.textContent=["✨","💖","⭐","🎉"][Math.floor(Math.random()*4)];
      el.style.left=cx+"vw"; el.style.top=cy+"vh";
      const a=(Math.PI*2*i)/16, r=70+Math.random()*120;
      el.style.setProperty("--x",Math.cos(a)*r+"px");
      el.style.setProperty("--y",Math.sin(a)*r+"px");
      wrap.appendChild(el);
      setTimeout(()=>el.remove(),1900);
    }
  }
}

// Countdown to Liya's birthday: 30 December 2026, 00:00 local browser time.
const target = new Date(2026, 11, 30, 0, 0, 0);
function pad(n){return String(Math.max(0,n)).padStart(2,"0")}
function countdown(){
  let diff=target-new Date();
  if(diff<0) diff=0;
  const total=Math.floor(diff/1000);
  document.getElementById("days").textContent=pad(Math.floor(total/86400));
  document.getElementById("hours").textContent=pad(Math.floor(total%86400/3600));
  document.getElementById("minutes").textContent=pad(Math.floor(total%3600/60));
  document.getElementById("seconds").textContent=pad(total%60);
}
countdown(); setInterval(countdown,1000);

// Decorative stars
const stars=document.getElementById("stars");
for(let i=0;i<90;i++){
  const s=document.createElement("span");
  s.className="star";
  s.style.left=Math.random()*100+"%";
  s.style.top=Math.random()*100+"%";
  s.style.animationDelay=Math.random()*2+"s";
  s.style.opacity=(.15+Math.random()*.7);
  stars.appendChild(s);
}
